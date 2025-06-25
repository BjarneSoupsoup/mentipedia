'use client'

import { createMentirologoCredentials } from "@/lib/signup/mentirologo"
import { PasswordCreationRequestSchema, PasswordSchema } from "@/lib/signup/types"
import DepresseableButton from "@/lib/ui/DepresseableButton"
import { InputField } from "@/lib/ui/Forms"
import Form from "next/form"
import { makeInputValidationCallback, useValidatedForm } from "@/lib/ui/validatedActionForm"

export function PasswordForm({ user, email }: { user: string, email: string }) {
    const { formAction, setFormValidationErrors, formValidationErrors } = useValidatedForm(createMentirologoCredentials, PasswordCreationRequestSchema)

   
    return(
        <Form action = { formAction } className="flex flex-col justify-start items-start gap-4">
            {/* The frontend only has minimal field validation. Backend has more */}
            <InputField 
                name="password" type="password" validationErrorMsgs={ formValidationErrors.password } 
                autoComplete='new-password' onInput={makeInputValidationCallback(setFormValidationErrors, PasswordSchema)} maxLength={64} minLength={8} 
            />
            <input type="hidden" name="username" value={user}></input>
            <input type="hidden" name="email" value={email}></input>
            <DepresseableButton submit={true}><b>Establecer contraseña</b></DepresseableButton>
        </Form>
    )
}
