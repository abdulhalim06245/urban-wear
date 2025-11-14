import React from 'react';

const SectionHeading = ({heading,colorheading,description}) => {
    return (
        <div>
            <div>
                <h3 className='text-4xl text-gray-700 font-semibold'>{heading} <span className='cp'> {colorheading}</span></h3>
                <p className='ct'>{description}</p>
            </div>
        </div>
    );
};

export default SectionHeading;