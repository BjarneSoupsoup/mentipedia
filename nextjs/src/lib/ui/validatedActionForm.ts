import { Dispatch, SetStateAction, useActionState, useEffect, useState } from "react"
import { debounce } from "throttle-debounce"
import { z } from 'zod/v4'

const FIELD_VALIDATION_THROTTLE_MS = 500

type FieldErrorsValidationMessages<T extends z.ZodType> = z.inferFlattenedErrors<T>['fieldErrors']

type OriginalRequestType = { 
    originalRequest: {
        [key: string]: FormDataEntryValue
    }
}

type ValidationErrorResponse<T extends z.ZodType> = OriginalRequestType & {
    errors: FieldErrorsValidationMessages<T>
}

type ActionResponseType<Y> = OriginalRequestType & {
    data: Y
}

export function useValidatedForm<T extends z.ZodType, Y>(serverAction: (request: z.infer<T>) => Promise<Y>, requestSchema: T) {
    const [formValidationErrors, setFormValidationErrors] = useState<FieldErrorsValidationMessages<T>>({})

    type A = ActionResponseType<Y>
    type VE = ValidationErrorResponse<T>

    const [actionResponse, setActionResponse] = useState<A>()

    const internalReactServerAction = async (_: A | VE | undefined, req: FormData): Promise<A | VE | undefined> => {
        const rawRequestData = Object.fromEntries(req.entries())
        const validationRes = requestSchema.safeParse(rawRequestData)
        if (!validationRes.success) {
            return {
                originalRequest: rawRequestData,
                errors: z.flattenError(validationRes.error).fieldErrors
            }
        }
        return {
            originalRequest: rawRequestData,
            data: await serverAction(validationRes.data)
        }
    }

    const [formState, formAction] = useActionState(reactServerAction, undefined)

    useEffect(() => {
        if (formState?.type === "validationErrorResponse") {
            setFormValidationErrors(formState.errors)
        } else {
            setFormValidationErrors({})
        }
    }, [formState])


    return { formValidationErrors, setFormValidationErrors, formAction }
}

export function makeInputValidationCallback<T extends z.ZodType>(validationStateSetter: Dispatch<SetStateAction<FieldErrorsValidationMessages<T>>>, schema: z.ZodType) {
    return (x: React.ChangeEvent<HTMLInputElement>) => {
        debounce(
            FIELD_VALIDATION_THROTTLE_MS,
            async () => {
                const validationRes = schema.safeParse(x.target.value)
                if (!validationRes.success) {
                    validationStateSetter(z.flattenError(validationRes.error).fieldErrors)
                } else {
                    validationStateSetter({})
                }
            }
        )()
    }
}