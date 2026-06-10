"use client";

export default function MarqueePromo() {
  const promoText = "25% OFF . FIRST SIP FREE . STUDY BUDDY BUNDLE . WEEKEND BRUNCH DEAL . WOMEN IN TECH DAY . ";
  const repeated = promoText.repeat(6);

  return (
    <div className="bg-pink-main py-3 overflow-hidden whitespace-nowrap">
      <div className="marquee-track">
        <span className="text-white text-sm font-bold tracking-widest">
          {repeated}
        </span>
      </div>
    </div>
  );
}
