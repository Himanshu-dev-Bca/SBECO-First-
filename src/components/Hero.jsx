export default function Hero({ label, title, subtitle, children, image, imageBlend = 'dark' }) {
  const isLightImageBlend = imageBlend === 'light';

  return (
    <section className="bg-black text-white relative overflow-hidden flex flex-col justify-center min-h-[400px]">
      {/* Background Image with seamless gradient blend into bg-black (#111827) */}
      {image && (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 w-full md:w-[75%] lg:w-[65%] h-full right-0 ml-auto">
            <img
              src={image}
              alt="Industrial background"
              className={`w-full h-full object-cover object-[center_30%] ${
                isLightImageBlend ? 'opacity-80' : 'opacity-50'
              }`}
            />
            {/* Left edge — primary feather into the bg-black color */}
            <div className={`absolute inset-0 ${
              isLightImageBlend
                ? 'bg-gradient-to-r from-[#111827] via-[#111827]/60 to-transparent'
                : 'bg-gradient-to-r from-[#111827] via-[#111827]/80 to-[#111827]/10'
            }`} />
            {/* Top edge */}
            <div className={`absolute inset-0 ${
              isLightImageBlend
                ? 'bg-gradient-to-b from-[#111827]/40 via-transparent to-transparent'
                : 'bg-gradient-to-b from-[#111827]/70 via-transparent to-[#111827]/20'
            }`} />
            {/* Bottom edge */}
            <div className={`absolute inset-0 ${
              isLightImageBlend
                ? 'bg-gradient-to-t from-[#111827]/50 via-transparent to-transparent'
                : 'bg-gradient-to-t from-[#111827] via-[#111827]/30 to-transparent'
            }`} />
            {/* Right edge — gentle fade so the image doesn't have a hard cut */}
            <div className="absolute inset-0 bg-gradient-to-l from-[#111827]/30 via-transparent to-transparent" />
            {/* Overall color tint to unify the image with the background */}
            <div className="absolute inset-0 bg-[#111827]/25" />
            {/* Subtle warm accent glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/8 via-transparent to-amber-500/3 mix-blend-screen" />
          </div>
        </div>
      )}
      
      {/* Default Subtle Gradient if no image */}
      {!image && (
        <div className="absolute top-0 right-0 w-[45%] h-full bg-gradient-to-br from-transparent via-transparent to-white/[0.03] z-0" />
      )}

      {/* Content */}
      <div className="px-8 md:px-12 pt-16 md:pt-24 pb-14 md:pb-20 relative z-10 w-full animate-fade-up">
        {label && (
          <div className="text-[10px] tracking-[.2em] uppercase text-muted mb-3.5">
            {label}
          </div>
        )}
        <h1 className="text-4xl md:text-[52px] font-extrabold tracking-[.02em] uppercase leading-[1.05] mb-4 max-w-[700px]">
          {title}
        </h1>
        {subtitle && (
          <p className="text-[15px] text-muted max-w-[540px] leading-[1.7] mb-8">
            {subtitle}
          </p>
        )}
        {children && <div>{children}</div>}
      </div>
    </section>
  );
}
