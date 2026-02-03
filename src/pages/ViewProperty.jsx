import { Helmet } from "react-helmet-async";
import { Link, useLoaderData, useParams } from "react-router-dom";
import { ScrollRestoration } from "react-router-dom";

const ViewProperty = () => {
  const {id } = useParams();
  
  const properties = useLoaderData();
  const property = properties.find(property=> property.id == id);

  const {description,image,estate_title,segment_name,price,status,area,location,facilities} = property;
  
  return (
    <div className="relative z-0">
       <Helmet>
      <title>LuxeNest||Property Details</title>
      </Helmet>
     {/* Banner  */}
     <div  data-aos="zoom-in"    data-aos-duration="1000" >
  <img src={image} alt="" className="w-full  h-[500px] rounded-3xl" />
   
</div>

    {/* {Details } */}

<div className="w-full space-y-3 mt-10 p-5">
      <h2  data-aos="fade-left"    data-aos-duration="1000"   data-aos-delay="50" className="card-title text-4xl font-bold from-cyan-600 via-blue-600 to-blue-800 bg-gradient-to-r bg-clip-text text-transparent">{estate_title}</h2>
      <h3  data-aos="fade-left"    data-aos-duration="1000"   data-aos-delay="100" className="text-2xl font-bold  from-[#D19D32] via-yellow-400 to-[#D19D32] bg-gradient-to-r bg-clip-text text-transparent ">{segment_name}</h3>
      <p  data-aos="fade-left"    data-aos-duration="1500"   data-aos-delay="150" className="text-white my-5">{description}</p>
      <div  data-aos="fade-left"    data-aos-duration="1000"   data-aos-delay="200"  className="text-white flex justify-between font-semibold w-full my-6">
        <p>For {status}</p>
        <p>Price : {price}</p>
        <p>Area : {area}</p>
        <p>Location : {location}</p>
      </div>
      <div  data-aos="fade-left"    data-aos-duration="1000"   data-aos-delay="250" className="flex text-white gap-3">
        <h4 className="font-bold">Facilities:</h4>
        <div className="flex flex-col justify-around font-semibold w-full">
      {facilities.map((item,idx)=><p  key={idx}>#{item}</p>)}
      </div>
      </div>
     
      <div  data-aos="fade-left"    data-aos-duration="1000"   data-aos-delay="350" className="card-actions justify-start pt-5 ">
    <Link to={"/contact"}><button className="btn bg-gradient-to-r from-yellow-500 to-yellow-300 rounded-3xl text-white font-bold px-6 border-b-4 border-yellow-700 hover:border-black hover:scale-105" >{status} Now</button></Link>
      </div>
    </div>
   <ScrollRestoration></ScrollRestoration>
    </div>
  );
};

export default ViewProperty;