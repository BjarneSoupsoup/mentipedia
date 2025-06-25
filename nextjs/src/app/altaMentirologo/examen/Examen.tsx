import { checkExam } from "@/lib/examen/checker";
import { PREGUNTAS } from "@/lib/examen/preguntas";
import { AltaMentirologoRequestSchema, NombreMentirologoSchema, RespuestaT } from "@/lib/examen/types";
import DepresseableButton from "@/lib/ui/DepresseableButton";
import { InputField } from "@/lib/ui/Forms";
import { FormEntries, makeInputValidationCallback, useValidatedForm } from "@/lib/ui/validatedActionForm";
import Form from "next/form";
import { redirect, RedirectType } from "next/navigation";
import React, { useActionState, useEffect, useRef, useState } from "react";

function MultiTextField({ multiTextInputName, originalRequest }: { multiTextInputName: string, originalRequest: FormEntries | undefined }) {
    const [ inputFields, setInputFields ] = useState<any[]>([])
    const lastInputIdx = useRef(0)

    useEffect(() => {
        const makeInputFieldData = function(idx: number) {
            return {
                required: idx === 0, name: `${multiTextInputName}_${idx}`, idx: idx, onInput: (x: React.ChangeEvent<HTMLInputElement>) => {
                    if (lastInputIdx.current === idx) {
                        if (x.target.value && x.target.value !== "") {
                            lastInputIdx.current = lastInputIdx.current + 1
                            setInputFields((oldInputFields) => {
                                const oldInputFieldsCopy = oldInputFields.slice()
                                if (idx === 0) {
                                    return oldInputFieldsCopy.concat(makeInputFieldData(idx + 1))    
                                } else {
                                    const lastOldField = oldInputFieldsCopy.pop()
                                    lastOldField.required = true
                                    return oldInputFieldsCopy.concat(lastOldField, makeInputFieldData(idx + 1))
                                }
                            })
                        }
                    } else if (lastInputIdx.current - 1 === idx) {
                        if (!x.target.value || x.target.value === "") {
                            lastInputIdx.current = lastInputIdx.current - 1
                            setInputFields((oldInputFields) => {
                                const oldInputFieldsCopy = oldInputFields.slice()
                                oldInputFieldsCopy[oldInputFieldsCopy.length - 2].required = false
                                return oldInputFieldsCopy.slice(0, -1)
                            })
                        }
                    }
                }
            }
        }

        setInputFields([makeInputFieldData(0)])
    }, [])

    return(
        <div className="flex flex-col justify-start items-start gap-1">
             { inputFields.map((x) => { return(
                <InputField 
                    name={x.name} type="text" key={x.idx} onInput = {x.onInput} placeholder = "( . . . )" required = {x.required}
                    defaultValue = { originalRequest ? originalRequest[x.name].toString() : undefined }
                />
             ) }) }
        </div>
    )
}

// Depending on the expected answer, render the input a way or another
function renderPreguntaInput(pregunta_idx: number, respuesta: RespuestaT, originalRequest: FormEntries | undefined) {
    const inputName = `respuesta_${pregunta_idx}`
    const defaultValue = originalRequest ? originalRequest[inputName].toString() : undefined

    if (respuesta.tipo == "texto") {
        return <InputField name={ inputName } type="text" defaultValue = { defaultValue } />
    } else if (respuesta.tipo == "listaTexto") {
        return <MultiTextField multiTextInputName= { inputName } originalRequest={ originalRequest }/>
    } else if (respuesta.tipo == "numérico") {
        return <InputField name={ inputName } type="number" defaultValue = { defaultValue } />
    }
}

export default function Examen({ onSuccessfulExamenFinish }: { onSuccessfulExamenFinish: (nombreMentirologo: string, emailMentirologo: string) => void }) {
    const { formAction, formValidationErrors, setFormValidationErrors, formResponse } = useValidatedForm(checkExam, AltaMentirologoRequestSchema)

    const mentirologoNameValidationCallback = makeInputValidationCallback(setFormValidationErrors, NombreMentirologoSchema)

    useEffect(() => {
        if (formResponse) {
            onSuccessfulExamenFinish(
                formResponse.originalRequest["nombreMentirologo"].toString(), 
                formResponse.originalRequest["emailMentirologo"].toString()
            )
        }
    }, [formResponse])

    const testFailDiv = <div className="flex flex-col items-center justify-start gap-2 w-full">
        <section className="flex flex-col items-center justify-start gap-2 w-3/4 mt-5 border-2 p-1">
            <div className="relative w-1/4 h-auto">
                <img src="/pictures/zapatero.webp" alt="zapatero" className="w-full h-full object-fill" />
            </div>
            <p className="text-center"> Tu examen aún presenta <b>errores</b>. <span className="text-red-700 underline">Corrígelo. No eres digno.</span></p>
        </section>
    </div>

    const examForm = <Form 
            action={ formAction } className="flex flex-col justify-start items-start gap-8">
            <div className="flex flex-col w-60 gap-5">
                <div>
                    <p className="text-xl"><b>Nombre del solicitante:</b></p>
                    <InputField 
                        name="nombreMentirologo" type="text" validationErrorMsgs={formValidationErrors.nombreMentirologo}
                        onInput = { mentirologoNameValidationCallback }
                        defaultValue={ formResponse?.originalRequest["nombreMentirologo"] }
                    />
                    <p className="text-xs text-gray-600">
                        Este será su seudónimo público
                    </p>
                </div>
                <div>
                    <p className="text-xl"><b>Correo electrónico:</b></p>
                    <InputField 
                        name="correoMentirologo" type="email" validationErrorMsgs={formValidationErrors.correoMentirologo}
                        defaultValue={ formResponse?.originalRequest["emailMentirologo"] } 
                    />
                </div>
            </div>
            { PREGUNTAS.map((x, idx) => {return(
                <div key={idx} className="flex flex-col gap-2">
                    <p> <b>{idx + 1}</b>º  { x.enunciado }: </p>
                    { renderPreguntaInput(idx, x.respuesta, formResponse?.originalRequest!) }
                </div>
            )}) }
            <div className="flex flex-col w-full items-center justify-start">
                <DepresseableButton submit={ true }>
                    Presentar examen
                </DepresseableButton>
            </div>
        </Form>

    if (formResponse?.data.type === "unexpectedErrorResponse") {
        redirect("/500", RedirectType.push)
    }

    return(
        <div className="flex flex-col w-6/7 gap-5">
            { examForm }
            { formResponse?.data.type === "examValidityResponse" && !formResponse.data.examOK && testFailDiv }
        </div>
    )
}