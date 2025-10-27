import { createSlice } from "@reduxjs/toolkit";

const AppSlice = createSlice({
    name :"app",
    initialState:{
        toggleMenu: true ,
    },
    reducers:{
        isMenuOpen:(state) =>{
            state.toggleMenu= !state.toggleMenu
        },
        closeMenu:(state) =>{
            state.toggleMenu= false;
        }
    }
})
export const {isMenuOpen, closeMenu} = AppSlice.actions;
export default AppSlice.reducer;