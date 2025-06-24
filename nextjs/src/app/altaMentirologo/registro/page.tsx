'use server'

import { EmailRecipient, SingupEmailTokenString } from "@/lib/grpc/stubs/signup_pb"
import { getSignupServiceClient } from "@/lib/signup/signup"
import { log } from "@/lib/system"
import { notFound, redirect, RedirectType } from "next/navigation"
import { PasswordForm } from "./PasswordForm"
import { ServiceError } from "@grpc/grpc-js"

// type ExtendedEmailRecipientType = EmailRecipient.AsObject & {
//     type: 'EmailRecipient'
// }

// type ExtendedServiceErrorType = ServiceError & {
//     type: 'ServiceError'
// }

// type MyResponse = EmailRecipient.AsObject | ServiceError


function decodeToken(token: string): Promise<DiscriminableUnion<{
    EmailRecipient: EmailRecipient.AsObject
    TokenExpiredError: ServiceError
}>> {
    const tokenStrProto = new SingupEmailTokenString()
    tokenStrProto.setToken(token)
    const signupService = getSignupServiceClient()
    return new Promise((resolve, reject) => {
        signupService.decodeAndVerifyToken(tokenStrProto, (err, res) => {
            if (err !== null) {
                if (err.message.includes("token has expired")) {
                    log({ level: "WARN", msg: { errCode: "EXPIRED_SIGNUP_TOKEN", error: err }, unit: "signupFinalizationPage" })    
                    return resolve({ ...err, type: "TokenExpiredError" })
                }
                log({ level: "ERROR", msg: { errCode: "ERR_DECODE_VERIFY_SIGNUP_TOKEN", error: err }, unit: "signupFinalizationPage" })
                return reject(err.message)
            } else {
                const recipient = res.getRecipient()
                if (recipient === undefined || recipient?.getMentirologoName() === undefined || recipient?.getMentirologoEmail() === undefined) {
                    log({ level: "ERROR", msg: { errCode: "MISSING_RECIPIENT" }, unit: "signupFinalizationPage" })
                    return reject("MISSING_RECIPIENT")
                } else {
                    return resolve({...recipient.toObject(), type: "EmailRecipient"})
                }
            }
        })    
    })
}

export default async function Page({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }>}) {
    const tokenStr = (await searchParams).token as string
    if (!tokenStr || tokenStr === "") {
        return notFound()
    }
    let emailRecipient: EmailRecipient.AsObject
    try {
        const decodeTokenResponse = await decodeToken(tokenStr)
        if (decodeTokenResponse.type === "TokenExpiredError") {
            return <div className="mt-5 mx-5">Tardó demasiado en revisar el correo de confirmación. Tendrá que volver a realizar el examen. Disculpe las molestias</div>
        }
        emailRecipient = decodeTokenResponse
    } catch (e: unknown) {
        console.dir(e)
        return redirect("/500", RedirectType.push)
    }

    return <div className="mt-5 mx-5 flex flex-col justify-start items-start gap-2">
        <h1 className="text-xl font-bold">Finalización del alta como mentirólogo</h1>
        <p>Hola, <span className="italic">{emailRecipient.mentirologoName}</span>. Su alta como mentirólogo se formalizará en cuanto escoja una contraseña adecuada:</p>
        <b>Contraseña:</b>
        <PasswordForm email={ emailRecipient.mentirologoEmail } user = { emailRecipient.mentirologoName }></PasswordForm>
    </div>
}