import React, {useState} from 'react'
import '../css/Login.css'
import Footer from '../components/Footer'
import img from '../images/22_Doctor_images/images/logo.png'
import img2 from '../images/22_Doctor_images/images/favicon.png'
import { useNavigate } from 'react-router-dom'

const Login = () => {

    const navigate = useNavigate();

    const[signState,setSignState] = useState("Sign In")
    const[name,setName] = useState("")
    const[email,setEmail] = useState("")
    const[password,setPassword] = useState("")

    const handleSignup = (e) => {
        e.preventDefault();

       const users = JSON.parse(localStorage.getItem("users")) || [];

       const userExists = users.find((user) => user.email === email );
       if(userExists){
        alert("User already exists! Please Login.");
        return;
       }

       const newUser = {name, email, password};
       users.push(newUser);
       localStorage.setItem("users", JSON.stringify(users));

       alert("Signup successful! Please Login");
       setSignState("Sign In");
       setName("");
       setEmail("");
       setPassword("");
        
    };

   const handleLogin = (e) => {
    e.preventDefault();

  
    const users = JSON.parse(localStorage.getItem("users")) || [];

  
    const user = users.find((u) => u.email === email && u.password === password);

    if (user) {
    
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    alert(`Welcome back, ${user.name || "User"}!`);
    navigate('/')
    } else {
    alert("Invalid email or password");
    }
    };

  return (
    
    <div id='b1'>
        <div id='img'>
        <img src={img} alt="" />
        <img src={img2} alt="" />
        </div>      
    <div id='container'>
        <h1 id='title'>{signState}</h1>
        <form onSubmit={signState === "Sign In"? handleLogin: handleSignup} id='form'>
            {signState === "Sign Up" && (<input style={{marginLeft: "472px"}} type='text' placeholder='Your Name' value={name} onChange={(e)=>{setName(e.target.value)}} required/>)}
            <div><input type="email" placeholder='example@gmail.com' value={email} onChange={(e)=>{setEmail(e.target.value)}} required/></div>
         <div><input type="password" placeholder='Enter your password' value={password} onChange={(e)=>{setPassword(e.target.value)}} required/></div>
            <div id='btn'>
            <button type='submit'>{signState}</button>
            </div>    
        </form>
           <p>
        {signState === "Sign In" ? (
          <>
            New user?{" "}
            <span id='span1'
              style={{  cursor: "pointer" }}
              onClick={() => setSignState("Sign Up")}
            >
              Sign Up
            </span>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <span id='span2'
              style={{ cursor: "pointer" }}
              onClick={() => setSignState("Sign In")}
            >
              Sign In
            </span>
          </>
        )}
      </p>
    </div>
    
 <Footer/>
    </div> 
  )
}

export default Login
