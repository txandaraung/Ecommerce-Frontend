import { useCart } from "../contexts/CartContexts";
import Header from "./header"
import { TrashIcon } from "@heroicons/react/24/outline";
import { IoIosArrowUp } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";

const Cart = () => {
     const { state, dispatch } = useCart();
     const cartItems = state.items;
     const updateItemQuantity = (id: number, quantity: number) => {
  dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } });
};
  return (
    <>
      <Header />
      <section className="mt-16 px-6 lg:px-24">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-gray-800">Your Cart</h1>
          <p className="text-gray-500 mt-1">{`There is ${cartItems.length} product in your cart`}</p>
        </div>

        {/* Cart Table Header */}
        <div className="hidden md:flex items-center justify-between bg-gray-100 px-6 py-4 rounded-md shadow-sm text-sm font-medium text-gray-600">
          <div className="flex-1">Product</div>
          <div className="flex gap-12">
            <p>Unit Price</p>
            <p>Quantity</p>
            <p>Subtotal</p>
            <p>Remove</p>
          </div>
        </div>

        {cartItems.map((item) => (
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between py-6 border-b mt-6">
          <div className="flex items-center gap-4 flex-1">
            <div className="w-[100px] h-[100px] border rounded-lg flex items-center justify-center overflow-hidden bg-white shadow-sm">
              <img
                className="w-full h-full object-cover"
                src={item.imageUrl}
                alt="Product"
              />
            </div>
            <div>
              <p className="text-base font-medium text-gray-800">
                {item.title}
              </p>
              <p className="text-sm text-gray-500 mt-1">Size: M</p>
            </div>
          </div>

          <div className="flex gap-12 items-center mt-4 md:mt-0 text-sm text-gray-700">
            <p className="w-[60px] text-center font-medium">{item.price}</p>
            <div className="w-[60px] h-10 border border-gray-300 rounded-md flex items-center justify-between px-2">
              <p >{item.quantity}</p>
               <div className='flex-col'>
                       <IoIosArrowUp onClick={() => updateItemQuantity(item.id, item.quantity +1)}  className="cursor-pointer text-gray-600 hover:text-black"/>
                        <IoIosArrowDown  onClick={() => updateItemQuantity(item.id, item.quantity -1)}  className="cursor-pointer text-gray-600 hover:text-black"/>
                </div>
            </div>
            <p className="w-[60px] text-center font-medium">${item.price * item.quantity}</p>
            <button onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: item.id })} className="text-red-500 hover:text-red-700 transition">
              <TrashIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
        ))

        }
        

      </section>
    </>
  );
};

export default Cart;
