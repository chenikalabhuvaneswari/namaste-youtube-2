import { createSlice } from "@reduxjs/toolkit";

// 1. **State (initialState)**
// The state is where we store our data

const initialState= {
    cachedsuggestions :{} // A map of cached search suggestions based on the search query
}
// 2. **Slice**
// The slice combines state, actions, and reducers
const SearchSlice  = createSlice({
    name:"search",  // Slice name, it could be anything (e.g., 'app', 'auth', 'user')
    initialState,  // The initial state when the app starts
    
    reducers:{
         // 3. **Actions (reducers)**

        // Action to set search suggestions in the Redux store
        setSearchsuggestions: (state , action ) =>{
              // `action.payload` contains the data that was sent with the action
            // In this case, `query` (the search query) and `suggestions` (the result list)
            const {query , suggestions} = action.payload //
            state.cachedsuggestions[query] = suggestions; // Store the suggestions by query
        },
        clearSearchSuggestions:(state) => {
            state.cachedsuggestions= {}  // Clear all cached suggestions
 
        },

       

        


    }

     
})


export const  {setSearchsuggestions,clearSearchSuggestions} =SearchSlice.actions;
// Export the reducer (it will be added to the store later)
export default SearchSlice.reducer; 
        
