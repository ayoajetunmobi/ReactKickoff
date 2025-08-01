import React, { useState } from "react"
import  Get_data  from "./data"
import { GlobalProps } from "./mycontextFile"
import {DisplayBtn} from "../contextReact/context" 
import { Subcribe } from "../reactHooks/script"

export function Index(){
    return(
        <>
        </>
    )
}

export function Form(){
    // using the Usesynsunscribeexternalstore
    const external = React.useSyncExternalStore(Subcribe.subscribe, Subcribe.getSnapshot)

     // data is the state data, upstate a function to update the state
    let[data, upstate]= React.useState(0)

    // handling states as list
    let[listData, ListUpdate]= React.useState([])
   

    // handling states as objects
     let[objData, objUpdate]= React.useState({
        Name : "hello world",
        contact : "090923475",
        isactive : false
     })

     function add(){
        // within the upstate finction context (prev + anythin eg Data like in our example prevData)
        //  is a way to access the current value of data,i.e the state
           upstate(prevData => (prevData < 20 ? prevData + 1 : 20) )
    }
    function minus(){
        upstate(prevData => (prevData > 0 ? prevData - 1 : 0) )
    }
  

    // ADDING THINGS TO A LIST AND DISPLAYING IT LINE BY LINE
    let myingredients = listData.map(ingri=> <li className="ingri2use">  {ingri} </li> )
    
    function Handleform(formData){
        // how to get data from a form in react in react when onSubmit is specified in form
        // event.preventDefault()
        // const docs = new FormData(event.currentTarget).get("ingredient")

        // getting form data withe react when action is specified
     
        const docs = formData.get("ingredient")

        // get all datafrom checkbox for multiple selection
        const checks = formData.getAll("checkdata")

        // console.log(docs,checks, Object.fromEntries(formData)) // turn a form to an object pass straight to database
        // A way to add to the to an array
      
        return ListUpdate(prev=>[...prev,docs])
       
    }
    

    // update value in an object state
    function isactive(){
        objUpdate(prevData =>({ 
                ...prevData,
                isactive: !prevData.isactive
        })
      )

    } 

    // grabing every data type by user on form field
    function getInput(e){
        // console.log(e.target.value)
    }

    return(
        <>
            <form className="form" action={Handleform}>
                <input onChange={getInput} className="input" type="text" placeholder="eg. maggi"  name="ingredient" />
                <input className="button" type="submit" value="⁜ Add Imgredient" />

            </form>
            {/* another subscriber of the UseSyncexternalstore */}

            {external.map(obj=><li>{obj}</li>)}
            { listData.length > 0 ?
                <>  
                    <h3 className="H1Ingri">INGREDIENTS LISTED</h3> 
                    <ul className="listItemsCon">{myingredients} </ul> 

                    { listData.length > 4 ?
                        <section className="recipCon">
                            <h5> READY FOR A RECIPE ? </h5>  
                            <main className="recipGenCon">
                                <h5>Generate a recipe for your ingredient</h5>
                                <button> Get a recipe </button>
                            </main>
                        
                        </section> 
                    : null}

                </>
            
            : null }

        {/* pass state as a props down to a child element or another function */}
            <button onClick={minus}> - </button>
              <Sidejobs data={data} />
            <button onClick={add}> + </button>  

        {/* pass down use state and function to another component */}
        <UserProfile profile={objData} toggle={isactive} />
          

        {/* 
            <form action={Handleform}>
                <fieldset>
                    <legend>
                        myChecksboxes
                    </legend>
                    <label htmlFor="1">
                        <input type="checkbox" value="bad" name="checkdata" id="1" />
                        bad
                    </label>
                    <label htmlFor="2">
                        <input type="checkbox" value="good" name="checkdata" id="2" />
                        good
                    </label>
                    <label htmlFor="3">
                        <input type="checkbox" value="excellent" name="checkdata" id="3" />
                        excellent
                    </label>
                <input type="text" name="hry" id="" />
                </fieldset>
                <input type="submit" />
                
            </form>

            <button onClick={minus}> - </button>
            <button>{datagotten}</button>
            <button onClick={add}> + </button>   
        
            <div>
                <h3>{objData.Name}</h3>
                <h6>{objData.contact}</h6>
                <button className={ objData.isactive ? "active" : ""} onClick={isactive}> {objData.isactive? "active": "not active"} </button>
            </div> 
        */}

        </>
    )
}

// function we passed our usestate state to as props
export function Sidejobs(data){
    return(
     <>
        <button>{data.data}</button>
     </>
    )
}

// function we passed our function to as a props

export function UserProfile(props){
   

     return( 

      
        <div>
            <h3> {props.profile.Name} </h3>
            <h6> {props.profile.contact} </h6>
            <button className={ props.profile.isactive ? "active" : ""} onClick={props.toggle}> 
                {props.profile.isactive? "active": "not active"} 
            </button>
        </div> 

     )
}

export function PianoPads(){
       
    return(
        <GlobalProps.Provider value={Get_data} >
            <DisplayBtn />
        </GlobalProps.Provider>        
    )

}