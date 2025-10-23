import React, { useState, useEffect } from "react";
import './CategoryBlog.css'
import Banner from "../../Components/Banner";
import TrendingBlog from "../TrendingBlogs/TrendingBlog";
import blogs from "../../DummyData/Data";
import { useParams } from "react-router-dom";

function CategoryBlog(){
    const [currentCategory, setCurrentCategory] = useState('Programming');
    const {category} = useParams();
    useEffect(()=>{
        if(category)
        {
            setCurrentCategory(category); 
        }
    },[])
    return(
        <>
            <Banner />
            <h1>Category Blogs</h1>
            
            <div className="trending-blogs ">
                <h2> {currentCategory} </h2>
                <div className="all-trending-blogs d-flex column-gap-4 flex-wrap row-gap-4">
                    {
                        blogs.map(blog=> blog.category == currentCategory &&
                            <TrendingBlog  blog={blog}/> 
                        )
                    }
                  
                </div>
            </div>



            <br/>
            <br/>
        </>
    )
}

export default CategoryBlog;