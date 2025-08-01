import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// REDUX MAIN STATES FUNCTIONS AND REDUCERS
// const appSlice = createSlice({
//     name:"slice1",
//     mystate,
//     reducers:{

//     }
// })
export const slicers = createSlice({
    name:"slice2",
    initialState:{
        value: [],
        value_check:false
    },
    reducers:{
        increment:(state)=>{
            state.value.push(1)
        },
        deleting:(state,action)=>{
            state.value= state.value.filter(e=> e != action.payload)
        }
    },

   extraReducers:(builder)=>{
    builder.addCase(myasync.pending,(state)=>{
        state.value_check=true
    
    }).addCase(myasync.fulfilled,(state,action)=>{
        state.value=[...state.value,"see","big","fish",action.payload]
          state.value_check=false
    }).addCase(myasync.rejected,()=>{
       console.log("rejected")
    })


   } 
})

// used for asynchronous actions 
//use this function directly in your dispatcher
export const myasync= createAsyncThunk(
   'slice2/myasync',
   async (data)=>{
        await new Promise((resolve)=>setTimeout(resolve,5000))
        console.log(data)
        return data
   }
)

export const {increment,deleting}= slicers.actions
export default slicers.reducer

