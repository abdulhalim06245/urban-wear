import React from 'react';
import bg from '../../../assets/Images/HERO-COVER.jpg';
import { Link } from 'react-router';

const Hero = () => {
  return (
    <div className="container mx-auto px-4 lg:px-24">
      <div
        style={{ backgroundImage: `url(${bg})` }}
        className="rounded-md mx-auto bg-cover bg-center h-[30vh] sm:h-[60vh] md:h-[70vh] my-10 flex items-center"
      >
        <div className="container px-4 sm:px-8 lg:px-16 w-full h-full flex flex-col justify-center items-center lg:items-start text-center lg:text-left gap-3">
          <h4 className="text-2xl sm:text-2xl cp text-white">70% off for this winter</h4>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold ct text-white leading-snug text-center lg:text-left">
            Biggest Sale For Winter <br />
            Man & Woman
          </h2>
          <Link to="/Shop">
            <button className="bcp hover:scale-110 duration-500 px-4 py-2 text-white rounded-md mt-2">
              Shop now
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
