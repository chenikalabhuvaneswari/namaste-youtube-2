import { configureStore } from "@reduxjs/toolkit"
import menuReducer from "./AppSlice"
import searchReduer from "./SearchSlice"
import chatReducer  from "./chatSlice"

const AppStore = configureStore({
    reducer:{
        app:menuReducer,
        search:searchReduer,
        chat:chatReducer,
    }


})

export default AppStore;
