import React from "react"
import { GlobalProps } from "../claudeApp/mycontextFile"

export function DisplayBtn(){
  const myBtnData = React.useContext(GlobalProps)
  const [mystate,setmystate] = React.useState(myBtnData)
 
  function toogle(id){
    setmystate(prevstate=> prevstate.map(btn=>{
       // react hack for this situation of updating the state of an object in a multi object senerio 
         return (btn.id == id ? {...btn, ison:!btn.ison}  : btn )
      } 
    ))     
  }

  const btn = mystate.map(btn => 
            <button className={btn.ison ? "btnison" : "" }  key={btn.id} onClick={(e)=> toogle(btn.id)}>
                          {btn.id}
            </button> )
    return(
        <>
         {btn}
        </>
    )
}