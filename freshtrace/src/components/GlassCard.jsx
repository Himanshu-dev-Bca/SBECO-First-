import React, { useRef, useState } from 'react';

export default function GlassCard({
  children,
  className = '',
  enableTilt = false,
  glowColor = 'blue', // 'blue' | 'twilight' | 'gold'
  ...props
}) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({});

  const glowStyles = {
    blue: 'hover:border-[#4db2ff]/40 hover:shadow-[0_12px_40px_-8px_rgba(77,178,255,0.18)]',
    twilight: 'hover:border-[#bc490b]/45 hover:shadow-[0_12px_40px_-8px_rgba(188,73,11,0.22)]',
    gold: 'hover:border-[#d4b483]/45 hover:shadow-[0_12px_40px_-8px_rgba(212,180,131,0.22)]',
  };

  const handleMouseMove = (e) => {
    if (!enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`,
      transition: 'transform 0.1s ease-out',
    });
  };

  const handleMouseLeave = () => {
    if (!enableTilt) return;
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.4s ease-out',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className={`relative rounded-2xl bg-[#090d16]/70 backdrop-blur-xl border border-[#4db2ff]/15 p-6 md:p-8 transition-all duration-300 ${glowStyles[glowColor]} ${className}`}
      {...props}
    >
      {/* Subtle top reflection line */}
      <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#4db2ff]/25 to-transparent pointer-events-none" />
      {children}
    </div>
  );
}
