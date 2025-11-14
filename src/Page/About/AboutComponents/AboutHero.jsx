import React from 'react';
import img1 from "../../../assets/Images/about.png";
import img2 from "../../../assets/Images/about-2.png";
import img3 from "../../../assets/Images/about-3.png";
import SectionHeading from '../../../Components/Shared/SectionHeading';

const AboutHero = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-24 my-12">
      <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-12">
        
        {/* Left Images (for large screen, right side on small it comes later) */}
        <div className="flex flex-col sm:flex-row items-center md:items-start justify-center w-full md:w-1/2 gap-4">
          <img className="w-full sm:w-1/2 rounded-md" src={img1} alt="" />
          <div className="flex flex-col gap-4 w-full sm:w-1/2">
            <img className="w-full rounded-md" src={img2} alt="" />
            <img className="w-full rounded-md" src={img3} alt="" />
          </div>
        </div>

        {/* Right Text (on small it comes first) */}
        <div className="w-full md:w-1/2 md:pl-12 text-center md:text-left">
          <SectionHeading heading={"Who "} colorHeading={"We Are?"} />
          <h3 className="uppercase text-base sm:text-lg md:text-xl font-semibold my-4 text-gray-600">
            We’re here to serve only the best products for you. Enriching your homes with the best essentials.
          </h3>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
            when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap
            into electronic typesetting, remaining essentially unchanged.
            <br /><br />
            Lorem Ipsum has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
            <br /><br />
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
            when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutHero;
