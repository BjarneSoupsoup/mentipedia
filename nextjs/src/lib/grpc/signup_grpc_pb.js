// GENERATED CODE -- DO NOT EDIT!

'use strict';
var grpc = require('grpc');
var signup_pb = require('./signup_pb.js');

function serialize_scheduler_EmailRecipient(arg) {
  if (!(arg instanceof signup_pb.EmailRecipient)) {
    throw new Error('Expected argument of type scheduler.EmailRecipient');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_scheduler_EmailRecipient(buffer_arg) {
  return signup_pb.EmailRecipient.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_scheduler_EmptyMsg(arg) {
  if (!(arg instanceof signup_pb.EmptyMsg)) {
    throw new Error('Expected argument of type scheduler.EmptyMsg');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_scheduler_EmptyMsg(buffer_arg) {
  return signup_pb.EmptyMsg.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_scheduler_SignupEmailToken(arg) {
  if (!(arg instanceof signup_pb.SignupEmailToken)) {
    throw new Error('Expected argument of type scheduler.SignupEmailToken');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_scheduler_SignupEmailToken(buffer_arg) {
  return signup_pb.SignupEmailToken.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_scheduler_SingupEmailTokenString(arg) {
  if (!(arg instanceof signup_pb.SingupEmailTokenString)) {
    throw new Error('Expected argument of type scheduler.SingupEmailTokenString');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_scheduler_SingupEmailTokenString(buffer_arg) {
  return signup_pb.SingupEmailTokenString.deserializeBinary(new Uint8Array(buffer_arg));
}


var SignupServiceService = exports.SignupServiceService = {
  sendSignupEmail: {
    path: '/scheduler.SignupService/SendSignupEmail',
    requestStream: false,
    responseStream: false,
    requestType: signup_pb.EmailRecipient,
    responseType: signup_pb.EmptyMsg,
    requestSerialize: serialize_scheduler_EmailRecipient,
    requestDeserialize: deserialize_scheduler_EmailRecipient,
    responseSerialize: serialize_scheduler_EmptyMsg,
    responseDeserialize: deserialize_scheduler_EmptyMsg,
  },
  // May return several errors if verification or unmarshalling fail
decodeAndVerifyToken: {
    path: '/scheduler.SignupService/DecodeAndVerifyToken',
    requestStream: false,
    responseStream: false,
    requestType: signup_pb.SingupEmailTokenString,
    responseType: signup_pb.SignupEmailToken,
    requestSerialize: serialize_scheduler_SingupEmailTokenString,
    requestDeserialize: deserialize_scheduler_SingupEmailTokenString,
    responseSerialize: serialize_scheduler_SignupEmailToken,
    responseDeserialize: deserialize_scheduler_SignupEmailToken,
  },
};

exports.SignupServiceClient = grpc.makeGenericClientConstructor(SignupServiceService, 'SignupService');
