import React from 'react'
import SideBar from './SideBar'
import MainContainer from './MainContainer'
import { Outlet } from 'react-router-dom'

const Body = () => {
  return (
    <div className='grid grid-flow-col'>
      <SideBar/>
      {/* <MainContainer/>  //i want to dispaly the body as sidebar + main contaier or sidebar +watch page . so i introduce the outlet  */}
      <Outlet /> {/*  i  configure what should come  in the outlet */ }
    </div>  
  )
}


export default Body