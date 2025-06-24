//go:generate protoc --go_out=./grpc/stubs --go_opt=paths=source_relative --go-grpc_out=./grpc/stubs --go-grpc_opt=paths=source_relative -I ../../../../../common/interface signup.proto

package signup

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"mentipedia/go-backend/email"
	"mentipedia/go-backend/grpc"
	"mentipedia/go-backend/security/baovault"
	"mentipedia/go-backend/security/baovault/engines/transit"
	"mentipedia/go-backend/signup/grpc/stubs"
	"mentipedia/go-backend/signup/token"
	"os"
	"time"

	"github.com/sirupsen/logrus"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
)

var _FORUM_DOMAIN_ORIGIN = os.Getenv("FORUM_DOMAIN_ORIGIN")

const _TOKEN_EXPIRY_DURATION_SECONDS = 120 * 60

// RFC 2047 encoded
const _SIGNUP_EMAIL_SUBJECT = "=?UTF-8?Q?Finalizar_registro_como_mentir=C3=B3logo?="

var logger = logrus.WithField("unit", "signupService")

type signupService struct {
	stubs.UnimplementedSignupServiceServer
	emailService *email.EmailService
	baovault     *baovault.BaoVault
}

func (service signupService) createSignupUrlTokenKey() error {
	return service.baovault.TransitEngine.CreateKey(transit.SIGNUP_EMAIL_URL_TOKEN)
}

func (service signupService) signupUrlTokenKeyExists() bool {
	secret, err := service.baovault.TransitEngine.ReadKey(transit.SIGNUP_EMAIL_URL_TOKEN)
	return err == nil && secret != nil
}

func MakeSignupEmailService(dbCon *sql.DB, emailService *email.EmailService, baovault *baovault.BaoVault) (service *signupService) {
	service = &signupService{}
	service.emailService = emailService
	service.baovault = baovault

	// Potentially, the key could be created every time at server boot. However, this would pollute the keyring, filling it with useless keys. It's better to only create it once
	if !service.signupUrlTokenKeyExists() {
		loggerContext := logger.WithField("keyPath", transit.SIGNUP_EMAIL_URL_TOKEN)
		loggerContext.Info("Signup URL signing key did not exist. Creating it ...")
		err := service.createSignupUrlTokenKey()
		if err != nil {
			loggerContext.WithField("error", err).Error("Could not create signup url signing key")
		} else {
			loggerContext.Info("Succesfuly created key")
		}
	}

	return
}

func (service signupService) RegisterGRPCService() {
	stubs.RegisterSignupServiceServer(grpc.GetGRPCServerRegistrar(), service)
}

// For now, there's no need for anything fancy. No templating engine, a simple string sub will suffice
func (service signupService) makeSignupMailEmailBody(mentirologo *stubs.EmailRecipient) (body string, err error) {
	if _FORUM_DOMAIN_ORIGIN == "" {
		err = errors.New("undefined FORUM_DOMAIN_ORIGIN. Wouldn't be able to construct signup emails, as url origin would be missing")
		return
	}

	var signedTokenString string
	signedTokenString, err = token.MakeSignedToken(*service.baovault, mentirologo)
	if err != nil {
		return signedTokenString, errors.Join(err, errors.New("could not make signup URL for email"))
	}

	signupLink := fmt.Sprintf("%s/altaMentirologo/registro?token=%s", _FORUM_DOMAIN_ORIGIN, signedTokenString)

	body = fmt.Sprintf(`
<!DOCTYPE html>
<html>

<head>
  <meta charset="utf-8">
  <meta name="author" content="Mentipedia">
  <meta name="description" content="Mensaje de alta mentirólogo">
</head>

<body>
  <p>Estimado <b>%s</b>, desde <i>Mentipedia</i> nos congratula informarle que <b>que ha superado exitosamente el examen de mentirólogo</b></p>
  <p>Estamos orgullosos de recibirlo en nuestro foro, agradecemos su voluntad para luchar contra la mentira.</p>
  <p>Haga click en el siguiente enlace: </p>
  <p><a href="%s">%s</a></p>
  <p>para finalizar el proceso de alta de mentirólogo.</p>
  <p>Un cordial saludo, </p>
  <p>Mentipedia, la enciclopedia de las mentiras.</p>
</body>

</html>
`, mentirologo.MentirologoName, signupLink, signupLink)
	return
}

func (service signupService) DecodeAndVerifyToken(ctx context.Context, req *stubs.SingupEmailTokenString) (res *stubs.SignupEmailToken, err error) {
	if req.GetToken() == "" {
		err = status.Error(codes.InvalidArgument, "token string is empty")
		return
	}
	var unmarshalledToken stubs.SignupEmailToken
	var verificationOK bool
	unmarshalledToken, verificationOK, err = token.UnmarshallSignedToken(*service.baovault, req.GetToken())
	if err != nil {
		logger.WithError(err).Error("Error unmarshalling and verifying signup email token")
		err = status.Errorf(codes.Internal, "internal error while unmarshalling token: %+v", err)
		return
	}
	loggerContext := logger.WithFields(logrus.Fields{
		"tokenStr":       req.GetToken(),
		"mentirologName": unmarshalledToken.GetRecipient().MentirologoName,
		"timestamp":      unmarshalledToken.GetTimestamp(),
	})
	if !verificationOK {
		loggerContext.Warn("Signup email token verification failed")
		err = status.Error(codes.PermissionDenied, "signature verification failed")
		return
	}
	secondsSinceTokenCreation := time.Now().Unix() - unmarshalledToken.GetTimestamp()
	if secondsSinceTokenCreation > _TOKEN_EXPIRY_DURATION_SECONDS {
		loggerContext.WithField("secondsSinceTokenCreation", secondsSinceTokenCreation).Warn("Got expired signup token")
		err = status.Errorf(codes.PermissionDenied, "token has expired. Duration: %v. Max duration: %v", secondsSinceTokenCreation, _TOKEN_EXPIRY_DURATION_SECONDS)
		return
	}
	res = &unmarshalledToken
	return
}

func (service signupService) SendSignupEmail(ctx context.Context, req *stubs.EmailRecipient) (res *stubs.EmptyMsg, err error) {
	if req.GetMentirologoEmail() == "" || req.GetMentirologoName() == "" {
		err = status.Error(codes.InvalidArgument, "empty fields in request")
		return
	}
	loggerContext := logger.WithField("mentirologo", req.GetMentirologoName())
	var emailBody string
	emailBody, err = service.makeSignupMailEmailBody(req)
	if err != nil {
		loggerContext.WithField("error", err).Error("Could not make email body")
		return
	}
	err = service.emailService.SendEmail(req.GetMentirologoEmail(), req.GetMentirologoName(), emailBody, _SIGNUP_EMAIL_SUBJECT)
	if err != nil {
		loggerContext.WithField("error", err).Error("Could not send email")
		return
	}
	logger.WithField("recipient", req.GetMentirologoName()).Info("Sent signup email")
	return
}
