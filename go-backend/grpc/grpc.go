package grpc

import (
	"mentipedia/go-backend/logging"
	"mentipedia/go-backend/process/shutdown"
	"net"

	"github.com/sirupsen/logrus"
	"google.golang.org/grpc"
	"google.golang.org/grpc/health"
	healthpb "google.golang.org/grpc/health/grpc_health_v1"
	"google.golang.org/grpc/reflection"
)

const _GRPC_LISTEN_ADDRESS = "0.0.0.0:10000"

// For the health-check
const _GRPC_SERVICE_NAME = "go-backend"

var grpcServerRegistrar = grpc.NewServer()
var tcpSocket net.Listener

func GetGRPCServerRegistrar() *grpc.Server {
	return grpcServerRegistrar
}

// This function is blocking
func Serve() {
	logrus.WithField("serverInfo", grpcServerRegistrar.GetServiceInfo()).Info("Spinning up grpc services ...")
	err := grpcServerRegistrar.Serve(tcpSocket)
	if err != nil {
		logging.LogErrorAndGracefulShutdown(logrus.WithField("", ""), err, "GRPC server closed unexpectedly")
	}
}

func init() {
	var err error
	tcpSocket, err = net.Listen("tcp", _GRPC_LISTEN_ADDRESS)
	if err != nil {
		logging.LogErrorAndGracefulShutdown(logrus.WithField("", ""), err, "Could not make TCP socket for GRPC server")
	}

	// set up health-check
	healthCheckServer := health.NewServer()
	healthCheckServer.SetServingStatus(_GRPC_SERVICE_NAME, healthpb.HealthCheckResponse_SERVING)
	healthpb.RegisterHealthServer(grpcServerRegistrar, healthCheckServer)

	// enable reflection (for grpcurl)
	reflection.Register(grpcServerRegistrar)

	// This will wait for tasks which are currently running to finish
	shutdown.RegisterShutdownCallback(func() { grpcServerRegistrar.GracefulStop() })
}
