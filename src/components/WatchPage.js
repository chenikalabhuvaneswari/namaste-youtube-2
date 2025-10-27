import { useDispatch } from "react-redux"
import { closeMenu } from "../utils/AppSlice";
import React , { useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import CommentsContainer from "./Comment";
import LiveChat from "./LiveChat";

const WatchPage= () =>{
    const dispatch = useDispatch();
const [searchParams] = useSearchParams();
const param = searchParams.get("v");

    useEffect(() =>{
        dispatch(closeMenu());
    }, []) 
    return (
        <div className="p-4">
            {/* ---------- Top Section: Video + Live Chat ---------- */}
            <div className="flex flex-col lg:flex-row  w-full ">
                <div className="flex-grow">
                    <iframe width="800" height="400" 
                        src={"https://www.youtube.com/embed/" + param}
                        title="YouTube video player" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        referrerPolicy="strict-origin-when-cross-origin" 
                        allowFullScreen> 
                    </iframe> 
                </div>
                 {/* Live Chat */}
                <div className=" lg:w-[400px]">
                    <LiveChat/>
                </div>
            </div>
            <div className="mt-6">
            <CommentsContainer />
            </div>
        </div>
    )

}

export default WatchPage;

