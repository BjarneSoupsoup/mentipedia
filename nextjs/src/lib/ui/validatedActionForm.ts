import { Dispatch, SetStateAction, useActionState, useEffect, useState } from "react"
import { debounce } from "throttle-debounce"
import { z } from 'zod'

const FIELD_VALIDATION_THROTTLE_MS = 100

type FiledErrorsValidationMessages<T extends z.ZodType> = z.inferFlattenedErrors<T>['fieldErrors']

type ServerActionResponse<T extends z.ZodType> = {
    originalRequest: { [key: string]: FormDataEntryValue }
    validationErrors: FiledErrorsValidationMessages<T>
}
type ServerActionFun<T extends z.ZodType> = (prevReq: ServerActionResponse<T> | null, req: FormData) => Promise<ServerActionResponse<T> | null>

export function useValidatedForm<T extends z.ZodType>(serverAction: ServerActionFun<T>, schema: T) {
    const [formState, formAction] = useActionState(serverAction, null)
    const [formValidationErrors, setFormValidationErrors] = useState<FiledErrorsValidationMessages<T>>({})

    useEffect(() => {
        if (formState?.validationErrors) {
            setFormValidationErrors(formState.validationErrors)
        } else {
            setFormValidationErrors({})
        }
    }, [formState])


    return { formValidationErrors, setFormValidationErrors, formAction }
}

export function makeInputValidationCallback<T extends z.ZodType>(validationStateSetter: Dispatch<SetStateAction<FiledErrorsValidationMessages<T>>>, schema: z.ZodType) {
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