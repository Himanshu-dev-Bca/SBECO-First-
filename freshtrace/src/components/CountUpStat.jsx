import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CountUpStat({
  endValue,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 2,
  label,
  sublabel,
  accent = 'blue', // 'blue' | 'twilight' | 'gold'
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const elementRef = useRef(null);
  const countObj = useRef({ value: 0 });

  useEffect(() => {
    if (!elementRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: elementRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(countObj.current, {
            value: endValue,
            duration: duration,
            ease: 'power3.out',
            onUpdate: () => {
              setDisplayValue(countObj.current.value.toFixed(decimals));
            },
          });
        },
      });
    }, elementRef);

    return () => ctx.revert();
  }, [endValue, duration, decimals]);

  const accentColors = {
    blue: 'text-[#4db2ff]',
    twilight: 'text-[#bc490b]',
    gold: 'text-[#d4b483]',
  };

  return (
    <div ref={elementRef} className="flex flex-col">
      <div className="flex items-baseline gap-1 font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
        {prefix && <span className={accentColors[accent]}>{prefix}</span>}
        <span className="text-[#f0f4f8]">{displayValue}</span>
        {suffix && <span className={accentColors[accent]}>{suffix}</span>}
      </div>
      <p className="mt-3 text-base sm:text-lg font-medium text-[#f0f4f8]">{label}</p>
      {sublabel && <p className="mt-1 text-xs sm:text-sm text-[#94a3b8] leading-relaxed">{sublabel}</p>}
    </div>
  );
}
