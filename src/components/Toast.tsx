"use client";

import { useEffect } from "react";
import { FaCheckCircle } from "react-icons/fa";

interface ToastProps {
  message: string;
  show: boolean;
  onClose: () => void;
}

export default function Toast({ message, show, onClose }: ToastProps) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div className="fixed top-20 right-6 z-50 animate-slide-in-right">
      <div className="bg-white border border-pink-main/30 rounded-xl shadow-xl px-5 py-3 flex items-center gap-3">
        <FaCheckCircle className="text-pink-main text-lg flex-shrink-0" />
        <p className="text-sm text-gray-700 font-medium">{message}</p>
      </div>
    </div>
  );
}
