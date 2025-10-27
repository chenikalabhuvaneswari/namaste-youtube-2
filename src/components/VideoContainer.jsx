import { useEffect , useState } from 'react'

import VideoCard from './VideoCard'
import { YOUTUBE_VIDEOS_API } from '../utils/constants';
import { Link } from 'react-router-dom';
import PremiumBadgeCard from './PremiumBadgeCard';

const VideoContainer = () => {
  const [videos, setvideos]= useState([])
  useEffect(()=>{
    getVideos();

  },[]);

  const getVideos = async ()=>{
    const response =await  fetch(YOUTUBE_VIDEOS_API);
    const data = await response.json()
    
    setvideos(data.items)
  }

  return (

    <div className='flex flex-wrap  w-6/12 '>
      {videos.map((video) =>{
        // Example condition: add badge if views > 1M
        const isPremium = video.statistics?.viewCount >1000000;
        return isPremium? (
          <Link key= {video.id} to={`/watch?v=${video.id}`}><PremiumBadgeCard info= {video} /></Link>
        ):(
          <Link key= {video.id} to={`/watch?v=${video.id}`}><VideoCard key= {video.id} info= {video} /></Link>
        )
        

      })}
      
    </div>
  )
}


export default VideoContainer;