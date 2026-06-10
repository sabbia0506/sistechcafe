"use client";

import { useState } from "react";
import StarRating from "./StarRating";
import { FaTimes, FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";

interface ProductModalProps {
  item: {
    name: string;
    desc: string;
    price: string;
    img: string;
    category: string;
  } | null;
  onClose: () => void;
}

export default function ProductModal({ item, onClose }: ProductModalProps) {
  const [activeTab, setActiveTab] = useState<"desc" | "reviews">("desc");
  const [liked, setLiked] = useState(false);
  const [qty, setQty] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!item) return null;

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const tabs = [
    { key: "desc" as const, label: "Description" },
    { key: "reviews" as const, label: "Reviews" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* close button */}
        <button onClick={onClose} className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-gray-500 hover:text-gray-800 shadow-sm">
          <FaTimes size={14} />
        </button>

        {/* image */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl">
          <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
          <button onClick={() => setLiked(!liked)} className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-sm hover:scale-110 transition-transform">
            {liked ? <FaHeart className="text-red-500" /> : <FaRegHeart className="text-gray-400" />}
          </button>
        </div>

        {/* info */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-2">
            <div>
              <StarRating rating={4} readonly size={14} />
              <h2 className="text-xl font-bold text-gray-800 mt-1">{item.name}</h2>
            </div>
            <span className="text-pink-main font-bold text-lg">{item.price}</span>
          </div>

          <p className="text-gray-400 text-xs mb-1 capitalize">{item.category === "food" ? "Food" : "Drinks"}</p>

          {/* qty and add to cart */}
          <div className="flex items-center gap-4 mt-4 mb-6">
            <div className="flex items-center border border-gray-200 rounded-lg">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 text-gray-500 hover:text-pink-main font-bold">-</button>
              <span className="px-3 py-2 text-sm font-bold text-gray-800 min-w-[2rem] text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-3 py-2 text-gray-500 hover:text-pink-main font-bold">+</button>
            </div>
            <button
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 ${
                addedToCart ? "bg-green-500 text-white" : "bg-pink-main text-white hover:bg-pink-dark"
              }`}
            >
              <FaShoppingCart size={14} />
              {addedToCart ? "Added!" : "Add to Cart"}
            </button>
          </div>

          {/* tabs */}
          <div className="flex border-b border-gray-200 mb-4">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 py-2 text-sm font-bold transition-colors ${
                  activeTab === tab.key ? "text-pink-main border-b-2 border-pink-main" : "text-gray-400"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "desc" && (
            <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-bold text-gray-700">Rina A.</span>
                  <StarRating rating={5} readonly size={12} />
                </div>
                <p className="text-xs text-gray-500">Love it! Always my go-to order here.</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-bold text-gray-700">Dina K.</span>
                  <StarRating rating={4} readonly size={12} />
                </div>
                <p className="text-xs text-gray-500">Great quality. Would order again.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
