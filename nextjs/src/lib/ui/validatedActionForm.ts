import { useActionState, useEffect, useState } from "react"
import { throttle } from "throttle-debounce"
import * as z from "zod/v4"
import { FieldErrorsValidationMessages, ServerActionLogicResponse, ValidatedServerActionSignature } from "./formTypes"
import { cloneDeep } from "lodash"

const FIELD_VALIDATION_THROTTLE_MS = 500

export function useValidatedForm<T extends z.ZodObject, Y>(serverAction: ValidatedServerActionSignature<T, Y>, requestSchema: T) {
    const [formValidationErrors, setFormValidationErrors] = useState<FieldErrorsValidationMessages<T>>({})
    const [formResponse, setFormResponse] = useState<ServerActionLogicResponse<Y>>()
    const [formState, formAction] = useActionState(serverAction, undefined)

    useEffect(() => {
        if (formState) {
            if (formState.type === "validationErrorResponse") {
                setFormValidationErrors(formState.errors)
            } else {
                setFormValidationErrors({})
                setFormResponse(formState)
            }
        }
    }, [formState])


    // Generate callbacks for real-time verification. Suited for onInput handlers for HTML <input> tags

    type CallbackSignature = throttle<(x: React.ChangeEvent<HTMLInputElement>) => Promise<void>>
    type ValidationCallBacksType = { [K in keyof z.infer<T>]: CallbackSignature }

    let onTypeValidationCallbacksPartial: Partial<ValidationCallBacksType> = {}
    Object.keys(requestSchema.shape).forEach((propertyName) => {
        const keyName = propertyName as keyof z.infer<T>

        onTypeValidationCallbacksPartial[keyName] = throttle(
            FIELD_VALIDATION_THROTTLE_MS,
            async (x: React.ChangeEvent<HTMLInputElement>) => {
                const subValidator = requestSchema.shape[propertyName] as z.ZodObject
                const validationRes = await subValidator.safeParseAsync(x.target.value)
                if (!validationRes.success) {
                    const newErrors = z.flattenError(validationRes.error).formErrors
                    setFormValidationErrors((x) => {
                        const newState = cloneDeep(x)
                        newState[keyName] = newErrors
                        return newState
                    })
                } else {
                    setFormValidationErrors({})
                }
            },
            { debounceMode: false, noLeading: false, noTrailing: false }
        )
    })
    const onTypeValidationCallbacks = onTypeValidationCallbacksPartial as ValidationCallBacksType

    return { formValidationErrors, formResponse, formAction, onTypeValidationCallbacks }
}
