import React from 'react';
const stats = [
    {
        id: 1,
        number: "65K+",
        title: "Vendors",
        description: "Contrary to popular belief, Lorem is not simply random text."
    },
    {
        id: 2,
        number: "$45B+",
        title: "Earnings",
        description: "Contrary to popular belief, Lorem is not simply random text."
    },
    {
        id: 3,
        number: "25M+",
        title: "Sold",
        description: "Contrary to popular belief, Lorem is not simply random text."
    },
    {
        id: 4,
        number: "70K+",
        title: "Products",
        description: "Contrary to popular belief, Lorem is not simply random text."
    }
];




const Vendors = () => {
    return (
        <div className='container mx-auto px-24'>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-10">
                {stats.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white text-center p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
                    >
                        <h2 className="text-4xl font-extrabold text-gray-300">{item.number}</h2>
                        <h3 className="text-xl font-semibold text-gray-700 mt-2">{item.title}</h3>
                        <p className="text-gray-500 text-sm mt-3">{item.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Vendors;