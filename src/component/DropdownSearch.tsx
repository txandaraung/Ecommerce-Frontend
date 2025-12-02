import { useEffect, useRef, useState } from "react";
import { IoSearchOutline } from "react-icons/io5";

// interface Product {
//   id: number;
//   name: string;
//   imageSrc: string;
//   imageAlt: string;
//   price: string;
//   images: string[];
//   category: string;
// }

interface Product{
    id: number;
    title: string;
    description: string;
    price: number;
    imageUrls: string[];
    contactInfo:string;
    postedAt: string;
    sellerUsername: string;
    thumbnail: string;
    category: string;
    vendorId: string;
}

interface DropdownSearchProps {
  productSuggestions: Product[];
}

const DropdownSearch: React.FC<DropdownSearchProps> = ({ productSuggestions }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [showSearch, setShowSearch] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length > 0) {
      const filtered = productSuggestions
        .filter((product) =>
          product.title.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 12);
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts([]);
    }
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!inputRef.current?.parentElement?.contains(e.target as Node)) {
        setShowSearch(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative w-full">
      <div
        onClick={() => {
          setShowSearch((prev) => !prev);
          setTimeout(() => inputRef.current?.focus(), 100);
        }}
        className="cursor-pointer flex items-center gap-1 hover:text-blue-600"
      >
        <span className="text-sm font-medium">Search</span>
        <IoSearchOutline className="w-[18px] h-[18px]" />
      </div>

      {showSearch && (
        <div className="mt-2 bg-white rounded-md  w-full z-20">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md outline-none text-sm"
          />
          {searchQuery && (
            <div className="max-h-[250px] mt-2 overflow-y-auto">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-2 items-center p-2 hover:bg-gray-100 rounded cursor-pointer"
                  >
                    <img
                      src={product.imageUrls[0]}
                      alt={product.title}
                      className="w-[40px] h-[40px] object-cover rounded"
                    />
                    <div className="flex flex-col">
                      <p className="text-sm font-medium">{product.title}</p>
                      <p className="text-xs text-gray-500">${product.price}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center mt-2">
                  No results found.
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DropdownSearch;
