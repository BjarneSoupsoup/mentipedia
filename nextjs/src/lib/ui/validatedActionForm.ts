import { Dispatch, SetStateAction, useActionState, useEffect, useState } from "react"
import { debounce } from "throttle-debounce"
import { z } from 'zod'

const FIELD_VALIDATION_THROTTLE_MS = 500

type FieldErrorsValidationMessages<T extends z.ZodType> = z.inferFlattenedErrors<T>['fieldErrors']

type ServerActionResponse<T extends z.ZodType, Y> = DiscriminableUnion<{
    validationErrorResponse: {
        originalRequest: { [key: string]: FormDataEntryValue },
        errors: FieldErrorsValidationMessages<T>
    },
    repsonse: {
        originalRequest: { [key: string]: FormDataEntryValue },
        data: Y
    }
}>

export function useValidatedForm<T extends z.ZodType, Y>(serverAction: (request: z.infer<T>) => Promise<Y>, requestSchema: T) {
    type R = ServerActionResponse<T, Y>
    const reactServerAction = async (_: R | undefined, req: FormData): Promise<R | undefined> => {
        const rawRequestData = Object.fromEntries(req.entries())
        const validationRes = requestSchema.safeParse(rawRequestData)
        if (!validationRes.success) {
            return {
                originalRequest: rawRequestData,
                type: "validationErrorResponse",
                errors: validationRes.error.flatten().fieldErrors
            }
        }
        return {
            type: "repsonse",
            originalRequest: rawRequestData,
            data: await serverAction(validationRes.data)
        }
    }

    const [formState, formAction] = useActionState(reactServerAction, undefined)
    const [formValidationErrors, setFormValidationErrors] = useState<FieldErrorsValidationMessages<T>>({})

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
                    validationStateSetter(validationRes.error.flatten().fieldErrors)
                } else {
                    validationStateSetter({})
                }
            }
        )()
    }
}