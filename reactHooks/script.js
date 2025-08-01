export function Counts(){
    let j=0;
    for (let i=0; i< 200000;i++ ){
       j=i *2;
  }
    return j
}

let storedata = [];
let listeners=[]
let mylist=[]

export const Subcribe = {
  addData : (data)=>{
      storedata = [...storedata,data]
      console.log(storedata)
      emitChange()
  },
  RevaddData : (data)=>{
      storedata = storedata.filter((list)=> list != data)
      emitChange()
  },
  subscribe :(listener)=> {
    listeners = [...listeners, listener];
    return () => {
      listeners = listeners.filter(l => l !== listener);
    };


    /**
     * another simple example to show users when they are online or offline
        window.addEventListener('online', callback);
        window.addEventListener('offline', callback);
        return () => {
          window.removeEventListener('online', callback);
          window.removeEventListener('offline', callback);
     */
  },
  getSnapshot:()=> {
    return storedata;
    // return navigator.onLine;
  }
}

function emitChange() {
  for (let listener of listeners) {
    listener();
  }
}

let baza= 4
export const timeshii = ()=>{
   setInterval(wego,1000)
}

function wego(){
  baza= baza+1
  console.log("i am settimeout",baza)
}