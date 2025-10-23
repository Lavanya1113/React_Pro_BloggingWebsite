import React from "react";
import './Banner.css'
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function Banner(){
    const [currentCategory, setCurrentCategory] = useState('Welcome To Blogs');
   
    const {category} = useParams();

    useEffect(()=>{
        if(category)
        {
            setCurrentCategory(category); 
        }
    },[])
    return(
        <>
            <div className="banner-div">
                <div className="banner-overley">
                    <h2 id="Heading">{currentCategory}</h2>
                </div>
                <img src="/public/medial/page4.jpg" alt="" height={"500px"} width={"100%"} style={{objectFit:'cover'}}/>
                
            </div>
        </>
    )
}
export default Banner;