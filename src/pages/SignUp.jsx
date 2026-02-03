import { useContext, useState } from "react";
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import { AuthContext } from "../Providers/AuthProvider";
import { toast } from "react-toastify";
import { Link,  useNavigate } from "react-router-dom";
import { updateProfile } from "firebase/auth";
import { Helmet } from "react-helmet-async";

const SignUp = () => {
	const navigate = useNavigate();
	const {createUser,signInWithGoogle,signInWithGithub,setUser,user	} = useContext(AuthContext);
	const [showPassword,setShowPassword] = useState(false);
	const handleSignUp = e =>{
		e.preventDefault();

		const name = e.target.name.value;
		const email = e.target.email.value;
		const photo = e.target.photo.value;
		const password = e.target.password.value;
		console.log(name,email,photo,password)
       
        //  handle error 
    if(!/^(?=.*[a-z])(?=.*[A-Z]).*$/.test(password)){
      toast.error('Your password should have at least one upperCase and lowerCase character')
      return ;
    }
   
    else if(password.length<6){
    toast.error('password must be at least 6 character')
    }



		createUser(email,password)
    .then(result=>{
      console.log(result.user);
			updateProfile(result.user, {
				displayName: name, photoURL: photo
			}).then(() => {
				
			}).catch(() => {
				
			});
			setUser(result.user)
			navigate("/")
			toast.success("Sign Up successfully")
    })
    .catch(error=>{
      console.error(error);
			toast.error(error.message)
    })
	}

	const handleGoogleSignIn =()=>{
		signInWithGoogle()
		.then(result=>{
      console.log(result.user);
			navigate("/")
			toast.success("Sign Up successfully")
    })
    .catch(error=>{
      console.error(error.message);
			toast.error(error.message);
    })
	} 
	const handleGithubSignIn =()=>{
		signInWithGithub()
		.then(result=>{
			const user= result.user;
			console.log(user);
			navigate("/")
			toast.success("Sign Up successfully")
		})
		.catch(error=>{
			console.log(error.message);
			toast.error(error.message);
		})
	} 
  return (
    <div className="hero text-white relative md:min-h-[880px] rounded-3xl" style={{ backgroundImage: 'url(https://travelution.media/wp-content/uploads/2022/02/270196221_662304045204258_1304039125053685552_n.jpg)' }}>
     
		<Helmet>
      <title>LuxeNest||Sign Up</title>
      </Helmet>
      {/* form  */}
      <div data-aos="zoom-in" data-aos-duration="3000" className="w-full md:h-[780px] max-w-md p-4 bg-[rgb(0,0,0,0.6)]  rounded-3xl shadow sm:p-8 text-gray-100">
	<h2 className="mb-3 text-3xl font-semibold text-center">Create your account</h2>
  <form data-aos="fade-up" data-aos-duration="3000"  onSubmit={handleSignUp} className="space-y-8 ">
		<div className="space-y-4">
			<div className="space-y-2">
				<label htmlFor="name" className="block text-sm text-yellow-300">Name</label>
				<input type="text" required name="name" id="name" placeholder="Your Full Name" className="w-full px-3 py-3 border rounded-md border-gray-700 bg-gray-200 text-gray-900 focus:border-violet-400" />
			</div>
			<div className="space-y-2">
				<label htmlFor="email" className="block text-sm text-yellow-300" >Email address</label>
				<input type="email" name="email" id="email" placeholder="Your Email" className="w-full px-3 py-3 border rounded-md border-gray-700 bg-gray-200 text-gray-900 focus:border-violet-400" />
			</div>
			
			<div className="space-y-2">
				<label htmlFor="photo" className="block text-sm text-yellow-300" >Photo</label>
				<input type="text" name="photo" id="photo" placeholder="Photo Url" className="w-full px-3 py-3 border rounded-md border-gray-700 bg-gray-200 text-gray-900 focus:border-violet-400" />
			</div>
			<div className="space-y-2">
				<div className="flex justify-between">
					<label htmlFor="password" className="text-sm text-yellow-300">Password</label>
					<a rel="noopener noreferrer" href="#" className="text-xs hover:underline text-gray-400">Forgot password?</a>
				</div>
				<div className="flex items-center w-full relative">
				<input type={showPassword? "text":"password"} required  name="password" id="password" placeholder="Enter Your Password" className="w-full px-3 py-3 border rounded-md border-gray-700 bg-gray-200 text-gray-900 focus:border-violet-400" />
				<span className="right-3 text-yellow-500 absolute  text-2xl" onClick={()=>setShowPassword(!showPassword)}>
        {showPassword?<IoMdEyeOff />
         : <IoMdEye />
        
        }
        </span>
				</div>
			</div>
		</div>
		<button className="btn bg-gradient-to-r from-cyan-500 to-blue-500 font-bold text-white rounded-full border-b-4 border-blue-950 hover:scale-105 w-full">Sign Up</button>
	</form>
	<p className="text-sm text-center ">Already have an account?
	<Link to={"/sign-in"}><p className="focus:underline hover:underline text-yellow-400">Sign in here</p></Link>
	</p>

  <div className="flex items-center w-full my-4">
		<hr  className="w-full text-gray-400" />
		<p className="px-3 text-gray-50">OR</p>
		<hr  className="w-full text-gray-400" />
	</div>


	<div className="my-6 space-y-4">
		<button onClick={handleGoogleSignIn} aria-label="Login with Google" type="button" className="flex hover:scale-95 hover:bg-yellow-600 bg-[rgb(0,0,0,1)] items-center justify-center w-full p-4 space-x-4 border rounded-md focus:ring-2 focus:ring-offset-1 border-gray-400 focus:ring-violet-400">
			

      <svg viewBox="0 0 48 48" className="w-5 h-5 fill-current">
  
  <clipPath id="g">
    <path d="M44.5 20H24v8.5h11.8C34.7 33.9 30.1 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 4.1 29.6 2 24 2 11.8 2 2 11.8 2 24s9.8 22 22 22c11 0 21-8 21-22 0-1.3-.2-2.7-.5-4z"/>
  </clipPath>
  <g className="colors" clipPath="url(#g)">
    <path fill="#FBBC05" d="M0 37V11l17 13z"/>
    <path fill="#EA4335" d="M0 11l17 13 7-6.1L48 14V0H0z"/>
    <path fill="#34A853" d="M0 37l30-23 7.9 1L48 0v48H0z"/>
    <path fill="#4285F4" d="M48 48L17 24l-4-3 35-10z"/>
  </g>
</svg>

      
    
  
			<p>Continue with Google</p>
		</button>
		<button onClick={handleGithubSignIn} aria-label="Login with GitHub" role="button" className="flex bg-black items-center justify-center w-full p-4 space-x-4 border rounded-md focus:ring-2 focus:ring-offset-1 border-gray-400 focus:ring-violet-400 hover:bg-yellow-600 hover:scale-95">
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-5 h-5 fill-current">
				<path d="M16 0.396c-8.839 0-16 7.167-16 16 0 7.073 4.584 13.068 10.937 15.183 0.803 0.151 1.093-0.344 1.093-0.772 0-0.38-0.009-1.385-0.015-2.719-4.453 0.964-5.391-2.151-5.391-2.151-0.729-1.844-1.781-2.339-1.781-2.339-1.448-0.989 0.115-0.968 0.115-0.968 1.604 0.109 2.448 1.645 2.448 1.645 1.427 2.448 3.744 1.74 4.661 1.328 0.14-1.031 0.557-1.74 1.011-2.135-3.552-0.401-7.287-1.776-7.287-7.907 0-1.751 0.62-3.177 1.645-4.297-0.177-0.401-0.719-2.031 0.141-4.235 0 0 1.339-0.427 4.4 1.641 1.281-0.355 2.641-0.532 4-0.541 1.36 0.009 2.719 0.187 4 0.541 3.043-2.068 4.381-1.641 4.381-1.641 0.859 2.204 0.317 3.833 0.161 4.235 1.015 1.12 1.635 2.547 1.635 4.297 0 6.145-3.74 7.5-7.296 7.891 0.556 0.479 1.077 1.464 1.077 2.959 0 2.14-0.020 3.864-0.020 4.385 0 0.416 0.28 0.916 1.104 0.755 6.4-2.093 10.979-8.093 10.979-15.156 0-8.833-7.161-16-16-16z"></path>
			</svg>
			<p>Continue with GitHub</p>
		</button>
		
	</div>

	
</div>

    </div>
  );
};

export default SignUp;