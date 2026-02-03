import { Link, NavLink } from "react-router-dom";

import 'react-awesome-button/dist/styles.css';
import { useContext } from "react";
import { AuthContext } from "../Providers/AuthProvider";

const Navbar = () => {
  const {user,signOutUser,setUser} = useContext(AuthContext);
  const handleSignOut =()=>{
    signOutUser()
    .then(result=>{
      setUser(result.user)
    })
  }
const links = <>

{
  user? <>
  <NavLink to={"/"}  style={({ isActive }) => {
 return {color:isActive? "Gold":'#D19D32' }; }}>Home</NavLink>
 <NavLink to={"/about"}  style={({ isActive }) => {
 return {color:isActive? "Gold":'#D19D32' }; }}>About</NavLink>
 <NavLink to={"/blogs"}  style={({ isActive }) => {
 return {color:isActive? "Gold":'#D19D32' }; }}>Blogs</NavLink>
 <NavLink to={"/update-profile"}  style={({ isActive }) => {
 return {color:isActive? "Gold":'#D19D32' }; }}>Update Profile</NavLink>
 <NavLink to={"/contact"}  style={({ isActive }) => {
 return {color:isActive? "Gold":'#D19D32' }; }}>Contact</NavLink>
  
  </> : <>
  <NavLink to={"/"}  style={({ isActive }) => {
 return {color:isActive? "Gold":'#D19D32' }; }}>Home</NavLink>
  <NavLink to={"/about"}  style={({ isActive }) => {
 return {color:isActive? "Gold":'#D19D32' }; }}>About</NavLink>
 <NavLink to={"/blogs"}  style={({ isActive }) => {
 return {color:isActive? "Gold":'#D19D32' }; }}>Blogs</NavLink>
  </>
}
 
 
</>

  return (
    <div data-aos="fade-down"   data-aos-duration="1500" className="navbar pt-4 bg-black text-white flex flex-col justify-center items-center md:flex-row md:items-center relative z-50 ">
    <div className="navbar-start">
      <div className="dropdown">
        <div tabIndex={0} role="button" className="btn btn-ghost  z-50 lg:hidden">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
        </div>
        <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-black text-white rounded-box w-52">
         {links} 
        </ul>
      </div>
      <Link className="flex items-center hover:scale-105" to={"/"}>
        <img className="w-10 md:w-20 bg-black" src="https://thumbs.dreamstime.com/b/golden-luxury-real-estate-vector-icon-illustration-black-background-gold-shine-effect-259746167.jpg" alt="" />
        <h2 className="font-bold text-xl md:text-4xl relative right-3 md:right-6 p-4 text-center from-[#D19D32] via-yellow-400 to-[#D19D32] bg-gradient-to-r bg-clip-text text-transparent ">LuxeNest</h2>
      </Link>
     
    </div>
    <div className="navbar-center hidden lg:flex">
      <ul className="menu menu-horizontal px-1 font-semibold md:text-lg gap-5">
     {links}
      </ul>
    </div>
    <div className="md:navbar-end gap-3 ">

      {user ? 
              <div className="dropdown dropdown-end" >
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar lg:tooltip" data-tip={user.displayName}>
        <div className="w-10 rounded-full " >          
           <img  src={user?.photoURL} /> 
        </div>
      </div>
      <ul tabIndex={0} className="mt-3  bg-slate-800 z-[70] p-2 shadow menu menu-sm dropdown-content  rounded-box w-52">
        <li>
         <Link  to={"/user-profile"} className="justify-between bg-slate-800 text-white hover:text-yellow-500 btn w-full">Profile</Link>
        
        </li>
       
        <li> <Link onClick={handleSignOut} to={"/"} className="justify-between btn w-full  bg-slate-800 text-white hover:text-yellow-500 btn">Sign Out</Link></li>
      </ul>
    </div>   :
 
 <div>
   <Link to={"/sign-in"} ><button className="btn hover:border-b-2 mr-3 hover:border-yellow-400  border-yellow-500 border-b-4 btn-outline text-yellow-400   hover:text-yellow-200 hover:bg-black hover:scale-105">Sign In</button></Link>
  <Link to={"/sign-up"} ><button className="btn btn-outline text-yellow-400 hover:text-yellow-200 hover:bg-black  hover:scale-105 hover:border-b-2 hover:border-yellow-400 border-b-4">Sign Up</button></Link>
 </div>



      }

       

            
    
    </div>
  </div>
  );
};

export default Navbar;