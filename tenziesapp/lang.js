export function test(){
    let list= [...document.getElementsByClassName("l2save")]
    let gee=list.find(e=>e.getAttribute("attr"))
    gee.removeAttribute("attr")
    gee.classList="l2save isCancel"
    gee.style.textDecoration="line-through"
    gee.style.color="black"
    gee.style.backgroundColor="grey"
}

export function cleartest(){
    let list= [...document.getElementsByClassName("l2save")]
    list.forEach(e=>{
        if(e.hasAttribute("attr")){
           null
        }else{
            e.setAttribute("attr","marked")
        }
        e.style.textDecoration="none"
        e.style.backgroundColor="green"
        e.style.color="white"
        e.classList="l2save"
    })
}

export function checkWrong(){
    let list= [...document.getElementsByClassName("l2save")]
    let len =list.filter(e=>e.hasAttribute("attr"))
    return len.length
}