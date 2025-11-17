import React from "react";
import { Link } from "react-router-dom";

function Navbar(){
    return (
       <div>
         <nav class="navbar navbar-expand-lg bg-subtle-primary m-0 p-0">
           <div class="container-fluid">
             <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
             </button>
            <div class="collapse navbar-collapse" id="navbarNav">
              <img src="https://edupolyoldsite.vercel.app/common/assets/edupoly-logo-light.png" style={{width:"200px"}}/>
                <ul class="navbar-nav " style={{marginLeft:"900px"}}>
                  {/* <li class="nav-item">
                    <Link class="nav-link" to="/home" style={{fontSize:"20px",color:"black"}}><b>Home</b></Link>
                  </li> */}
                  <li class="nav-item">
                    <Link class="nav-link" to="/login" style={{fontSize:"20px",color:"black", marginLeft:"15px"}}><b>Login</b></Link>
                 </li>
               </ul>
           </div>
           </div>
         </nav> 
         <div style={{display:"flex",alignItems:"center"}}>
          <div style={{fontSize:"1.5em",display:"flex",flexDirection:"column",width:"50%",alignItems:"center",marginTop:"5%"}}>
              <h1><b>Code Your Career</b></h1>
              <h2><b>Prepare Practice Perform</b></h2>
          </div>
          <div>
              <img style={{width:"750px", marginLeft:"10px",marginBottom:"10px",marginTop:"10px"}} src="https://edupoly.in/assets/best-fullstack-training-hyderabad.png"/>
          </div>
          </div>

          <div style={{textAlign:"center",bottom:0,position:"fixed",marginLeft:"80px"}}>
            <h2><b>Get Job Ready by Industry Experts with Industry Standards from scratch</b></h2>
          </div>
         </div>
    )
  }

export default Navbar;