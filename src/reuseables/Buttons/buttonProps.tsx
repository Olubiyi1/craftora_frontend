import "./buttonProps.css"
interface ButtonProps{
    children:React.ReactNode
    variant:"primary" | "secondary",
    className?:string
}

function Button({children,variant,className}:ButtonProps){
    return <button className={`${variant} ${className ?? ""}`}>{children}</button>
}

export default Button;