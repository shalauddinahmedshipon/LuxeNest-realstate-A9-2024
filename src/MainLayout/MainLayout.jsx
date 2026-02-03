import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import 'animate.css';
import AOS from 'aos';
import 'aos/dist/aos.css'; 
AOS.init();

const MainLayout = () => {
  return (
    <div className="bg-black">
      <div className="max-w-6xl mx-auto bg-black">
      <Navbar></Navbar>
    <Outlet></Outlet>
    <Footer></Footer>
    </div>
    </div>
  );
};

export default MainLayout;