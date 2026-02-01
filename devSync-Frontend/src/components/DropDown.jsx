import { useState } from "react";

import './DropDown.css';

function DropDown({list , IconImg , dropdownTitle}){
    const [open , setOpen] = useState(false);

    return(
        <>
        <div className = "dropdown">
            <button className= "dropdown-btn" onClick = {()=>setOpen(!open)}>
                {dropdownTitle} 
                <img src={IconImg} alt="IconImage" className = "iconImg" />
        
            </button>
            
            {open && (
                <ul className = "dropdown-list">
                    {list.length === 0 && <li>Nothing to displayed</li>}
                    {list.map((l)=>(
                        <li key={l.id}>{l.title}</li>

                    ))}
                </ul>
            )}
        </div>
        </>
    );
}
export default DropDown;