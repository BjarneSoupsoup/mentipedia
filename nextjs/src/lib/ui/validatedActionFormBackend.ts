'use server'

import * as z from "zod/v4"
import { ServerActionResponse } from "./validatedActionForm"

function makeReactServerAction<T extends z.ZodType, Y>(schema: T, serverAction: (request: z.infer<T>) => Promise<Y>) {
    type R = ServerActionResponse<T, Y>
    return async (_: R | undefined, req: FormData): Promise<R | undefined> => {
        const rawRequestData = Object.fromEntries(req.entries())
        console.dir(rawRequestData)
        const validationRes = schema.safeParse(rawRequestData)
        if (!validationRes.success) {
            console.dir(validationRes)
            return {
                originalRequest: rawRequestData,
                type: "validationErrorResponse",
                errors: z.flattenError(validationRes.error).fieldErrors
            }
        } else {
            const x = validationRes.data

        }
        return {
            type: "response",
            originalRequest: rawRequestData,
            data: await serverAction(validationRes.data)
        }
    }
}
