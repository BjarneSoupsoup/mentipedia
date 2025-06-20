package main

import (
	"mentipedia/go-backend/db/postgre"
	"mentipedia/go-backend/email"
	"mentipedia/go-backend/process/health"
	"mentipedia/go-backend/rest"
	"mentipedia/go-backend/signup"

	"mentipedia/go-backend/grpc"
	"mentipedia/go-backend/security/baovault"

	"github.com/sirupsen/logrus"
)

func init() {
	logrus.SetFormatter(&logrus.JSONFormatter{})
}

func main() {
	postgreCon := postgre.MakePostgreConnection()

	baovault := baovault.MakeVault()
	emailService := email.MakeEmailService(&baovault)

	signupEmailService := signup.MakeSignupEmailService(postgreCon, &emailService, &baovault)
	if signupEmailService != nil {
		signupEmailService.RegisterGRPCService()
		go signupEmailService.LoopSendEmailsToMaturedDeadlines()
	}

	health.RegisterHealthService()

	go grpc.Serve()
	go rest.Serve()
	select {}
}
