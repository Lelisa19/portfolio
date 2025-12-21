import React from 'react'
import { useState } from 'react'
function UseStateobject() {
    const [name,setName]=useState({FirstName:"",LastName:""});
  return (
    <div>
        <form>
            <input type="text" placeholder='FirstName' value={ name.FirstName} onChange={e => setName({...name,FirstName: e.target.value })}/>
            <input type="text" placeholder='FirstName' value={name.LastName} onChange={e => setName({...name,LastName: e.target.value })}/>
            <h2>Your First Name is {name.FirstName}</h2>
            <h2>Your Last Name is {name.LastName}</h2>
        </form>
    </div>
  )
}

export default UseStateobject