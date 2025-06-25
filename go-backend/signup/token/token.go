package token

import (
	"bytes"
	"encoding/base64"
	"encoding/gob"
	"mentipedia/go-backend/security/baovault"
	"mentipedia/go-backend/security/baovault/engines/transit"
	"mentipedia/go-backend/signup/grpc/stubs"
	"time"

	"google.golang.org/protobuf/proto"
)

type signedMessage struct {
	PayloadBytes []byte
	Signature    string
}

func MakeSignedToken(vault baovault.BaoVault, recipient *stubs.EmailRecipient) (token string, err error) {
	tokenPayload := &stubs.SignupEmailToken{
		Recipient: recipient,
		Timestamp: time.Now().Unix(),
	}
	payloadBytes, _ := proto.Marshal(tokenPayload)

	var signature string
	signature, err = vault.TransitEngine.Sign(transit.SIGNUP_EMAIL_URL_TOKEN, payloadBytes)
	if err != nil {
		return
	}

	tokenStruct := signedMessage{payloadBytes, signature}

	var buffer bytes.Buffer
	gob.NewEncoder(&buffer).Encode(tokenStruct)

	token = base64.StdEncoding.EncodeToString(buffer.Bytes())

	return
}

// Also checks for the validity of the embedded signature, in which case, returns an error
func UnmarshallSignedToken(vault baovault.BaoVault, tokenString string) (tokenStruct stubs.SignupEmailToken, verificationOk bool, err error) {
	var tokenBytes []byte

	tokenBytes, err = base64.StdEncoding.DecodeString(tokenString)
	if err != nil {
		return
	}
	var signedMessage signedMessage
	err = gob.NewDecoder(bytes.NewBuffer(tokenBytes)).Decode(&signedMessage)
	if err != nil {
		return
	}

	err = proto.Unmarshal(signedMessage.PayloadBytes, &tokenStruct)
	if err != nil {
		return
	}

	verificationOk, err = vault.TransitEngine.Verify(transit.SIGNUP_EMAIL_URL_TOKEN, signedMessage.PayloadBytes, signedMessage.Signature)
	if err != nil {
		return
	}

	return
}
