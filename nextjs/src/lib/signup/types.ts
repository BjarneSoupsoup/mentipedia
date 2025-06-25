import { z } from "zod/v4"

const MIN_PASSWORD_LENGTH = 8
const MAX_PASSWORD_LENGTH = 64

export const PasswordSchema = z.string()
    .min(MIN_PASSWORD_LENGTH, "La contraseña ha de tener 8 caracteres, como mínimo")
    .max(MAX_PASSWORD_LENGTH, "La contraseña no puede tener más de 64 caracteres")

export const PasswordCreationRequestSchema = z.object({
    username: z.string(),
    email: z.string().email("Formato del correo electrónico incorrecto"),
    password: PasswordSchema
})