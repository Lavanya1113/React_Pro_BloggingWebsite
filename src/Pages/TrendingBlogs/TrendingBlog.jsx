import React from "react";
import { Link } from "react-router-dom";

function TrendingBlog({blog}){
    let image = '';
    switch(blog.category){
        case "Programming":
            image = 'card1.jpg'
            break;
        case "Health":
            image = 'health.jpg'
            break;
        case "Cooking":
            image = 'cooking.jpg'
            break;
        case "Yoga":
            image = 'yoga.jpg'
            break;
        case "Travelling":
            image = 'travelling.jpg'
            break;

    }

    return(
        <>
            <Link to={`/Blog/${blog.id}`}>
                <div className="card" style={{width: '15rem'}}>
                    <img src={ `/public/medial/${image}`} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">{blog.title}</h5>
                        <p className="card-tex text-muted">{blog.category}</p>
                        <p className="card-text">{blog.previewDescription}</p>
                    </div>
                </div> 
            </Link>
        </>
    )
}

export default TrendingBlog;