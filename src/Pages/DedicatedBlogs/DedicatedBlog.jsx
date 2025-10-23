import React from "react";
import './DedicatedBlog.css';
import { useState, useEffect } from "react";
import Banner from "../../Components/Banner";
import blogs from "../../DummyData/Data";
import { useParams } from "react-router-dom";

function DedicatedBlog(){
    const [blogId, setBlogId] = useState(1);
    const blogToDisplay = blogs.filter(blog => blog.id==blogId)[0];

    const {id} = useParams();
    useEffect(()=>{
        if(id)
        {
            setBlogId(id)
        }
    },[])
    return(
        <>
            <Banner />
            
            <h2>{blogToDisplay.title}</h2>
            <h6> {blogToDisplay.category}</h6>
            <p>{blogToDisplay.content}</p>
        </>
    )
}

export default DedicatedBlog;