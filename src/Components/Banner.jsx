import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';


// import React, { useRef, useState } from 'react';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
// import './styles.css';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

const Banner = () => {
  return (
    <div className=''>

       <div >
<div className="hero min-h-screen absolute z-30  " >
<div className=" rounded-[20px]"></div>
  <div className="hero-content text-center text-neutral-content">
    <div className="max-w-3xl text-yellow-400">
      <h1    className="mb-5 text-2xl text-white md:text-5xl font-extrabold font-serif animate__animated animate__bounce animate__delay-1s">Delivering iconic Luxury properties across Asia</h1>
      <p data-aos="fade-up"   data-aos-duration="1500" className="mb-5 text-white font-semibold">From architecture to construction, engineering and interior finishes - meeting the highest standards of quality have been at the core of LuxeNest. Every project that has been delivered has reflected this, with the craftsmanship that must be seen to be believed.</p>
      <div  className="flex flex-col md:flex-row gap-10 justify-center">
        <div  data-aos="fade-right"   data-aos-duration="1500"><button className="btn bg-gradient-to-r from-cyan-500 to-blue-500 font-bold text-white rounded-full border-b-4 border-blue-950 hover:scale-105">Buy Now</button></div>
     <div data-aos="fade-left"   data-aos-duration="1500"> <button  className="btn btn-outline text-white lg:text-black border-b-4 font-extrabold rounded-full hover:scale-105">Rent Now</button></div>
     
      
      
      </div>
<div data-aos="fade-up"   data-aos-duration="2000" className='flex justify-center items-center mt-5'>
<label className="input rounded-3xl input-bordered flex items-center w-[100%] h-14 max-w-[350px] " id="label" >
                          <input type="text" className="grow text-black " placeholder="Search your property" id="Search-field"  />
                          <button className="btn bg-gradient-to-r from-yellow-500 to-yellow-300 rounded-3xl text-white font-bold px-6 border-b-4 border-yellow-700 hover:scale-105" >Search</button>
                        </label>
</div>
      
    </div>
  </div>
</div>
      </div>

    <Swiper
      spaceBetween={30}
      centeredSlides={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      navigation={true}
      modules={[Autoplay, Pagination, Navigation]}
      className="mySwiper rounded-3xl opacity-80"
    >
     

      <SwiperSlide><img className='w-full h-[400px] md:h-[500px]' src="https://imageio.forbes.com/specials-images/imageserve/65280e381c5c81f747778687/Suite-exterior-at-Soneva-Jani-/0x0.jpg?crop=1350,899,x123,y0,safe&height=473&width=711&fit=bounds" alt="" /></SwiperSlide>

      <SwiperSlide><img className='w-full h-[400px] md:h-[500px]' src="https://assets.isu.pub/document-structure/230516050902-25abe14cf4d1eb3b6bee3b1904abd673/v1/3c546d0d17c4566727d898515e9f0900.jpeg" alt="" /></SwiperSlide>

      <SwiperSlide><img className='w-full h-[400px] md:h-[500px]' src="https://assets.onthebeach.co.uk/m/318d474313ca2fca/Medium-hotelimages-stella-island-luxury-resort-spa-adults-only-3128622-2" alt="" /></SwiperSlide>

      <SwiperSlide><img className='w-full h-[400px] md:h-[500px] ' src="https://media-cdn.tripadvisor.com/media/vr-splice-j/02/d8/87/63.jpg" alt="" /></SwiperSlide>
      <SwiperSlide><img className='w-full h-[400px] md:h-[500px] ' src="https://media.inmobalia.com/imgV1/B98Le8~d7Me8YmhhhFsYM4czod~~P0fCuzkjRHefNZZlhRfNduPlI3aPbyA~VRE9VHhfPWX0FOyRrgTAdVTIEG~CGGWsdcHYwRreP4_0Q1taTbkR0w--.jpg" alt="" /></SwiperSlide>

      <SwiperSlide><img className='w-full h-[400px] md:h-[500px]' src="https://www.planetware.com/wpimages/2022/09/best-luxury-all-inclusive-resorts-world-conrad-maldives-rangali-island-the-maldives.jpg" alt="" /></SwiperSlide>

    </Swiper>

    </div>
  );
};

export default Banner;