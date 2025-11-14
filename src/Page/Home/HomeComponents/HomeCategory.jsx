import { Link } from 'react-router';
import usedata from '../../../Hooks/usedata';

const HomeCategory = () => {
  const { categories } = usedata();
  return (
    <div className="container mx-auto px-4 lg:px-24 mb-5">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 lg:flex lg:items-center lg:justify-between">
        {categories.map((category, index) => (
          <Link key={index} to="/Shop" className="w-full sm:w-auto lg:w-auto">
            <div className="border border-gray-100 bg-gray-100 py-4 px-4 sm:px-6 lg:px-16 hover:scale-105 duration-500 rounded-md flex flex-col items-center">
              <img
                className="w-12 h-12 sm:w-16 sm:h-16 lg:w-16 lg:h-16 mb-2"
                src={category.image}
                alt={category.name}
              />
              <p className="text-center text-gray-700 text-sm sm:text-base lg:text-base">{category.name}</p>
              <p className="text-center text-xs text-gray-500 lg:text-xs">{category.items} items</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomeCategory;
