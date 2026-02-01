import './Button.css'

function Button({text , onClick , variant= "primary" , disabled = false}){
    return(
        <>
            <button onClick={onClick} className= {variant} disabled = {disabled}>{text}</button>
        
        </>
    )

}
export default Button;