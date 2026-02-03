import { ScrollRestoration } from "react-router-dom";
import Map from "../Components/Map";
import { Helmet } from "react-helmet-async";



const Contact = () => {
	return (
		<div>
	<Helmet>
      <title>LuxeNest||Contact</title>
      </Helmet>
			{/* banner  */}
			<div data-aos="zoom-in"  data-aos-duration="1000"  className="hero relative min-h-screen rounded-3xl" style={{ backgroundImage: 'url(https://burst.shopifycdn.com/photos/contact-us-image.jpg?width=1000&format=pjpg&exif=0&iptc=0)' }}>

			</div>

			{/* Contact form  */}
			<section data-aos="fade-up"   data-aos-duration="2000"  className="mx-auto py-10 rounded-3xl max-w-4xl my-20 bg-slate-950 text-gray-50 relative bottom-52">
				<div className="grid max-w-6xl grid-cols-1 px-6 mx-auto lg:px-8 md:grid-cols-2 md:divide-x">
					<div className="py-6 md:py-0 md:px-6">
						<h1 className="text-4xl font-bold">Get in touch</h1>
						<p className="pt-2 pb-4">Fill in the form to start a conversation</p>
						<div className="space-y-4">
							<p className="flex items-center">
								<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-2 sm:mr-6">
									<path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path>
								</svg>
								<span>Mirpur,Dhaka-1216,Banglades</span>
							</p>
							<p className="flex items-center">
								<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-2 sm:mr-6">
									<path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path>
								</svg>
								<span>123456789</span>
							</p>
							<p className="flex items-center">
								<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-2 sm:mr-6">
									<path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
									<path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
								</svg>
								<span>LuxeNest@business.com</span>
							</p>
						</div>
					</div>
					<form noValidate="" className="flex flex-col py-6 space-y-6 md:py-0 md:px-6">
						<label className="block">
							<span className="mb-1">Full name</span>
							<input type="text" placeholder="Your Name" className="block w-full rounded-md shadow-sm focus:ring focus:ring-opacity-75 p-3 focus:ring-violet-400  border border-white bg-gray-800 mt-2" />
						</label>
						<label className="block">
							<span className="mb-1">Email address</span>
							<input type="email" placeholder="Your Email" className="block w-full rounded-md shadow-sm focus:ring focus:ring-opacity-75 mt-2 focus:ring-violet-400  bg-gray-800 p-3 border border-white" />
						</label>
						<label className="block">
							<span className="mb-1">Message</span>
							<textarea rows="3" className="block w-full rounded-md focus:ring focus:ring-opacity-75 mt-2 border border-white focus:ring-violet-400 bg-gray-800"></textarea>
						</label>
						<button className="btn bg-gradient-to-r from-cyan-500 to-blue-500 font-bold text-white rounded-full border-b-4 border-blue-950 hover:scale-105">Submit</button>
					</form>
				</div>
			</section>

			{/* Map  */}
			
			<div data-aos="zoom-in"   data-aos-duration="2000"  className="relative bottom-[200px] max-w-[1000px] mx-auto">
			<h2 className="text-4xl text-center font-bold  mt-16  mb-5 py-5 from-[#D19D32] via-yellow-400 to-[#D19D32] bg-gradient-to-r bg-clip-text text-transparent">Our Office Location</h2>
				<Map></Map>

			</div>
			<ScrollRestoration></ScrollRestoration>
		</div>
	);
};

export default Contact;