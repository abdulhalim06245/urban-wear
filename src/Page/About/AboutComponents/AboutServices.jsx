import React from 'react';
import SectionHeading from '../../../Components/Shared/SectionHeading';
import Support from '../../Home/HomeComponents/Support';

const AboutServices = () => {
    return (
        <div>
            <div className='my-24'>
                <div className='flex justify-center text-center mb-4'>
                    <SectionHeading heading={"Our"} colorheading={"Services"} description={"Customer service should not be a department. It should be the entire company."}></SectionHeading>
                </div>
                <Support></Support>

            </div>
        </div>
    );
};

export default AboutServices;