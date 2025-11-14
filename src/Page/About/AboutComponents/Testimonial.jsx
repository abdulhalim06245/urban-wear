import React, { useEffect, useState } from 'react';
import { FaStar } from "react-icons/fa";

const testimonials = [
    {
        id: 1,
        name: "John Doe",
        role: "General Manager",
        image: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?w=300",
        text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text. Success comes to those who work hard, dream big, and persist.",
        rating: 5
    },
    {
        id: 2,
        name: "Sarah Miller",
        role: "Marketing Lead",
        image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=300",
        text: "Working with this company was a wonderful experience. The team is professional, creative, and dedicated to client satisfaction. Success comes to those who work hard, dream big, and persist.",
        rating: 5
    },
    {
        id: 3,
        name: "Michael Lee",
        role: "Project Coordinator",
        image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=300",
        text: "They helped us deliver our project on time and with great quality. Highly recommended for any business collaboration. Success comes to those who work hard, dream big, and persist.",
        rating: 4
    }
];

const Testimonial = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex(Math.floor(Math.random() * testimonials.length));
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const t = testimonials[currentIndex];

    return (
        <div className="container mx-auto px-4 sm:px-8 md:px-12 lg:px-24 mb-10">
            <div className="bg-gray-100 py-8 sm:py-10 px-4 sm:px-8 md:px-16 lg:px-48 rounded-xl text-center shadow-md transition-all duration-500">
                <div className="text-4xl sm:text-5xl text-gray-300 mb-3">“</div>

                <img
                    src={t.image}
                    alt={t.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full mx-auto border-4 border-white shadow"
                />

                <p className="text-gray-600 my-4 text-sm sm:text-base md:text-lg leading-relaxed">
                    {t.text}
                </p>

                <h3 className="text-green-600 font-bold text-base sm:text-lg md:text-xl">{t.name}</h3>
                <p className="text-gray-500 text-sm sm:text-base">{t.role}</p>

                <div className="flex items-center justify-center gap-1 text-lg sm:text-xl text-orange-500 mx-auto mt-2">
                    {[...Array(t.rating)].map((_, i) => (
                        <FaStar key={i} />
                    ))}
                </div>

                <div className="text-4xl sm:text-5xl text-gray-300 mt-3">”</div>
            </div>
        </div>
    );
};

export default Testimonial;
