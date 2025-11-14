import React from 'react';
import { Link } from 'react-router';
import SingleProductPage from '../../Components/Shared/SingleProductPage';

const Blog = () => {
    const posts = [
        {
            title: "5 Winter Looks You Need in 2025",
            desc: "Explore cozy street style trends to stay stylish this winter.",
            img: "https://maraviyainfotech.com/projects/grabit-tailwind/grabit-tailwind/assets/img/product-images/34_1.jpg",
            category: "Winter Trends",
        },
        {
            title: "How to Style Oversized Blazers",
            desc: "From casual to office wear — learn how to rock.",
            img: "https://maraviyainfotech.com/projects/grabit-tailwind/grabit-tailwind/assets/img/product-images/35_2.jpg",
            category: "Style Guide",
        },
        {
            title: "Top 10 Eid Outfits for Women",
            desc: "Modern & traditional fashion picks for Eid Festival.",
            img: "https://maraviyainfotech.com/projects/grabit-tailwind/grabit-tailwind/assets/img/product-images/32_1.jpg",
            category: "Festive Fashion",
        },
        {
            title: "Street Style Inspirations 2025",
            desc: "Trending streetwear looks you must try this season.",
            img: "https://maraviyainfotech.com/projects/grabit-tailwind/grabit-tailwind/assets/img/product-images/38_1.jpg",
            category: "Street Style",
        },
        {
            title: "How to Style Denim Jackets",
            desc: "Timeless denim looks for men and women.",
            img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
            category: "Style Guide",
        },
        {
            title: "Classy Office Wear Ideas",
            desc: "Elegant office outfits to boost your confidence.",
            img: "https://maraviyainfotech.com/projects/grabit-tailwind/grabit-tailwind/assets/img/product-images/35_2.jpg",
            category: "Office Fashion",
        },
        {
            title: "Summer Outfit Ideas 2025",
            desc: "Light, comfy and stylish summer looks.",
            img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d",
            category: "Summer Fashion",
        },
        {
            title: "Must-Have Accessories for Women",
            desc: "Top trending accessories to elevate your outfits.",
            img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
            category: "Accessories",
        },
        {
            title: "Men’s Grooming & Style Tips",
            desc: "Simple grooming habits to enhance your style.",
            img: "https://maraviyainfotech.com/projects/grabit-tailwind/grabit-tailwind/assets/img/product-images/39_1.jpg",
            category: "Men's Fashion",
        },
        {
            title: "Modest Fashion Inspiration",
            desc: "Chic and elegant modest outfit ideas for All.",
            img: "https://images.unsplash.com/photo-1544441893-675973e31985",
            category: "Modest Wear",
        },
        {
            title: "Best Winter Boots for 2025",
            desc: "Stylish and warm boots for the cold season.",
            img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d",
            category: "Winter Fashion",
        },
        {
            title: "Party Wear Outfit Ideas",
            desc: "Sparkly, bold & classy outfits for special events.",
            img: "https://maraviyainfotech.com/projects/grabit-tailwind/grabit-tailwind/assets/img/product-images/37_1.jpg",
            category: "Party Fashion",
        },
    ];

    return (
        <div className="container mx-auto px-4 lg:px-24 py-10">
            <div className="text-center mb-12 space-y-4">
                <h1 className="text-3xl sm:text-4xl font-bold mb-3">Style Stories</h1>
                <p className="text-neutral-600 text-base sm:text-lg">Discover fashion inspiration everyday</p>
                <div className="flex justify-center">
                    <input
                        type="text"
                        placeholder="Search blog..."
                        className="w-full max-w-md border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {posts.map((post, i) => (
                    <Link key={i}>
                        <div className="flex flex-col md:flex-row lg:flex-col gap-4 w-full lg:h-130 rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-lg transition p-4">
                            <img
                                src={post.img}
                                alt={post.title}
                                className="w-full md:w-1/2 lg:w-full h-56 sm:h-72 object-cover rounded-xl"
                            />
                            <div className="flex flex-col justify-center md:w-1/2 lg:w-full">
                                <span className="text-sm uppercase tracking-wide text-green-600 font-medium">{post.category}</span>
                                <h3 className="text-xl sm:text-2xl font-semibold mt-2 mb-3 text-gray-800">{post.title}</h3>
                                <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">{post.desc}</p>
                                <button className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-6 py-2 w-fit hover:scale-105 duration-300">Read More</button>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Blog;
