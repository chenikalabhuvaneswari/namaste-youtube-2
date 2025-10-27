import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
    name:"chat",
    initialState:{
        messages:[]
    },
    reducers:{
        addmessages: (state,action ) =>{
            state.messages.splice(10,1)
            state.messages.unshift(action.payload)
        }   
    }

})
export const {addmessages} = chatSlice.actions;
export default chatSlice.reducer;