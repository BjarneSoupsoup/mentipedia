'use server'

import { redirect } from "next/navigation"
import { log } from "../system"
import { z } from "zod"
import { PasswordCreationRequestSchema } from "./types";

export interface CreateMentirologoCredentialsResponse {
    originalRequest: { [key: string]: FormDataEntryValue };
    validationErrors: z.inferFlattenedErrors<typeof PasswordCreationRequestSchema>['fieldErrors']
}

export async function createMentirologoCredentials(_: CreateMentirologoCredentialsResponse | null, formData: FormData): Promise<CreateMentirologoCredentialsResponse | null> {
    const rawRequestData = Object.fromEntries(formData.entries())
    const validationRes = PasswordCreationRequestSchema.safeParse(rawRequestData)
    if (!validationRes.success) {
        const returnedData = rawRequestData
        delete returnedData.password
        return {
            originalRequest: returnedData,
            validationErrors: validationRes.error.flatten().fieldErrors
        }
    }
    const request = validationRes.data

    log({level:"INFO", msg: { msg: "Calling backend to register mentirlogo credentials", username: request}, unit: "mentirologo"})

    redirect("/areaMentirologo")
}