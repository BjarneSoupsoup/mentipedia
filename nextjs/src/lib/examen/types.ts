import * as z from "zod/v4"
import { PREGUNTAS } from "./preguntas"
import { isEmailRegistered, isMentirologoNameRegistered } from "../db"

export type Examen = PreguntaExamen[]

export interface PreguntaExamen {
    enunciado: string,
    respuesta: RespuestaTexto | RespuestaListaTextos | RespuestaNumerico
}

export type RespuestaT = RespuestaTexto | RespuestaListaTextos | RespuestaNumerico

export interface RespuestaTexto {
    tipo: "texto",
    textosValidosEsperados: string[]
}

export interface RespuestaListaTextos {
    tipo: "listaTexto"
    listaTextosValidosEsperados: string[][]
}

export interface RespuestaNumerico {
    tipo: "numérico"
    numeroEsperado: number
    variacionAceptadaAbsoluta: number
}

export const NombreMentirologoSchema = z.string().refine(async (x) => !(await isMentirologoNameRegistered(x)), "Nombre ya registrado")
export const CorreoMentirologoSchema = z.string().refine(async (x) => !(await isEmailRegistered(x)), "Correo electrónico ya registrado")

export const AltaMentirologoRequestSchema = z.looseObject({
    nombreMentirologo: NombreMentirologoSchema,
    correoMentirologo: CorreoMentirologoSchema
}).check(ctx => {
    const respuestaKeys = Object.keys(ctx.value).filter(
        key => key.startsWith('respuesta_')
    );
    if (respuestaKeys.length !== PREGUNTAS.length) {
        ctx.issues.push({
            code: "custom",
            input: ctx.value,
            message: "INVALID_NUMBER_OF_RESPUESTAS"
        })
        return
    }
})
