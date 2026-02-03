import { useLoaderData } from "react-router-dom";
import Blog from "../Components/Blog";
import { Helmet } from "react-helmet-async";


const Blogs = () => {
  const blogs = useLoaderData();
  console.log(blogs)
  return (
    <div>
       <Helmet>
      <title>LuxeNest||Blog</title>
      </Helmet>
             {/* banner  */}
             <div data-aos="zoom-in"   data-aos-duration="1000" className="hero relative min-h-screen rounded-3xl" style={{ backgroundImage: 'url(https://www.peninsula.com/-/media/images/the-peninsula-hotels/destination/phk_exterior_1280.jpg)' }}>

<div className="hero-content text-center text-neutral-content">
  <div  className="animate__swing animate__animated  animate__delay-1s">
   <img src="https://w1.pngwing.com/pngs/964/495/png-transparent-social-media-icons-blog-blogger-symbol-wordpress-blue-text-technology-thumbnail.png" className="rounded-full w-32 h-32" alt="" />
  </div>
</div>
</div>


           {/* blogs container  */}
    <section>
    <h2 data-aos="zoom-in"   data-aos-duration="700" className="text-4xl text-center font-bold  mt-16  mb-5 py-5 from-[#D19D32] via-yellow-400 to-[#D19D32] bg-gradient-to-r bg-clip-text text-transparent">Blogs</h2>
      <div data-aos="fade-up"   data-aos-duration="1500" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-5">
      {
        blogs.map(blog=><Blog blog={blog} key={blog.id}></Blog>)
      }
      </div>
    </section>
    </div>
  );
};

export default Blogs;