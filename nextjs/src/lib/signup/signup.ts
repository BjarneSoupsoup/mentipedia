import { SignupServiceClient } from "@/lib/grpc/stubs/signup_grpc_pb"
import { credentials as grpcCredentials } from "@grpc/grpc-js"

var backendSignupServiceGrpcClient: SignupServiceClient | undefined = undefined

export function getSignupServiceClient() {
    if (backendSignupServiceGrpcClient === undefined) {
        backendSignupServiceGrpcClient = new SignupServiceClient(process.env.GO_BACKEND_GRPC_ADDRESS!, grpcCredentials.createInsecure());
    }
    return backendSignupServiceGrpcClient
}
