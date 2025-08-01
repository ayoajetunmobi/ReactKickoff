import { useEffect, useState } from "react";
import { useRef } from "react";
import { test,cleartest,checkWrong } from "./lang";
// import { nanoid } from "@reduxjs/toolkit";



export function Mygame(){
    // calling the function that way in our state prevents react from calling the function on every render
    const [randomNum, setrandomNum] = useState(()=>newloop());
    const mysubtn= useRef(null)

    function newloop(){
        const newdie = [];
        for(let i = 0; i<10; i++ ){
           const rand = Math.ceil(Math.random() * 6)
           const objective= {
                "value":rand,
                "isHeld":false,
                "id":i
            }
            newdie.push(objective)
        }
        return newdie
    }

    const submit={
        value:randomNum.every(e=> e.isHeld ) &&  randomNum.every(e=>e.value == randomNum[0].value)
    }

    useEffect(()=>{
        submit.value ? mysubtn.current.focus() : null
    }, [submit.value])


    function rollDice(){
        setrandomNum(prev=>prev.map((e)=>{
                return (e.isHeld ? {...e}  : {...e, value: Math.ceil(Math.random() * 6) })
          })
        )

    }

    function holddie(id){
        setrandomNum(prev=> prev.map((e)=>
            {return e.id == id ? {...e, isHeld:!e.isHeld}: e}
        ))
    }

    function newGame(){
        setrandomNum(prev=> prev.map((e)=>
            {return {...e, value: Math.ceil(Math.random() * 6), isHeld:!e.isHeld} }
        ))
    }

    return(
        <>

            {submit.value ? <p>congratulations you won, you can start a new game</p>: null }
            <div className="TenziebtnCova">
                {randomNum.map(e=><button onClick={()=>holddie(e.id)} className={e.isHeld ? "btnTenzie btnTenzieActive":"btnTenzie"}>
                                           {e.value}
                                </button>
                            )}
            </div>
            <br/>
            <br/>

            <section className="submitTenzie">
                <button ref={mysubtn} onClick={submit.value ? ()=> newGame() : ()=>rollDice() } className="rollBtn">{submit.value ? "NEW GAME" : "ROLL" }</button>
            </section>
        </>
       
    )

}

export function Huggman(){
    const [guess,setguess]=useState([]);
    const [won,setWon]= useState(false)
    const [letters,setletters] = useState([]);
    const [hasWongame, setHaswon]= useState(false)
    const [lost, haslost]= useState(false)
     const [missguess,setmissguess] = useState([]);
    let display_lettes=[];

    const alphabets="abcdefghijklmnopqrstuvwxyz"

    useEffect(()=>{
        let randomword=["REACT","HELLO","LILBABY","FUCKHER","CHELSEA","VIRGIN","PLUTO","BADBOY"]
        let num = (Math.ceil(Math.random() * randomword.length))-1
        setletters([randomword[num]])
        setMissingWords([randomword[num]])
    },[won])

    function setMissingWords(letter){
        let lettersArray = []
        setguess([])
        for(let i=0;i<2;i++){
           display_lettes.push(Math.ceil(Math.random() * letter[0].length)) 
        }
        letter[0].split("").map((e)=>{
            setguess(prev=>[...prev,e])
            if(e==letter[0][display_lettes[0]-1]){
                lettersArray.push(e)
            }else if(e==letter[0][display_lettes[1]-1]){
                lettersArray.push(e)
            }else{
                lettersArray.push("_")
            }
        })
        setletters(lettersArray) 
    }

    function ClickedData(e){
       let numb = letters.findIndex(indx=> indx == "_")
       let capital= String(e).toUpperCase()
      
        if(guess[numb]==capital){
            letters[numb]=capital
            let mani=[...letters];
            setletters(mani)
            if(letters.findIndex(indx=> indx == "_") == -1){
                setHaswon(true)
            }
        }else{
            if(checkWrong()<=1){
                haslost(true)
            }else{
                setmissguess(prev=> [...prev,e])
                test()
            }
        }         
    }
    function gamewon(){
        setWon(prev=> !prev)
        setHaswon(false)
        haslost(false)
        cleartest()
        setmissguess([])
    }

    function checkclass(e){
        let classname  ="spanword";
        if(missguess.includes(e)){
            console.log("miss")
            return classname="wrong"
        }
        if(letters.includes(String(e).toUpperCase())){
            return classname="isright"
        }
        return classname
    }
    const listalpha= alphabets.split("").map(e=> <span onClick={()=>ClickedData(e)} className={checkclass(e)}>{e}</span>)

    return(        
        <div>
            <br />
            <br /><br />

            {lost ? <button onClick={()=> gamewon()}> GAME LOST START NEW GAME </button>:null}
            {hasWongame ? <button onClick={()=> gamewon()}> CONGRATS, START NEW GAME </button>:null}
            <section className="conLang">
                <p className="l2save" attr="marked">css</p>
                <p className="l2save" attr="marked">html</p>
                <p className="l2save" attr="marked">javascript</p>
                <p className="l2save" attr="marked">react</p>
                <p className="l2save" attr="marked">Type Script</p>
                <p className="l2save" attr="marked">node.js</p>
                <p className="l2save" attr="marked">python</p>
                <p className="l2save" attr="marked">ruby</p>
                <p className="l2save" attr="marked">assembly</p>
            </section>
            <section className="conspan"> {letters.map(e=> <span className="spanword">{e}</span>)} </section>
            <br /><br />
            <section className="keyboard">
                    {listalpha}
            </section>
        </div>
    )
}
