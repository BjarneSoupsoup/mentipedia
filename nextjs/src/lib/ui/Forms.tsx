import { randomBytes } from "crypto"

interface InputFieldParams {
    name: string
    type: string
    required?: boolean
    validationErrorMsgs?: string[]
    [key: string]: any
}

export function InputField({ name, type, required = true, validationErrorMsgs = [" "], ...rest }: InputFieldParams) {
    return <div className="flex flex-col justify-start items-start gap-1">
        <ul className="flex flex-col justify-start items-start text-xs text-red-700">
            {validationErrorMsgs.map((x) => {
                return <li key={randomBytes(16).toString()}>{ x }</li>
            })}
        </ul>
        
        <input required={required} className="pl-1 border-1 border-black w-48" name={name} type={type} {...rest}/>
    </div>
}

