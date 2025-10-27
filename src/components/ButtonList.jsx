import { useRef } from 'react'
import React  from 'react'
import Button from './Buttons'

const ButtonList = () => {
  const scrollRef = useRef(null)   //create  a ref

  const scrollLeft = ()=>{
    scrollRef.current.scrollBy({left:-200,behavior:"smooth"})
  } 
  const scrollRight = () =>{
    scrollRef.current.scrollBy({left:200,behavior:"smooth"})
  }
  const buttonNames = [
    "All",
    "Videos",
    "Music",
    "Movies",
    "Drama",
    "Games",
    "Sports",
    "News",
    // "BiggBoss",
    // "TeluguCinema",
    // "Dance",
    // "Comedy",
    // "Standup",
    // "Education",
    // "Parenting",
    "Kids",
    "Films",
    "Live",
    "Romantic comedy",
    "React Routers",
    "Podcasts",
    "Websites",
    "Computers",
    "Cricket",
    // "Kabadi",
    "Cooking",
  ];
   
  return (

    
    <div className='flex  items-center w-full '> 
      <button className='bg-gray-200 rounded-lg px-2 py-2 m-2' onClick={() =>scrollLeft()}>
        ◀
      </button>

      <div ref={scrollRef} className='flex w-5/12   whitespace-nowrap overflow-x-auto space-x-2 '>
        {buttonNames.map((Name , index ) =>(
          <Button key={index} name= {Name} />
        ))}
      </div>
 
      <button className='bg-gray-200 rounded-lg px-2 py-2 m-2' onClick={()=>scrollRight()}>
        ▶
      </button>
      
    </div>
  )
}

export default ButtonList