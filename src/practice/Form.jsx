import react from "react";
import { useState } from "react";
function Form() {
    const [Name,setName]=useState("");
    const handleSubmit=(e)=>{
        setName(e.target.value)
    }
    return(
    
       <form>
        <label>
            Name:
            <input type="text" value={Name} onChange={handleSubmit}/>
        </label>
        <p>Your name is: {Name}</p>
       </form>
       
    )
        
    
}
export default Form;
       
