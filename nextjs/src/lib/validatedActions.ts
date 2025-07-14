import { ServerActionResponse, ValidatedServerActionSignature } from "./ui/formTypes"
import * as z from 'zod/v4'

export function makeValidatedServerAction<T extends z.ZodObject, Y>(schema: T, serverAction: (request: z.infer<T>) => Promise<Y>): ValidatedServerActionSignature<T, Y> {
    type R = ServerActionResponse<T, Y>
    return async (_: R | undefined, req: FormData): Promise<R | undefined> => {
        const rawRequestData = Object.fromEntries(req.entries())
        console.dir(rawRequestData)
        const validationRes = await schema.safeParseAsync(rawRequestData)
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
}