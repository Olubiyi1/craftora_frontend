import "./buttonProps.css"
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>{
    children:React.ReactNode
    variant:"primary" | "secondary",
    className?:string
}

function Button({children,variant,className,...props}:ButtonProps){
    return <button className={`${variant} ${className ?? ""}`}{...props}>{children}</button>
}

export default Button;