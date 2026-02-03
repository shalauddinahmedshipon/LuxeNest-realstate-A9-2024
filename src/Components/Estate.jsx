import { Link } from "react-router-dom";

const Estate = ({estate}) => {
  const {id,image,estate_title,segment_name,price,status,area,location} = estate;
  return (
    <div className="card card-compact bg-slate-950 shadow-3xl border-2 border-white hover:border-yellow-400  hover:scale-105 hover:duration-500 duration-500">
    <figure><img src={image} alt="Shoes" className="h-[300px]" /></figure>
    <div className="card-body flex-1">
      <h2 className="card-title text-2xl font-bold from-cyan-600 via-blue-600 to-blue-800 bg-gradient-to-r bg-clip-text text-transparent">{estate_title}</h2>
      <h3 className="text-xl font-bold  from-[#D19D32] via-yellow-400 to-[#D19D32] bg-gradient-to-r bg-clip-text text-transparent ">{segment_name}</h3>
      <div className="text-white flex justify-around font-semibold w-full">
        <p>For {status}</p>
        <p>{price}</p>
      </div>
      <div className="text-white flex justify-around font-semibold w-full">
        <p>{area}</p>
        <p>{location}</p>
      </div>
      <div className="card-actions justify-end pt-5 ">
     <Link to={`/view-property/${id}`}>
     <button className="btn bg-gradient-to-r from-yellow-500 to-yellow-300 rounded-3xl text-white font-bold px-6 border-b-4 border-yellow-700 hover:border-black hover:scale-105" >View Property</button>
     </Link>
      </div>
    </div>
  </div>
  );
};

export default Estate;