// GENERATED CODE -- DO NOT EDIT!

'use strict';
var grpc = require('@grpc/grpc-js');
var signup_pb = require('./signup_pb.js');

function serialize_signup_EmailRecipient(arg) {
  if (!(arg instanceof signup_pb.EmailRecipient)) {
    throw new Error('Expected argument of type signup.EmailRecipient');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_signup_EmailRecipient(buffer_arg) {
  return signup_pb.EmailRecipient.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_signup_EmptyMsg(arg) {
  if (!(arg instanceof signup_pb.EmptyMsg)) {
    throw new Error('Expected argument of type signup.EmptyMsg');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_signup_EmptyMsg(buffer_arg) {
  return signup_pb.EmptyMsg.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_signup_SignupEmailToken(arg) {
  if (!(arg instanceof signup_pb.SignupEmailToken)) {
    throw new Error('Expected argument of type signup.SignupEmailToken');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_signup_SignupEmailToken(buffer_arg) {
  return signup_pb.SignupEmailToken.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_signup_SingupEmailTokenString(arg) {
  if (!(arg instanceof signup_pb.SingupEmailTokenString)) {
    throw new Error('Expected argument of type signup.SingupEmailTokenString');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_signup_SingupEmailTokenString(buffer_arg) {
  return signup_pb.SingupEmailTokenString.deserializeBinary(new Uint8Array(buffer_arg));
}


var SignupServiceService = exports.SignupServiceService = {
  sendSignupEmail: {
    path: '/signup.SignupService/SendSignupEmail',
    requestStream: false,
    responseStream: false,
    requestType: signup_pb.EmailRecipient,
    responseType: signup_pb.EmptyMsg,
    requestSerialize: serialize_signup_EmailRecipient,
    requestDeserialize: deserialize_signup_EmailRecipient,
    responseSerialize: serialize_signup_EmptyMsg,
    responseDeserialize: deserialize_signup_EmptyMsg,
  },
  // May return several errors if verification or unmarshalling fail
decodeAndVerifyToken: {
    path: '/signup.SignupService/DecodeAndVerifyToken',
    requestStream: false,
    responseStream: false,
    requestType: signup_pb.SingupEmailTokenString,
    responseType: signup_pb.SignupEmailToken,
    requestSerialize: serialize_signup_SingupEmailTokenString,
    requestDeserialize: deserialize_signup_SingupEmailTokenString,
    responseSerialize: serialize_signup_SignupEmailToken,
    responseDeserialize: deserialize_signup_SignupEmailToken,
  },
};

exports.SignupServiceClient = grpc.makeGenericClientConstructor(SignupServiceService, 'SignupService');
