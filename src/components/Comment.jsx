import React, {useState} from "react";
import { USER_LOGO } from "../utils/constants";


const commentsData = [
    {
        name:"bhuvana",
        text:"i am good girl ",
        replies:[],
    },
    {
        name:"bhuvana",
        text:"i am good girl ",
        replies:[
            {
                name:"bhuvana",
                text:"i am good girl ",
                replies:[
                    {
                        name:"bhuvana",
                        text:"i am good girl ",
                        replies:[
                            {
                                name:"bhuvana",
                                text:"i am good girl ",
                                replies:[],
                            },
                        ],
                    },
                ],
            },

        ],
    },
    {
        name:"bhuvana",
        text:"i am good girl ",
        replies:[
            {
                name:"bhuvana",
                text:"i am good girl ",
                replies:[
                    {
                        name:"bhuvana",
                        text:"i am good girl ",
                        replies:[
                            {
                                name:"bhuvana",
                                text:"i am good girl ",
                                replies:[],
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        name:"bhuvana",
        text:"i am good girl ",
        replies:[],
    },
    {
        name:"bhuvana",
        text:"i am good girl ",
        replies:[
            {
                name:"bhuvana",
                text:"i am good girl ",
                replies:[
                    {
                        name:"bhuvana",
                        text:"i am good girl ",
                        replies:[
                            {
                                name:"bhuvana",
                                text:"i am good girl ",
                                replies:[
                                    {
                                        name:"bhuvana",
                                        text:"i am good girl ",
                                        replies:[
                                            {
                                                name:"bhuvana",
                                                text:"i am good girl ",
                                                replies:[],
                                            },
                                        ],
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        name:"bhuvana",
        text:"i am good girl ",
        replies:[],
    },

]

const Comment = ({data}) =>{
    const {name , text , replies } = data;
     
    return(
        <div className="flex border border-gray-100 bg-gray-200">
            <img
                src={USER_LOGO}
                className="w-8 h-8 p-1 m-1"
                alt="user"
            />
            <div className=" p-1 m-1  border-spacing-1 ">
                <p className="">{name}</p>
                <p className="">{text}</p>
            </div>
                
        </div>
    )

}

const CommnetsList = ({comments}) =>{

   return comments.map((comment, index) => {
    return (
    <div key = {index} className="p-3">
        <Comment data = {comment} />
        {comment.replies.length> 0 && (<div className="p-6">
            <CommnetsList comments = {comment.replies } />
        </div>
        )}
    </div>
    )
   })
}

const CommentsContainer = () =>{
    return (
        <div className="p-2 m-2">
            <h1 className="text-xl font-bold ">Comments:</h1>
            <CommnetsList comments = {commentsData} />
            
        </div>
    )
}

export default CommentsContainer;
