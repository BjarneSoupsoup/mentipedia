// package: signup
// file: signup.proto

/* tslint:disable */
/* eslint-disable */

import * as grpc from "@grpc/grpc-js";
import * as signup_pb from "./signup_pb";

interface ISignupServiceService extends grpc.ServiceDefinition<grpc.UntypedServiceImplementation> {
    sendSignupEmail: ISignupServiceService_ISendSignupEmail;
    decodeAndVerifyToken: ISignupServiceService_IDecodeAndVerifyToken;
}

interface ISignupServiceService_ISendSignupEmail extends grpc.MethodDefinition<signup_pb.EmailRecipient, signup_pb.EmptyMsg> {
    path: "/signup.SignupService/SendSignupEmail";
    requestStream: false;
    responseStream: false;
    requestSerialize: grpc.serialize<signup_pb.EmailRecipient>;
    requestDeserialize: grpc.deserialize<signup_pb.EmailRecipient>;
    responseSerialize: grpc.serialize<signup_pb.EmptyMsg>;
    responseDeserialize: grpc.deserialize<signup_pb.EmptyMsg>;
}
interface ISignupServiceService_IDecodeAndVerifyToken extends grpc.MethodDefinition<signup_pb.SingupEmailTokenString, signup_pb.SignupEmailToken> {
    path: "/signup.SignupService/DecodeAndVerifyToken";
    requestStream: false;
    responseStream: false;
    requestSerialize: grpc.serialize<signup_pb.SingupEmailTokenString>;
    requestDeserialize: grpc.deserialize<signup_pb.SingupEmailTokenString>;
    responseSerialize: grpc.serialize<signup_pb.SignupEmailToken>;
    responseDeserialize: grpc.deserialize<signup_pb.SignupEmailToken>;
}

export const SignupServiceService: ISignupServiceService;

export interface ISignupServiceServer extends grpc.UntypedServiceImplementation {
    sendSignupEmail: grpc.handleUnaryCall<signup_pb.EmailRecipient, signup_pb.EmptyMsg>;
    decodeAndVerifyToken: grpc.handleUnaryCall<signup_pb.SingupEmailTokenString, signup_pb.SignupEmailToken>;
}

export interface ISignupServiceClient {
    sendSignupEmail(request: signup_pb.EmailRecipient, callback: (error: grpc.ServiceError | null, response: signup_pb.EmptyMsg) => void): grpc.ClientUnaryCall;
    sendSignupEmail(request: signup_pb.EmailRecipient, metadata: grpc.Metadata, callback: (error: grpc.ServiceError | null, response: signup_pb.EmptyMsg) => void): grpc.ClientUnaryCall;
    sendSignupEmail(request: signup_pb.EmailRecipient, metadata: grpc.Metadata, options: Partial<grpc.CallOptions>, callback: (error: grpc.ServiceError | null, response: signup_pb.EmptyMsg) => void): grpc.ClientUnaryCall;
    decodeAndVerifyToken(request: signup_pb.SingupEmailTokenString, callback: (error: grpc.ServiceError | null, response: signup_pb.SignupEmailToken) => void): grpc.ClientUnaryCall;
    decodeAndVerifyToken(request: signup_pb.SingupEmailTokenString, metadata: grpc.Metadata, callback: (error: grpc.ServiceError | null, response: signup_pb.SignupEmailToken) => void): grpc.ClientUnaryCall;
    decodeAndVerifyToken(request: signup_pb.SingupEmailTokenString, metadata: grpc.Metadata, options: Partial<grpc.CallOptions>, callback: (error: grpc.ServiceError | null, response: signup_pb.SignupEmailToken) => void): grpc.ClientUnaryCall;
}

export class SignupServiceClient extends grpc.Client implements ISignupServiceClient {
    constructor(address: string, credentials: grpc.ChannelCredentials, options?: Partial<grpc.ClientOptions>);
    public sendSignupEmail(request: signup_pb.EmailRecipient, callback: (error: grpc.ServiceError | null, response: signup_pb.EmptyMsg) => void): grpc.ClientUnaryCall;
    public sendSignupEmail(request: signup_pb.EmailRecipient, metadata: grpc.Metadata, callback: (error: grpc.ServiceError | null, response: signup_pb.EmptyMsg) => void): grpc.ClientUnaryCall;
    public sendSignupEmail(request: signup_pb.EmailRecipient, metadata: grpc.Metadata, options: Partial<grpc.CallOptions>, callback: (error: grpc.ServiceError | null, response: signup_pb.EmptyMsg) => void): grpc.ClientUnaryCall;
    public decodeAndVerifyToken(request: signup_pb.SingupEmailTokenString, callback: (error: grpc.ServiceError | null, response: signup_pb.SignupEmailToken) => void): grpc.ClientUnaryCall;
    public decodeAndVerifyToken(request: signup_pb.SingupEmailTokenString, metadata: grpc.Metadata, callback: (error: grpc.ServiceError | null, response: signup_pb.SignupEmailToken) => void): grpc.ClientUnaryCall;
    public decodeAndVerifyToken(request: signup_pb.SingupEmailTokenString, metadata: grpc.Metadata, options: Partial<grpc.CallOptions>, callback: (error: grpc.ServiceError | null, response: signup_pb.SignupEmailToken) => void): grpc.ClientUnaryCall;
}
