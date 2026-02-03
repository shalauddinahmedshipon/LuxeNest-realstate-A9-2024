import { useLoaderData } from "react-router-dom";
import Banner from "../Components/Banner";
import Estate from "../Components/Estate";
import { Helmet } from "react-helmet-async";



const Home = () => {
  const estates = useLoaderData();
  console.log(estates);
  return (
    <div>
      <Helmet>
      <title>LuxeNest</title>
      </Helmet>
    <div className="z-0 relative"  data-aos="zoom-in"  data-aos-duration="1000">
     <Banner></Banner>
    </div>

    

     {/* Estate Section  */}
     <section>
       <h2  className="text-4xl text-center font-bold mt-[300px] lg:mt-16  mb-10 from-[#D19D32] via-yellow-400 to-[#D19D32] bg-gradient-to-r bg-clip-text text-transparent  animate__pulse"data-aos="zoom-in"   data-aos-duration="1000">Our Exclusive Property</h2>
      <div data-aos="fade-up"  data-aos-duration="1500" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-5">
      {
        estates.map(estate=><Estate estate={estate} key={estate.id}></Estate>)
      }
      </div>
     </section>

  
    </div>
    
  );
};

export default Home;