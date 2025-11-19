import { createSlice } from "@reduxjs/toolkit";

const couterSlice = createSlice({
    name:"counter",
    initialState :{
        count:0
    },
    reducers:{
        increment: (state=>{state.count++}),
        decrement : (state=>{state.count--})

    }

})

export const {increment,decrement} = couterSlice.actions
export default couterSlice.reducer