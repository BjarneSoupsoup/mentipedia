import { Dispatch, SetStateAction, useActionState, useEffect, useState } from "react"
import { throttle } from "throttle-debounce"
import * as z from "zod/v4"
import { merge } from "lodash"

const FIELD_VALIDATION_THROTTLE_MS = 500

export type FieldErrorsValidationMessages<T extends z.ZodType> = z.core.$ZodFlattenedError<z.core.output<T>>['fieldErrors']

export type FormEntries = { [key: string]: FormDataEntryValue }

type ServerActionLogicResponse<Y> = {
    originalRequest: FormEntries,
    data: Y
}

export type ServerActionResponse<T extends z.ZodType, Y> = DiscriminableUnion<{
    validationErrorResponse: {
        originalRequest: FormEntries,
        errors: FieldErrorsValidationMessages<T>
    },
    response: ServerActionLogicResponse<Y>
}>

export function useValidatedForm<T extends z.ZodType, Y>(serverAction: (request: z.infer<T>) => Promise<Y>, requestSchema: T) {
    const [formValidationErrors, setFormValidationErrors] = useState<FieldErrorsValidationMessages<T>>({})
    const [formResponse, setFormResponse] = useState<ServerActionLogicResponse<Y>>()
    
    type R = ServerActionResponse<T, Y>
    const reactServerAction = async (_: R | undefined, req: FormData): Promise<R | undefined> => {
        const rawRequestData = Object.fromEntries(req.entries())
        console.dir(rawRequestData)
        const validationRes = requestSchema.safeParse(rawRequestData)
        if (!validationRes.success) {
            console.dir(validationRes)
            return {
                originalRequest: rawRequestData,
                type: "validationErrorResponse",
                errors: z.flattenError(validationRes.error).fieldErrors
            }
        }
        return {
            type: "response",
            originalRequest: rawRequestData,
            data: await serverAction(validationRes.data)
        }
    }

    const [formState, formAction] = useActionState(reactServerAction, undefined)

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


    return { formValidationErrors, setFormValidationErrors, formResponse, formAction }
}



export function makeInputValidationCallback<
    T extends z.ZodObject, Y extends z.ZodString
>(validationStateSetter: Dispatch<SetStateAction<FieldErrorsValidationMessages<T>>>, schema: Y) {
    return throttle(
        FIELD_VALIDATION_THROTTLE_MS,
        async (x: React.ChangeEvent<HTMLInputElement>) => {
            const validationRes = schema.safeParse(x.target.value)
            if (!validationRes.success) {
                const newErrors = z.flattenError(validationRes.error).fieldErrors
                validationStateSetter((x) => merge(x, newErrors))
            } else {
                validationStateSetter({})
            }
        },
        { debounceMode: false, noLeading: false, noTrailing: false }
    )
}
