
import type { ButtonHTMLAttributes } from "react"

type ButtonVariant =
    | 'filled'
    | 'outlined'
    |  'custom'
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant: ButtonVariant;
}

export default function Button(props: ButtonProps) {
    const {
        type,
        variant,
        className,
        children,
        onClick
    } = props;
    const variantClassNames: {[key: string]: string} = {
        filled: 'border bg-blue-900 text-white px-4 py-2 rounded-lg',
        outlined: ' border-2 border-blue-500 py-1 px-2 rounded-lg text-blue-500',
        custom: ''
    }
    return <button
        className={`cursor-pointer ${variantClassNames[variant]} ${className}`}
        type={type}
        onClick={onClick}>
        {children}
    </button>
}