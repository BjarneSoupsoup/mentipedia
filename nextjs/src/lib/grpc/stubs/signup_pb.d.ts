// package: signup
// file: signup.proto

/* tslint:disable */
/* eslint-disable */

import * as jspb from "google-protobuf";

export class SingupEmailTokenString extends jspb.Message { 
    getToken(): string;
    setToken(value: string): SingupEmailTokenString;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): SingupEmailTokenString.AsObject;
    static toObject(includeInstance: boolean, msg: SingupEmailTokenString): SingupEmailTokenString.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: SingupEmailTokenString, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): SingupEmailTokenString;
    static deserializeBinaryFromReader(message: SingupEmailTokenString, reader: jspb.BinaryReader): SingupEmailTokenString;
}

export namespace SingupEmailTokenString {
    export type AsObject = {
        token: string,
    }
}

export class EmailRecipient extends jspb.Message { 
    getMentirologoName(): string;
    setMentirologoName(value: string): EmailRecipient;
    getMentirologoEmail(): string;
    setMentirologoEmail(value: string): EmailRecipient;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): EmailRecipient.AsObject;
    static toObject(includeInstance: boolean, msg: EmailRecipient): EmailRecipient.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: EmailRecipient, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): EmailRecipient;
    static deserializeBinaryFromReader(message: EmailRecipient, reader: jspb.BinaryReader): EmailRecipient;
}

export namespace EmailRecipient {
    export type AsObject = {
        mentirologoName: string,
        mentirologoEmail: string,
    }
}

export class SignupEmailToken extends jspb.Message { 

    hasRecipient(): boolean;
    clearRecipient(): void;
    getRecipient(): EmailRecipient | undefined;
    setRecipient(value?: EmailRecipient): SignupEmailToken;
    getTimestamp(): number;
    setTimestamp(value: number): SignupEmailToken;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): SignupEmailToken.AsObject;
    static toObject(includeInstance: boolean, msg: SignupEmailToken): SignupEmailToken.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: SignupEmailToken, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): SignupEmailToken;
    static deserializeBinaryFromReader(message: SignupEmailToken, reader: jspb.BinaryReader): SignupEmailToken;
}

export namespace SignupEmailToken {
    export type AsObject = {
        recipient?: EmailRecipient.AsObject,
        timestamp: number,
    }
}

export class EmptyMsg extends jspb.Message { 

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): EmptyMsg.AsObject;
    static toObject(includeInstance: boolean, msg: EmptyMsg): EmptyMsg.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: EmptyMsg, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): EmptyMsg;
    static deserializeBinaryFromReader(message: EmptyMsg, reader: jspb.BinaryReader): EmptyMsg;
}

export namespace EmptyMsg {
    export type AsObject = {
    }
}
