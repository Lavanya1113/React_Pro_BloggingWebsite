import React from "react";
import './Registration.css'


function Registration(){
    return(
        <>
            <div className="Registration-page">
                <form className="Registration-form">
                    <h2>Register Here</h2>
                    <div className="form-floating mb-3">
                        <input type="text" className="form-control" id="floatingInput" placeholder="Enter Your Name" />
                        <label for="floatingInput">Name</label>
                    </div>
                    <div className="form-floating mb-3">
                        <input type="phone" className="form-control" id="floatingInput" placeholder="Enter Phone number" />
                        <label for="floatingInput">Phone</label>
                    </div>
                    <div className="form-floating mb-3">
                        <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com" />
                        <label for="floatingInput">Email address</label>
                    </div>
                    <div className="form-floating">
                        <input type="password" className="form-control" id="floatingPassword" placeholder="Password" />
                        <label for="floatingPassword">Password</label>
                    </div>
                    <button className="btn btn-primary w-50 ">Registration</button>
                </form> 
            </div>     
        </>
    )
}

export default Registration;