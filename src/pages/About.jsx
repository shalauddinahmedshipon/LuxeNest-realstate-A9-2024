import { Helmet } from "react-helmet-async";

const About = () => {
  return (
    <div>
       <Helmet>
      <title>LuxeNest||About</title>
      </Helmet>
      {/* Banner  */}
      <div data-aos="zoom-in"   data-aos-duration="1000" className="hero relative min-h-screen rounded-3xl" style={{ backgroundImage: 'url(https://static.vecteezy.com/system/resources/previews/023/122/853/non_2x/modern-office-building-exterior-3d-render-business-architecture-concept-ai-generated-free-photo.jpg)' }}>

        <div className="hero-content text-center text-neutral-content">
          <div   className="w-24 animate__animated animate__fadeInDown animate__delay-0.8s">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0Gpc3kd336i41YH49Pl3dI0s5X8wqznfNnG2hs-PdVQ&s" alt="" />


          </div>
        </div>
      </div>
      {/* our story  */}
      <div data-aos="fade-up"   data-aos-duration="2000" className="max-w-3xl hover:scale-95 hover:border-yellow-400 relative my-10 bottom-36 p-6 border-2 border-white rounded-3xl mx-auto bg-slate-950">
        <h1 className="text-4xl text-center font-bold hover:text-yellow-400 from-[#D19D32] via-yellow-600 to-yellow-700  bg-clip-text text-transparent bg-gradient-to-r mb-5 relative">Our Story</h1>
        <p className="text-white">
          The LuxNest Real Estate Group emerged from a vision to redefine opulence and elegance in the realm of property. Founded on a passion for exquisite architecture, unparalleled amenities, and unparalleled service, this group has etched its name as a beacon of sophistication in the world of real estate.

          At its core, the Luxury Real Estate Group is not merely about transactions; it is about crafting narratives of luxury living. Each property they represent tells a unique story, blending architectural mastery with the desires and dreams of their discerning clientele. Whether it is a sprawling estate nestled in the countryside or a sleek urban penthouse with panoramic skyline views, every listing is meticulously curated to embody the epitome of luxury lifestyle.

          But beyond the properties themselves, the Luxury Real Estate Group prides itself on its commitment to personalized service. From the initial consultation to the final closing, their team of experts caters to every aspect of their clients needs with discretion, professionalism, and an unwavering dedication to excellence. Whether it is arranging private viewings, coordinating bespoke interior design, or facilitating seamless transactions, they ensure that every client receives the white-glove treatment they deserve.

          Moreover, the Luxury Real Estate Group transcends geographical boundaries, with a global network that spans across prestigious locales worldwide. Their international reach enables them to connect buyers with the most coveted properties around the globe, offering unparalleled access to exclusive real estate opportunities.

          In essence, the Luxury Real Estate Group is more than just a brokerage; it is a curator of dreams, a purveyor of luxury lifestyles, and a custodian of impeccable service. With a blend of expertise, integrity, and an unwavering commitment to exceeding expectations, they continue to set the standard for luxury real estate, one extraordinary property at a time.
        </p>
      </div>

      {/* chairman and md  */}
      <div  data-aos="fade-up"   data-aos-duration="2000" className=" bg-slate-950 py-10 hover:border-yellow-400 border-white border-2 text-white relative bottom-20  rounded-3xl px-8">
      <h1 className="text-4xl text-center font-bold hover:text-yellow-400 from-[#D19D32] via-yellow-600 to-yellow-700  bg-clip-text text-transparent bg-gradient-to-r mb-8 relative"> BOARD OF DIRECTORS</h1>
     

        {/* chairman  */}
        <div  data-aos="fade-left"   data-aos-duration="2500" className="hero ">
  <div className="hero-content flex-col lg:flex-row gap-10">
    <img src="https://media-cldnry.s-nbcnews.com/image/upload/t_fit-1500w,f_auto,q_auto:best/rockcms/2022-11/221109-vladimir-putin-se-1143p-4c7bd0.jpg" className="rounded-3xl h-[400px] w-[300px] md:w-[450px]    " />
    <div>
      <h1 className="text-4xl font-bold  from-cyan-600 via-blue-600 to-blue-800 bg-gradient-to-r bg-clip-text text-transparent">Mr. Vladimir Putin</h1>
      <h2 className="text-2xl font-semibold mt-4  from-[#D19D32] via-yellow-400 to-[#D19D32] bg-gradient-to-r bg-clip-text text-transparent ">Chairman</h2>
      <p className="py-6"> Road to success is the combination of dedication, devotion and unremitting hardwork to what one wants to see happen. The endeavor towards this brought NREL to country’s leading and one of the most successful real estate companies </p>
      
    </div>
  </div>
</div>

         {/* md  */}
         <div data-aos="fade-right"   data-aos-duration="2500"  className="hero mt-10">
  <div className="hero-content flex-col lg:flex-row-reverse gap-10">
    <img src="https://www.tbsnews.net/sites/default/files/styles/infograph/public/images/2021/07/08/img_2842_0.jpg" className="w-[300px] md:w-[450px] rounded-3xl h-[400px]   " />
    <div>
      <h1 className="text-4xl font-bold  from-cyan-600 via-blue-600 to-blue-800 bg-gradient-to-r bg-clip-text text-transparent">Jhankar Mahbub</h1>
      <h2 className="text-2xl font-semibold mt-4 from-[#D19D32] via-yellow-400 to-[#D19D32] bg-gradient-to-r bg-clip-text text-transparent ">Vice-Chairman</h2>
      <p className="py-6"> Road to success is the combination of dedication, devotion and unremitting hardwork to what one wants to see happen. The endeavor towards this brought NREL to country’s leading and one of the most successful real estate companies </p>
      
    </div>
  </div>
</div>


      </div>
    </div>
  );
};

export default About;