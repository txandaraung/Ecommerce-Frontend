import { useState } from "react";
import filter from "../assets/icons/bi_view-list.svg";
import fourSquare from "../assets/icons/ci_grid-big-round.svg";
import vector from "../assets/icons/Vector.svg";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  imageUrls: string[];
  contactInfo: string;
  postedAt: string;
  sellerUsername: string;
  sellerProfile: string;
  thumbnail: string;
  category: string;
  vendorId: string;
  viewCount: number;
}

interface Props {
  selectedCategories: string[];
  setSelectedCategories: React.Dispatch<React.SetStateAction<string[]>>;
  layout: "grid" | "list";
  setLayout: React.Dispatch<React.SetStateAction<"grid" | "list">>;
  showCount: number;
  setShowCount: React.Dispatch<React.SetStateAction<number>>;
  sortBy: string;
  setSortBy: React.Dispatch<React.SetStateAction<string>>;
  products: Product[];
  maxPrice: number;
  setMaxPrice: React.Dispatch<React.SetStateAction<number>>;
}

const FilterBar = ({
  products,
  selectedCategories,
  setSelectedCategories,
  layout,
  setLayout,
  showCount,
  setShowCount,
  sortBy,
  setSortBy,
  maxPrice,
  setMaxPrice,
}: Props) => {
  const [showFilter, setShowFilter] = useState(false);
  const categories = ["Shoes", "Drinks", "Electronics", "Clothing", "Books", "Food", "Furnitures"];

  const handleCheckboxChange = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleApplyFilter = () => {
    console.log("Applied Filters:", {
      categories: selectedCategories,
      price: maxPrice,
    });
    setShowFilter(false);
  };

  return (
    <>
      {/* Overlay */}
      {showFilter && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-30"
          onClick={() => setShowFilter(false)}
        />
      )}

      {/* Sidebar Filter */}
      <div
        className={`fixed top-0 left-0 w-[270px] h-full bg-white shadow-lg p-6 z-40 transform transition-transform duration-300 ${
          showFilter ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Filter by Category</h2>
          <button
            onClick={() => setShowFilter(false)}
            className="text-gray-500 hover:text-black"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3">
          {categories.map((category) => (
            <div key={category} className="flex items-center gap-2">
              <input
                type="checkbox"
                id={category}
                checked={selectedCategories.includes(category)}
                onChange={() => handleCheckboxChange(category)}
              />
              <label htmlFor={category} className="text-sm">
                {category}
              </label>
            </div>
          ))}
        </div>

        {/* Price Filter Slider */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-2">Filter by Price</h2>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={1000}
              step={10}
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full"
            />
            <span className="text-sm font-medium text-gray-700">₦{maxPrice}</span>
          </div>
        </div>

        <button
          onClick={handleApplyFilter}
          className="mt-6 w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition"
        >
          Apply Filter
        </button>
      </div>

      {/* Top Filter Bar */}
      <div className="bg-[rgb(249,241,231)] w-full h-[60px] px-10 py-4">
        <div className="flex items-center justify-between max-w-[1200px] mx-auto">
          {/* Left side */}
          <div className="flex items-center gap-5">
            <button
              onClick={() => setShowFilter(true)}
              className="flex items-center gap-2 hover:opacity-80"
            >
              <img className="w-[20px] h-[20px]" src={filter} alt="Filter" />
              <p className="text-[16px]">Filter</p>
            </button>

            <div className="flex gap-3">
              <img
                className={`w-[20px] h-[20px] cursor-pointer ${
                  layout === "grid" ? "opacity-100" : "opacity-50"
                }`}
                src={fourSquare}
                alt="Grid View"
                onClick={() => setLayout("grid")}
              />
              <img
                className={`w-[20px] h-[20px] cursor-pointer ${
                  layout === "list" ? "opacity-100" : "opacity-50"
                }`}
                src={vector}
                alt="List View"
                onClick={() => setLayout("list")}
              />
            </div>

            <p className="text-sm text-gray-700">
              Showing 1–8 of {products.length} results
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Show Count */}
            <div className="flex items-center gap-2">
              <p className="text-[16px]">Show</p>
              <select
                value={showCount}
                onChange={(e) => setShowCount(parseInt(e.target.value))}
                className="w-[60px] h-[30px] bg-white text-[13px] rounded px-2 border border-gray-300"
              >
                <option value={8}>8</option>
                <option value={16}>16</option>
                <option value={24}>24</option>
              </select>
            </div>

            {/* Sort Option */}
            <div className="flex items-center gap-2">
              <p className="text-[16px]">Sort by</p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-[120px] h-[30px] bg-white text-[13px] rounded px-2 border border-gray-300"
              >
                <option value="default">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A–Z</option>
                <option value="name-desc">Name: Z–A</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterBar;
