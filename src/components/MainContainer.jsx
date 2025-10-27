import React from 'react'
import ButtonList from './ButtonList'
import VideoContainer from './VideoContainer'

const MainContainer = () => {
  return (
    <div className='col-span-12 p-2 m-2 w-full  '>
      <ButtonList/>
      <VideoContainer/>
    </div>
  )
}
export default MainContainer