import React from "react"
import { Counts, Subcribe, timeshii} from "./script"
import data from "../claudeApp/data"
import { useDispatch, useSelector } from "react-redux"
import { deleting, increment, myasync } from "./reduxStore"
import {UserProfile} from "../claudeApp/index"


const reducerFunc = (state,action)=>{
    switch(action.type){
        case "add":{
            return {count: state.count + 1}
        }
        case "subtract":{
            return {count: state.count - 1}
        }
    }
}
export function Hookeg(){
    const [a,setA]=React.useState(0)
    const [ispending, startTransition] = React.useTransition();
   
    // use effect hooks runs when mounted it runs once and exist if an [] is used
    // example for api calls when page loads
    // just like usestate it triggers a re rendering of the page
    // without that list [] which is a dependency tracker it runs everytime a page is mounted
    //used to call impure function that happens outside browser api


    React.useEffect(()=>{
            console.log("yes")  
            //call data every five munutes  
            // timeshii()
    },[])

    // use state can also be used to trigger a function when there is a change in state  
    React.useEffect(()=>{
            console.log("boey")
    },[a])

    // using the reducer hooks lets handle more complex state changes  
    // defines a state and uses a dispacth to add various data to element based on events
    // it contains a fuction and an object
    // based on values in the dispacth the function is called 
    // the function contains the state and an action to manipulate state 
    // based on data given to an element based based off the depatch  

    const [state, dispatch]=React.useReducer(reducerFunc,{count:0})

    // useref acts like a box, values here stay thesame even when the parent component re renders
    // also used to access dom  element directly

    // how to directly access and manipulate down element with user. 
    // set ref equals to useref in the element you want to access directly
    function Userefdontrerender(){
      userefhook.current.innerHTML="disabled"
       userefhook.current.disabled=true
    }
    const userefhook= React.useRef()


    // the uselayout hooks is similar to useeffect but runs before 
    // elements get painted or rendered into the screen
    React.useLayoutEffect((e)=>{
        // it get logged even before other top consolelogs
        // it can be used to check the windows height for mobile based interactions
        console.log(scrollhook.current.scrollHeight)
    })
    const scrollhook= React.useRef()


    // usetransition hooks is usually used to display a sub event before an expensive event 
    // wraps up eg calls from API

    function transit(){
        let countss =0
        startTransition(()=>{
            countss=Counts()
         })
        setA(prev=>prev + countss)
    }
    

    // usedeferedQuery hook is similar to usetransition but is used to defered updates of 
    // non critical ui-components eg filtering data based on user input
   
    let items_filter=['able','cable','orange','manu','lion','den','staysafe','boys']
    let [input,setInput]= React.useState(null)
    let defferedquery = React.useDeferredValue(input)

    let filtered_items= []
    items_filter.forEach(items =>{items.includes(defferedquery) ? filtered_items.push(items) : null} )
    console.log("this is",filtered_items)


    // UseSyncExternaalStore Hook
    //    Subscribing to an external store
    // Subscribing to a browser API 
    // allow components to use external store concurrently and changes made to the store 
    let ourSub = React.useSyncExternalStore(Subcribe.subscribe,Subcribe.getSnapshot)
    const formInput= React.useRef()
    const Inputdel= React.useRef()
    function getFormData(){
        Subcribe.addData(formInput.current.value)
        console.log(formInput.current)
        formInput.current.value=""
    }
    function deleteDat(dataElement){
        Subcribe.RevaddData(dataElement)
    }


    /** REDUX allows you to have global state in your application that can be accesed anywhere
     * store holds data that should be accessed
     * Action performs a manipulation on data
     * reducer take action and depending of type causes an update in the store
     */

    const currIdiots = useSelector((State)=>State.counter)
    const dispatch_ = useDispatch()

    return(
        <>
            <button onClick={()=> setA(prev=> prev+1)}>{a}</button>
            {/* use reducer dependencies  */}
            <h3 onClick={()=>dispatch({type:"add"})}>{state.count}</h3>
            <h3 onClick={()=>Userefdontrerender}>{state.count}</h3>
            <h3 onClick={()=>dispatch({type:"subtract"})}>{state.count}</h3>

            {/* use ref dependencies */}
            <button onClick={()=>Userefdontrerender()} ref={userefhook}> hello </button>

            {/* uselayout dependencies */}
            <section ref={scrollhook} className="hookcon">
                <header className="hookheader">
                </header>
                <main>
                    <h1>heloo</h1>
                    <h1>heloo</h1>
                    <h1>heloo</h1>
                </main>
            </section>

            {/* use transition dependencies */}
            <h1>{a}</h1>
            {ispending && <h1> loading...</h1>}
            <button onClick={(e)=>transit()}> useTransition</button>

            {/* usedefered query dependencies */}
            <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} name="" id="" />
            {filtered_items.map((list,index)=><li key={index}>{list}</li>)}    

            {/* useSyncexternalstore dependencies */}
            <br /> <br />
            <input type="text" ref={formInput} />
            <button onClick={getFormData}>submit</button>
            <br />
            {ourSub.map(obj=>
                 <div>
                  <li>{obj}</li>
                  <button onClick={()=>deleteDat(obj)}>delete</button> 
                  <br />
                </div>
            )}
           
           {/** redux hooks  **/}
           
           <button> 1 </button>
           <button onClick={()=> dispatch_(increment())}> add </button>
           <button onClick={()=> dispatch_(myasync("hello"))}> Asyncadd </button>
             { currIdiots.value_check ? <p>loading</p> : null}
 

            {currIdiots.value.map(e => <> <li>{e}</li><button onClick={()=> dispatch_(deleting(e))}>del</button> </>)}
       
        </>
    )
}