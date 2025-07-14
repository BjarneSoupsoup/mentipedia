import * as z from 'zod/v4'

export type FieldErrorsValidationMessages<T extends z.ZodObject> = z.core.$ZodFlattenedError<z.core.output<T>>['fieldErrors']

export type FormEntries = { [key: string]: FormDataEntryValue }

export type ServerActionLogicResponse<Y> = {
    originalRequest: FormEntries,
    data: Y
}

export type ServerActionResponse<T extends z.ZodObject, Y> = DiscriminableUnion<{
    validationErrorResponse: {
        originalRequest: FormEntries,
        errors: FieldErrorsValidationMessages<T>
    },
    response: ServerActionLogicResponse<Y>
}>

export type ValidatedServerActionSignature<T extends z.ZodObject, Y> = (_: ServerActionResponse<T, Y> | undefined, req: FormData) => Promise<ServerActionResponse<T, Y> | undefined>