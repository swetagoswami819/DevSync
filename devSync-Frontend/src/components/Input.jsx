import './Input.css'

function Input({type="text" , placeholder , value,  onChange }){
    return(
        <>
        <div className = "input">
            <input type={type} placeholder={placeholder} value={value} onChange={onChange} />
        </div>
        </>
    )

}

export default Input;