import { useContext, useState } from "react";
import { AuthContext } from "../Providers/AuthProvider";

import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { getAuth, updateProfile } from "firebase/auth";
import { Helmet } from "react-helmet-async";


const UpdateProfile = () => {
	const auth = getAuth();
  const navigate = useNavigate();
  const {user} = useContext(AuthContext);
	
		const {displayName,email, photoURL} = user
	// console.log(displayName,email,photoURL);

	const [name,setName] = useState(displayName);
	const [image,setImage] = useState(photoURL);

	

  const handleUpdateProfile= (e)=>{
   e.preventDefault();
     console.log(name,image);
     
updateProfile(auth.currentUser,{
  displayName:name, photoURL: image
}).then((result) => {
  console.log(result.user)
	
}).catch(() => {

	setTimeout(() => {
		window.location.reload()
	}, 4000);
	
	
});
 setTimeout(() => {
	navigate("/user-profile")
 }, 1000);
  // setUser(auth.currentUser)
	toast.success(" Updated Profile successfully")
 
	
	
	
  }
	const handleUpdatePhotoUrl =(e)=>{
    setImage(e.target.value);
		console.log(e.target.value)
	}

	const handleUpdateName = e =>{
		setName(e.target.value);
		console.log(e.target.value)
	}
 
  return (
    <div data-aos="zoom-in"   data-aos-duration="2000"  className="hero text-white md:relative min-h-screen rounded-3xl" style={{ backgroundImage: 'url(https://i.pinimg.com/originals/0a/ca/8a/0aca8ab33f0cf309463248a60e04d1d8.jpg)' }}>
 <Helmet>
      <title>LuxeNest||Update Profile</title>
      </Helmet>
    <div className="lg:w-[600px] w-full md:relative lg:right-[300px] items-center ml-0 p-8 min-h-screen   sm:space-x-6 lg:bg-black bg-[rgb(0,0,0,0.8)] text-gray-100">
	<div className="flex-shrink-0 w-full flex  flex-col-reverse gap-5 md:flex-row items-center  h-64  sm:mb-0 md:ml-8 ">
		<img src={photoURL} alt="" className="object-cover md:w-52 md:h-52 object-center w-full h-full rounded bg-gray-500 mb-10" />
    <h1 className="text-xl md:text-3xl font-bold text-white py-10 animate__animated animate__pulse animate__delay-2s">Update Your Profile</h1>
	</div>
  <form data-aos="fade-right"   data-aos-duration="2000"   className="space-y-8 " onSubmit={handleUpdateProfile}>
		<div className="space-y-4">
			<div className="space-y-2"> 
				<label htmlFor="name" className="block text-sm text-yellow-300">Update Your Name</label>
				<input type="text" required onChange={handleUpdateName}  value={name}  name="name" id="name" placeholder="Your Full Name" className="w-full px-3 py-3 border rounded-md border-gray-700 bg-gray-200 text-gray-900 focus:border-violet-400" />
			</div>
			<div className="space-y-2">
				<label htmlFor="email" className="block text-sm text-yellow-300" >Email address</label>
				<input type="email" disabled  value={email} name="email" id="email" placeholder="Your Email" className="w-full px-3 py-3 border rounded-md border-gray-700 bg-gray-500 text-gray-900 focus:border-violet-400" />
			</div>
			
			<div className="space-y-2">
				<label htmlFor="photo" className="block text-sm text-yellow-300" >Update Photo URL</label>
				<input onChange={handleUpdatePhotoUrl} required value={image} type="text" name="photo" id="photo" placeholder="Photo Url" className="w-full px-3 py-3 border rounded-md border-gray-700 bg-gray-200 text-gray-900 focus:border-violet-400" />
			</div>
			
		</div>
		<button className="btn bg-gradient-to-r from-cyan-500 to-blue-500 font-bold text-white rounded-full border-b-4 border-blue-950 hover:scale-105 w-32">Save Changed</button>
	</form>
</div>
</div>
  )};


export default UpdateProfile;