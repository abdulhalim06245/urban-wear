import React from 'react';
import AboutHero from './AboutComponents/AboutHero';
import AboutServices from './AboutComponents/AboutServices';
import Testimonial from './AboutComponents/Testimonial';
import Vendors from './AboutComponents/Vendors';

const About = () => {
    return (
        <div>
            <AboutHero></AboutHero>
            <AboutServices></AboutServices>
            <Testimonial></Testimonial>
            <Vendors></Vendors>
        </div>
    );
};

export default About;