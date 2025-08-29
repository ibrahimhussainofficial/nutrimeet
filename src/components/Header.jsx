import React from "react";
import { assets } from "../assets/assets_frontend/assets";
import { Link } from "react-scroll";
import { useNavigate } from "react-router";

const Header = () => {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col md:flex-row flex-wrap bg-primary rounded-lg px-6 md:px-10 lg:px-20">
      {/* ----------- Left --------------- */}
      <div className="md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]">
        <p className="text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:lrading-tight">
          Book Appointment <br /> With Trusted Dietitians
        </p>
        <div className="flex flex-col md:flex-row items-center gap-3 text-white text-sm font-light">
          <img
            className="w-28"
            src={assets.group_profiles}
            alt="group picture"
          />
          <p>
            Simply browse through our extensive list of trusted dietitians,{" "}
            <br className="hidden sm:block" /> schedule your appointments
            hassle-free.
          </p>
        </div>
        <div className="flex flex-col items-start justify-start md:m-0 m-auto xl:flex-row gap-2">
        <Link
          to="speciality"
          smooth={true}
          duration={500}
          className="flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-600 text-sm m-auto md:m-0 hover:scale-105 tansition-all duration-300 cursor-pointer"
        >
          Book Appointment{" "}
          <img className="w-3" src={assets.arrow_icon} alt="arrow icon" />
        </Link>
        <button
          onClick={()=>navigate('/dietitian/signup')}
          className="flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-600 text-sm m-auto md:m-0 hover:scale-105 tansition-all duration-300 cursor-pointer"
        >
          Join As Dietitian{" "}
        </button>
        </div>
      </div>

      {/* ----------- Right -------------- */}
      <div className="md:w-1/2 relative">
        <img
          className="w-full md:absolute bottom-0 h-auto rounded-lg"
          src={assets.header_img}
          alt="header image"
        />
      </div>
    </div>
  );
};

export default Header;
