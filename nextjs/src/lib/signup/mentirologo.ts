'use server'

import { redirect } from "next/navigation"
import { log } from "../system"
import * as z from "zod/v4"

import { PasswordCreationRequestSchema } from "./types";

export async function createMentirologoCredentials(request: z.infer<typeof PasswordCreationRequestSchema>) {
    log({ level: "INFO", msg: { msg: "Calling backend to register mentirlogo credentials", username: request.username, email: request.email }, unit: "mentirologo" })

    redirect("/areaMentirologo")
}