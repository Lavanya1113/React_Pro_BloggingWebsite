import React from "react";
import './Home.css'
import Banner from "../../Components/Banner";
import TrendingBlog from "../TrendingBlogs/TrendingBlog";
import blogs from "../../DummyData/Data";
import { Link } from "react-router-dom";

function Home(){
    return(
        <>
            <Banner />
            <h1>Home</h1>
            <div className="my-2"> 
                <h1>Read Blogs</h1>
                
                <div className="d-flex column-gap-4 flex-wrap">
                    <Link to='/Blogs/Programming'>
                        <div className="card" style={{width: '15rem'}}>
                            <img src="/public/medial/programming.jpg" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Programming</h5>
                            </div>
                        </div>
                    </Link>
                    
                    <Link to={'/Blogs/Travelling'} >
                        <div className="card" style={{width: '15rem'}}>
                            <img src="/public/medial/travelling.jpg" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Travelling</h5>
                            </div>
                        </div>
                    </Link>
                    <Link to={'/Blogs/Yoga'}>
                        <div className="card" style={{width: '15rem'}}>
                            <img src="/public/medial/yoga.jpg" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Yoga Workouts</h5>
                            </div>
                        </div>
                    </Link>
                </div>
                
            </div>
            
            <br/>
            <br/>
            <div className="trending-blogs ">
                <h2>Trending Blogs</h2>
                <div className="all-trending-blogs d-flex column-gap-4 flex-wrap row-gap-4">
                    {
                        blogs.map(blog=>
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

export default Home;