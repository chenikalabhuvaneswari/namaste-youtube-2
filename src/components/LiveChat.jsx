import React, { useEffect, useState } from 'react'
import ChatMessages from './ChatMessages'
import { useDispatch, useSelector } from 'react-redux';
import { addmessages } from '../utils/chatSlice';
import { generateRandomName ,makeid} from '../utils/helpers';


const LiveChat = () => {
  const dispatch = useDispatch();
  const liveMessages = useSelector((store) =>store.chat.messages);
  console.log( "type of live messages " +typeof(liveMessages))
  const [liveMessage , setLiveMessage] = useState("")

  useEffect(()=>{
    const interval = setInterval(() =>{
      //api polling 
      console.log("api polling" )
      dispatch(addmessages({
        name:generateRandomName(),
        liveCommment :makeid(10),
      }))

    },200);

    return () =>{clearInterval(interval)}

  },[]);
  return (
    <div className='h-24'>
      <div className='h-[400px] ml-2 p-2 border border-black bg-slate-100 rounded-lg overflow-y-scroll flex flex-col-reverse '>

      {liveMessages.map((onecOMMENT , index ) =>{
        //dont use index as key 
        return (
          <ChatMessages key={index}  name ={onecOMMENT.name} message = {onecOMMENT.liveCommment}/>

        )
      })}
      </div>
      <form className='border border-black flex pt-1 w-96 mx-2 mt-2' 
        onSubmit={(e) =>{
          e.preventDefault();
          dispatch(addmessages({
            name:"bhuvana",
            liveCommment:liveMessage,
          }))
          setLiveMessage("")
        }}
      >
        <input
          className='m-2  border border-black w-60'
          type='text'
          value={liveMessage}
          onChange={(e)=>(
            setLiveMessage(e.target.value)
          )} 

        />
        <button 
          className='rounded-md border border-black m-2 w-24 bg-green-400'>
          Send
        </button>
      </form>
    </div>
  )
}

export default LiveChat

