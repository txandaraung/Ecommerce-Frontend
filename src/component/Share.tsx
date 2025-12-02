import { useEffect, useRef, useState } from 'react';
import { FaShareAlt, FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';

export default function ShareButton({ productId }: { productId: number }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const link = `${window.location.origin}/shop/${productId}`;

  const openShareLink = (platform: string) => {
    const encoded = encodeURIComponent(link);
    if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=Check%20this%20product:%20${encoded}`, '_blank');
    } else if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encoded}`, '_blank');
    } else if (platform === 'instagram') {
      alert("Instagram doesn't support direct sharing from web.");
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded flex items-center gap-1"
      >
        <FaShareAlt />
        Share
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded shadow z-10 transition duration-200 ease-in-out">
          <button
            onClick={() => openShareLink('whatsapp')}
            className="flex items-center gap-2 px-3 py-2 w-full text-left hover:bg-gray-100"
          >
            <FaWhatsapp className="text-green-500" /> WhatsApp
          </button>
          <button
            onClick={() => openShareLink('facebook')}
            className="flex items-center gap-2 px-3 py-2 w-full text-left hover:bg-gray-100"
          >
            <FaFacebook className="text-blue-600" /> Facebook
          </button>
          <button
            onClick={() => openShareLink('instagram')}
            className="flex items-center gap-2 px-3 py-2 w-full text-left hover:bg-gray-100"
          >
            <FaInstagram className="text-pink-500" /> Instagram
          </button>
        </div>
      )}
    </div>
  );
}
