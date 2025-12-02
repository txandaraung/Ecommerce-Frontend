import trophyIcon from "../assets/icons/trophy 1.svg";
import checkIcon from "../assets/icons/guarantee.svg";
import shippingIcon from "../assets/icons/shipping.svg";
import supportIcon from "../assets/icons/customer-support.svg";

const Footer = () => {
  return (
    <div className="bg-white">
      {/* Feature Highlights */}
      <section className="bg-[#f9f4ef] py-8 border-b h-[200px]">
        <div className="pt-10 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-4 text-center md:text-left">
          <div className="flex items-center gap-4">
            <img src={trophyIcon} alt="High Quality" className="w-8" />
            <div>
              <h4 className="font-semibold text-lg">High Quality</h4>
              <p className="text-sm text-gray-500">crafted from top materials</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <img src={checkIcon} alt="Warranty" className="w-8" />
            <div>
              <h4 className="font-semibold text-lg">Warranty Protection</h4>
              <p className="text-sm text-gray-500">Over 2 years</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <img src={shippingIcon} alt="Free Shipping" className="w-8" />
            <div>
              <h4 className="font-semibold text-lg">Free Shipping</h4>
              <p className="text-sm text-gray-500">Order over 150 $</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <img src={supportIcon} alt="Support" className="w-8" />
            <div>
              <h4 className="font-semibold text-lg">24 / 7 Support</h4>
              <p className="text-sm text-gray-500">Dedicated support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Content */}
      <footer className="pt-10 pb-5 border-t">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h2 className="text-xl font-bold mb-2">Funiro.</h2>
            <p className="text-sm text-gray-500">
              400 University Drive Suite 200 Coral Gables,<br />
              FL 33134 USA
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-2 text-gray-500">Links</h3>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline font-medium">Home</a></li>
              <li><a href="#" className="hover:underline font-medium">Shop</a></li>
              <li><a href="#" className="hover:underline font-medium">About</a></li>
              <li><a href="#" className="hover:underline font-medium">Contact</a></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-semibold mb-2 text-gray-500">Help</h3>
            <ul className="space-y-1">
              <li><a href="#" className="hover:underline font-medium">Payment Options</a></li>
              <li><a href="#" className="hover:underline font-medium">Returns</a></li>
              <li><a href="#" className="hover:underline font-medium">Privacy Policies</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold mb-2 text-gray-500">Newsletter</h3>
            <div className="flex border-b border-black w-full max-w-xs">
              <input
                type="email"
                placeholder="Enter Your Email Address"
                className="w-full px-2 py-1 text-sm bg-transparent focus:outline-none"
              />
              <button className="text-sm font-bold uppercase text-black">Subscribe</button>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="mt-10 border-t pt-4 text-sm text-center text-gray-500">
          2023 funiro. All rights reserved
        </div>
      </footer>
    </div>
  );
};

export default Footer;
