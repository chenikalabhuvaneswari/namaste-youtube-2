

const VideoCard = (props)=>{
    const {info} = props
    

     if (!info) {
    return <div>Loading...</div>;  // optional placeholder
  }
    
    const {snippet, statistics} = info;

    const {channelTitle ,thumbnails ,title, publishedAt } = snippet;

    return (
        <div className="w-60 m-3 rounded-lg shadow-md bg-white hover:shadow-xl cursor-pointer transition-all duration-300">
            <img className="rounded-t-lg object-cover h-44 " src={thumbnails.medium.url} alt="thumbnail" />
            <div className="p-3">
                <h2 className="font-semibold text-sm mb-1  line-clamp-2   ">{title}</h2>
                <p className="text-gray-600 text-xs">{channelTitle}</p>
                <div className="flex items-center justify-between text-gray-500 text-xs mt-">
                     <span>{statistics?.viewCount } views</span>  
                     <span>{new Date(publishedAt).toDateString()}</span>
                </div>
            </div>

        </div>
    )
}

export default VideoCard;