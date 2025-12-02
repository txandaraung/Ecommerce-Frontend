import React from "react";
import image1 from "../assets/browse-1.png"
import image2 from "../assets/browse-2.png"
import image3 from "../assets/browse-3.png"

const categories = [
  {
    title: "Dining",
    image: image1,
  },
  {
    title: "Living",
    image: image2,
  },
  {
    title: "Bedroom",
    image: image3,
  },
];

const BrowseRange = () => {
  return (
    <section className="px-4 py-10 text-center">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold mb-2">Browse The Range</h2>
        <p className="text-sm text-gray-500">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-[50px]">
        {categories.map((item, index) => (
            <div   key={index}> 
          <div 
            className="bg-white w-[330px] h-[395px] rounded-xl overflow-hidden cursor-pointer transition-transform"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
            
          </div>
          <div className="py-3">
              <h3 className="text-[14px] font-medium">{item.title}</h3>
            </div>
           </div>
        ))}
      </div>
    </section>
  );
};

export default BrowseRange;
