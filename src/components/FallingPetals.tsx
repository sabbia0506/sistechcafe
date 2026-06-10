"use client";
import { useEffect, useState } from "react";

interface Petal { id:number; left:number; delay:number; duration:number; size:number; }

export default function FallingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);
  useEffect(() => {
    const arr: Petal[] = [];
    for (let i = 0; i < 18; i++) {
      arr.push({ id:i, left:Math.random()*100, delay:Math.random()*10, duration:5+Math.random()*7, size:20+Math.random()*24 });
    }
    setPetals(arr);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {petals.map((p) => (
        <div key={p.id} className="absolute falling-petal"
          style={{ left:`${p.left}%`, animationDelay:`${p.delay}s`, animationDuration:`${p.duration}s`, width:p.size, height:p.size }}>
          <img src="https://i.pinimg.com/736x/da/ab/3d/daab3dd1949086aa87b455a804a445f4.jpg" alt=""
            className="w-full h-full object-contain opacity-60" style={{ borderRadius:"50%", background:"transparent" }} />
        </div>
      ))}
    </div>
  );
}
