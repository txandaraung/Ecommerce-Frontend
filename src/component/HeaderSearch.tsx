import { useEffect, useRef, useState } from "react";
import { IoSearchOutline } from "react-icons/io5";

// interface Product {
//     id: string | number;
//     name: string;
//     imageSrc: string;
//     imageAlt: string;
//     price: string;
//     images: string[];
//     category: string;
//     //   oldPrice?: string;
//     //   rating?: number;
//     //   reviews?: number;
//     //   imageUrl?: string;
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

interface HeaderSearchProps {
    productSuggestions: Product[];
}

const HeaderSearch: React.FC<HeaderSearchProps> = ({ productSuggestions }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
    const [showSearchDropdown, setShowSearchDropdown] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [isFixed, setIsFixed] = useState(false);

    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsFixed(window.scrollY > 200);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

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
            setShowSearchDropdown(true);
        } else {
            setFilteredProducts([]);
            setShowSearchDropdown(false);
        }
    };

    const handleSearchFocus = () => {
        if (searchQuery.length > 0) {
            setShowSearchDropdown(true);
        }
        setIsFocused(true);
    };

    const handleBlur = () => {
        setTimeout(() => setShowSearchDropdown(false), 200);
        setIsFocused(false);
    };

    return (
        <div className="relative flex items-center gap-2">
            <IoSearchOutline
                className="w-[20px] h-[20px] text-gray-600 cursor-pointer"
                onClick={() => {
                    setIsFocused(true);
                    setTimeout(() => inputRef.current?.focus(), 100);
                }}
            />

            <div className="relative">
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onFocus={handleSearchFocus}
                    onBlur={handleBlur}
                    className={`
      transition-all duration-300 ease-in-out bg-white rounded-md text-sm outline-none z-10
      ${isFocused
                            ? "w-60 px-3 py-1 border border-gray-300 opacity-100 static"
                            : "absolute w-0 px-0 py-0 border-0 opacity-0"
                        }
    `}
                />
            </div>
            
            {showSearchDropdown && searchQuery.length > 0 && (
                <div className="absolute top-full left-0 mt-2 w-[300px] bg-white border rounded shadow-lg z-20">
                    <div className="p-2 max-h-[300px] overflow-y-auto">
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => (
                                <div key={product.id} className="flex gap-2 items-center p-2 hover:bg-gray-100">
                                    <img src={product.imageUrls[0]} alt={product.title} className="w-[40px] h-[40px] object-cover rounded" />
                                    <div className="flex flex-col">
                                        <p className="text-sm font-medium">{product.title}</p>
                                        <p className="text-xs text-gray-500">${product.price}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-center text-gray-500 py-2">No products found</p>
                        )}
                        {filteredProducts.length > 0 && (
                            <div className="text-center py-2 border-t">
                                <button className="text-sm text-blue-600 hover:underline">See all results</button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default HeaderSearch;
