"use client";

import { useState } from "react";
import SectionWrapper from "@/components/SectionWrapper";
import ProductModal from "@/components/ProductModal";
import { FaShoppingCart } from "react-icons/fa";

type Category = "all" | "drinks" | "food";

interface MenuItem {
  id: number; name: string; desc: string; price: string;
  category: "drinks" | "food"; img: string; tag?: string; tagColor?: string;
}

const menuItems: MenuItem[] = [
  { id:1, name:"Butter Croissant", desc:"Golden flaky croissant baked fresh every morning with premium European butter. Light, airy, and perfect with coffee.", price:"Rp 28.000", category:"food", img:"https://i.pinimg.com/control1/736x/cd/a8/98/cda8985f22cb4b43505db5917407f2e9.jpg", tag:"Best Seller", tagColor:"bg-red-100 text-red-600" },
  { id:2, name:"Avocado Toast", desc:"Sourdough toast topped with creamy smashed avocado, cherry tomatoes, microgreens, and chili flakes.", price:"Rp 45.000", category:"food", img:"https://i.pinimg.com/736x/ea/3c/64/ea3c64ee8b7f3266cb0c7900ffdacb4e.jpg" },
  { id:3, name:"Classic Pancakes", desc:"Fluffy buttermilk pancakes with maple syrup, fresh berries, and whipped cream.", price:"Rp 42.000", category:"food", img:"https://i.pinimg.com/736x/cf/a5/9a/cfa59a329bb17f5c7ce9b17299e9421a.jpg", tag:"Popular", tagColor:"bg-yellow-100 text-yellow-700" },
  { id:4, name:"Egg Benedict", desc:"Poached eggs over English muffin with smoked ham and hollandaise sauce.", price:"Rp 52.000", category:"food", img:"https://i.pinimg.com/1200x/ed/e2/bb/ede2bb9f9b095d596f78e31446b5a3ff.jpg", tag:"New", tagColor:"bg-green-100 text-green-600" },
  { id:5, name:"Berry Acai Bowl", desc:"Thick acai blend topped with granola, banana, strawberries, and honey.", price:"Rp 48.000", category:"food", img:"https://i.pinimg.com/736x/4a/2e/b4/4a2eb4430d775fa83b7d9ce7a705e8fd.jpg" },
  { id:6, name:"Iced Caramel Latte", desc:"Smooth espresso blended with cold milk and house-made caramel syrup over ice.", price:"Rp 35.000", category:"drinks", img:"https://i.pinimg.com/736x/42/df/eb/42dfebab83b0685722c0243f8668502d.jpg", tag:"Best Seller", tagColor:"bg-red-100 text-red-600" },
  { id:7, name:"Strawberry Smoothie", desc:"Creamy blend of fresh strawberries, yogurt, and a touch of honey.", price:"Rp 32.000", category:"drinks", img:"https://i.pinimg.com/1200x/96/73/43/967343c7be216e27facf909323f2b2b0.jpg" },
  { id:8, name:"Matcha Latte", desc:"Premium Japanese matcha whisked with steamed oat milk. Earthy and creamy.", price:"Rp 38.000", category:"drinks", img:"https://i.pinimg.com/736x/fe/5c/33/fe5c336993d33a1211921a38b66094b6.jpg", tag:"Try This", tagColor:"bg-emerald-100 text-emerald-600" },
  { id:9, name:"Gayo Pour Over", desc:"Single-origin Aceh Gayo beans hand-brewed for a clean, fruity cup.", price:"Rp 40.000", category:"drinks", img:"https://i.pinimg.com/736x/6b/68/45/6b6845b2b74106e3872edd269e8b58f3.jpg", tag:"Local Pick", tagColor:"bg-blue-100 text-blue-600" },
  { id:10, name:"Rose Lychee Iced Tea", desc:"Fragrant rose tea infused with sweet lychee, served chilled over ice.", price:"Rp 30.000", category:"drinks", img:"https://i.pinimg.com/736x/ee/ca/3f/eeca3f30e6004b2533f183e9d3af31a4.jpg" },
];

const categoryIcons: Record<Category, string> = { all:"🍽️", drinks:"☕", food:"🥐" };

export default function MenuPage() {
  const [activeFilter, setActiveFilter] = useState<Category>("all");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [cartCount, setCartCount] = useState(0);

  const filtered = activeFilter === "all" ? menuItems : menuItems.filter((i) => i.category === activeFilter);
  const filters: { key: Category; label: string }[] = [{ key:"all", label:"All" },{ key:"drinks", label:"Drinks" },{ key:"food", label:"Food" }];

  return (
    <div className="pt-16">
      <ProductModal item={selectedItem} onClose={() => setSelectedItem(null)} />

      {/* floating cart badge */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 left-6 z-40 bg-pink-main text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-slide-up">
          <FaShoppingCart /> <span className="font-bold text-sm">{cartCount} items in cart</span>
        </div>
      )}

      <section className="bg-pink-soft py-16 px-6 text-center relative overflow-hidden">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-pink-main/5 blob animate-blob-move" />
        <div className="relative page-enter">
          <h1 className="text-4xl md:text-5xl font-black text-gray-800 mt-4">Our <span className="text-pink-main">Menu</span></h1>
          <p className="text-gray-500 mt-3 max-w-md mx-auto">Handcrafted with love, served with warmth</p>
        </div>
      </section>

      <section className="py-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center gap-3 mb-10">
            {filters.map((f) => (
              <button key={f.key} onClick={() => setActiveFilter(f.key)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-md text-sm font-bold transition-all duration-300 ${
                  activeFilter === f.key ? "bg-pink-main text-white shadow-lg shadow-pink-main/25" : "bg-white text-gray-600 hover:bg-pink-soft hover:text-pink-main border border-gray-200"
                }`}>
                <span>{categoryIcons[f.key]}</span>{f.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((item, i) => (
              <SectionWrapper key={item.id} delay={i * 80}>
                <div className="menu-card bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 relative cursor-pointer perspective-container"
                  onClick={() => setSelectedItem(item)}>
                  {item.tag && (
                    <span className={`absolute top-3 left-3 z-10 text-[10px] font-bold px-3 py-1 rounded-md ${item.tagColor || "bg-pink-100 text-pink-main"}`}>
                      {item.tag}
                    </span>
                  )}
                  <div className="aspect-square overflow-hidden">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold text-gray-800 text-sm">{item.name}</h3>
                      <span className="text-pink-main font-bold text-sm whitespace-nowrap">{item.price}</span>
                    </div>
                    <p className="text-gray-400 text-xs leading-relaxed mb-3">{item.desc}</p>
                    <button
                      onClick={(e) => { e.stopPropagation(); setCartCount(cartCount + 1); }}
                      className="w-full flex items-center justify-center gap-2 bg-pink-main text-white text-xs font-bold py-2 rounded-md hover:bg-pink-dark transition-colors"
                    >
                      <FaShoppingCart size={12} /> Add to Cart
                    </button>
                  </div>
                </div>
              </SectionWrapper>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
