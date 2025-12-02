// components/TestimonialCard.jsx
export default function TestimonialCard() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="max-w-sm bg-white rounded-xl shadow-lg p-6 space-y-4">
        <div className="text-xl font-semibold text-gray-900">"This product changed my life!"</div>
        <p className="text-gray-600 text-sm">
          I’ve been using this product for weeks now, and I couldn’t be happier. The quality is top-notch,
          and customer support is amazing!
        </p>
        <div className="flex items-center space-x-4">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="User avatar"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <div className="text-sm font-medium text-gray-900">John Doe</div>
            <div className="text-xs text-gray-500">Verified Buyer</div>
          </div>
        </div>
      </div>
    </div>
  );
}
