import { useDispatch, useSelector } from "react-redux";
import { HAMBURGER_MENU,YOUTUBE_LOGO,USER_LOGO, YOUTUBE_SEARCH_SUGGESTION_API } from "../utils/constants";
import { isMenuOpen } from "../utils/AppSlice";
import { Link } from "react-router-dom";
import React ,{ useEffect, useState } from "react"; 
import jsonp from "jsonp";
import { setSearchsuggestions,clearSearchSuggestions } from "../utils/SearchSlice";  // Import the action we defined

const Header = () => {

  const [searchQuery , setsearchQuery]= useState("");  // User input query
  const [suggestions, setSuggestions] = useState([]); // Search suggestions from API
  const [showSuggestion , setshowSuggestion] = useState(false);
  
  
  const dispatch = useDispatch();  // Redux dispatch function

  const cachedSuggestions = useSelector((store) => store.search.cachedsuggestions)

  // API call for fetching suggestions
 
const  getsuggestionsAPI = async (searchQuery) =>{
    try{
      const url = `${YOUTUBE_SEARCH_SUGGESTION_API}${searchQuery}`;
      jsonp(url,null, (error, data ) =>{
        setSuggestions(data[1]);  // Assuming data[1] contains the suggestions array

         // Store the result in Redux using the setSearchSuggestions action
         dispatch(setSearchsuggestions({searchQuery , suggestions:data[1] } ))


        console.log(data)
        console.log(error)
       })
    }
    catch (error) {
      console.error("Error fetching data:", error);
    }
  }
  

 //Debouncing logic 
  useEffect( () =>{
    // Only trigger API call after user stops typing for 200
    const timer = setTimeout(() => {
      if(!cachedSuggestions[searchQuery]){
        getsuggestionsAPI(searchQuery);
      }else{

      }
      
    }, 200);
    // Cleanup function to reset the timer when the user types again
    return () =>{
      clearTimeout(timer);
    }
  },[searchQuery])  // This effect runs whenever `searchQuery` changes

  
  
   

  /**
   * press key i 
   * renders the component 
   * use effect will be called .,
   * start the 1st  timer  => make an api call after 200 ms 
   * 
   * if i press the key p before the 200 ms   key -ip 
   *  destroy the old componnet  (useEffect return method is called )
   * re- render the componnet
   * useeffect is called 
   * starts the new  timer  =   makes an api call after 200ms 
   * 
   
   */

  const handleToggleMenu = ()=>{
    dispatch(isMenuOpen())

  }

  return (
    <div className="grid grid-flow-col p-2 m-2 shadow-xl">
      <div className=" flex col-span-1 content-center ">
        <img
          onClick={() =>handleToggleMenu()}
          className="h-12 cursor-pointer"
          src ={HAMBURGER_MENU}
          alt="hamburguer-menu"
        />
        <Link to={"/"}>
          <img
            className="h-12  hover:cursor-pointer"
            alt='youtube-logo'
            src={YOUTUBE_LOGO}
          />
        </Link>
      </div>
      <div className="col-span-10 content-center text-center relative " >
        <input 
          className=" w-full max-w-lg h-10 px-5 rounded-l-full border border-gray-300 focus:outline-none "  
          type= "text" 
          value={searchQuery}
          onChange={(e)=>setsearchQuery(e.target.value)}  // Update searchQuery on each keystroke
          placeholder="   Search"
          onFocus={() => setshowSuggestion(true)}
          onBlur={() => setshowSuggestion(false)}

          
          /> 
        <button 
          className=" h-10 w-10 bg-gray-200 rounded-r-full border border-gray-300 hover:bg-gray-300 transition-all ">
          🔍
        </button>
        <button 
          className="h-9 w-10 bg-gray-700 text-white rounded-full"> 
         🎙️
        </button>
        {/* Suggestions Dropdown */}
        { searchQuery && suggestions.length >0 && showSuggestion && (
          <ul className="absolute w-full max-w-xl bg-white border border-gray-300 mt-2 ml-40 rounded-b-lg shadow-lg max-h-960 overflow-y-auto z-10">
            {suggestions.map((suggestion, index) => {
              return (
              <li 
                className="px-1 py-2 text-gray-800 hover:bg-gray-100 cursor-pointer transition-all"
                key={index}
                onClick={() =>{setsearchQuery(suggestion)}}

              >
                {suggestion}
              </li>
            )
            })}
            
          </ul>
        )}

      </div>
      

      <div className="col-span-1">
        <img
          className="h-12"
          src={USER_LOGO}
          alt="user-icon"
        />
        <p>Sign in </p>


      </div>
    </div>
  )
}

export default Header