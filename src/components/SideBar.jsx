import React from 'react';
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';

const SideBar = () => {
  const isMenuopened = useSelector((store) =>store.app.toggleMenu);

  if(!isMenuopened) return null; 

  return (
    <div>

    <div className='m-2 p-2 shadow-l border-b-2 col-span-1'>
      <ul>
        <li><Link to={"/"}>🏡 Home</Link></li>
        <li>🩳 Shorts</li>
        <li>📺 subscriptions</li>
      </ul>
    </div>

    <div className='m-2 p-2 shadow-l border-b-2'>
      <ul>
        <li>📚 Library</li>
        <li>🕛 History</li>
        <li>⏰ Watch Later</li>
        <li>👍 Liked videos</li>
      </ul>
    </div>

    <div className='m-2 p-2 shadow-l border-b-2'>
      <h1 className='font-bold'>Subscriptions</h1>
        <ul>
          <li>🎵 Music</li>
          <li>🤾🏻‍♂️ Sports</li>
          <li>👾 Gaming</li>
          <li>🎥 Movies</li>
        </ul>
    </div>

    <div className='m-2 p-2 shadow-l border-b-2'>
      <h1 className='font-bold '>Explore</h1>
        <ul>
          <li>☯️ Live</li>
          <li>📰 news</li>
          <li>💹 Trending</li>
          <li>🎵 Music</li>
          <li>🤾🏻‍♂️ Sports</li>
          <li>👾 Gaming</li>
          <li>🎥 Movies</li>
        </ul>
    </div>

   </div>
  )
}

export default SideBar