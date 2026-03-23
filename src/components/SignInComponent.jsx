import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import NavbarComponent from "./NavbarComponent"


const SignInComponent=()=>{
    let [email, updateEmail]=useState("");
    let [password, updatePassword]=useState("");


    let [loading, setLoading]=useState("");
    let [error, setError]=useState("");
    let [success, setSuccess]=useState("");

    // hook usenavigate for automatic changing the route/url
    let navigator=useNavigate()
    


    const handleSubmit=async(e)=>{
        e.preventDefault();

        setError("")
        setSuccess("")
        setLoading("Please wait....")

        try {
            // create formdata
            const user_data = new FormData();
            // add email and password to form data
            user_data.append("email", email)
            user_data.append("password", password)

            // use axios
            const response=await axios.post("https://rianray.alwaysdata.net/api/signin", user_data)
            console.log(response)
            if(response.data.user){
                setLoading("")
                setSuccess(response.data.manage)
                localStorage.setItem("user",JSON.stringify(response.data.user));
                navigator("/")
            }else{
                setLoading("")
                setError(response.data.message)
            }
        } catch (error) {
            setLoading("")
            setError(error.message)
        }
    };
    return(
        <div className="row justify-content-center mt-4">
            <NavbarComponent/>
            <div className="col-md-6 card shadow p-4">
                <form onSubmit={handleSubmit}>
                    <h2>Sign In</h2>
                    <h5 className="text-warning">{loading}</h5>
                    <h5 className="text-danger">{error}</h5>
                    <h5 className="text-success">{success}</h5>
                     <input type="email"
                     placeholder="Enter Email" 
                     className="form-control my-3"
                     required
                     onChange={(e)=>{updateEmail(e.target.value);

                     }}
                     value={email}
                     />


                     <input type="password" 
                     className="form-control my-3" 
                     placeholder="Enter Password"
                     required
                     onChange={(e)=>{updatePassword(e.target.value);

                     }}
                     value={password}
                     />


                    <button className="btn btn-primary my-3">Sign In</button>
                    <br/>
                    <Link to="/signup">dont have an account? Sign Up</Link>
                </form>
            </div>
        </div>
    );

}
export default SignInComponent;