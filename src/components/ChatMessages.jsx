import React from 'react' 
import { USER_LOGO } from '../utils/constants'

const ChatMessages = ({name , message}) => {
  return (
    <div className='flex items-center '>
        <img
            className="h-9 p-2"
            src={USER_LOGO}
            alt="user-icon"
        />
        <div className=''>
          <span className='p-2  font-bold'>{name}</span>
          <span className='p-1'>{message}</span>
        </div>    
    </div>
  )
} 

export default ChatMessages