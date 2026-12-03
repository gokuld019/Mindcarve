export default function ServiceCard({
  service,
  fxEnabled,
  isLanded,
  isFlashing,
  isHighlighted,
  onRegisterCard,
  onRegisterSlot,
}) {
  const borderClass = isFlashing
    ? "border-[#FEED01]/55 shadow-[0_0_0_1px_rgba(254,237,1,0.12),0_20px_60px_-20px_rgba(254,237,1,0.18)]"
    : isHighlighted
      ? "border-[#FEED01]/45"
      : isLanded
        ? "border-[#333333]"
        : "border-[#262626]";

  const iconClass = isLanded
    ? "opacity-100 animate-[land_0.7s_cubic-bezier(0.2,0.9,0.25,1)]"
    : fxEnabled
      ? "opacity-0"
      : "opacity-100";

  return (
    <article
      data-s={service.id}
      ref={(el) => onRegisterCard(service.id, el)}
      className={`relative flex aspect-[316/460] flex-col items-center justify-between overflow-visible rounded-[24px] border-[1.5px] bg-[#1A1A1A] px-[14px] pb-[clamp(26px,2.6vw,42px)] pt-[clamp(22px,2.3vw,38px)] transition-[border-color,box-shadow,background-color] duration-500 max-[720px]:rounded-[18px] ${borderClass}`}
    >
      <h3 className="text-center text-[clamp(14px,1.05vw,18px)] font-medium tracking-[0.005em] text-[#FEED01]">
        {service.title}
      </h3>

      <div
        ref={(el) => onRegisterSlot(service.id, el)}
        className="relative aspect-square w-[68%]"
      >
        {/* Ground shadow under stone icon */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-[4%] left-1/2 h-[16%] w-[78%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(0,0,0,0.65),transparent_70%)] transition-opacity duration-400 ${
            !fxEnabled || isLanded ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Yellow ambient glow on flash / highlight */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(254,237,1,0.13),transparent_60%)] transition-opacity duration-[800ms] ${
            isFlashing || isHighlighted ? "opacity-100" : "opacity-0"
          }`}
        />

        <img
          src={service.iconSrc}
          alt={service.iconAlt}
          className={`absolute inset-0 block h-full w-full max-w-none drop-shadow-[0_16px_18px_rgba(0,0,0,0.7)] ${iconClass}`}
        />
      </div>

      <p className="text-center text-[clamp(12px,0.88vw,15px)] font-normal leading-[1.35] text-[#f0f0f0]">
        {service.description}
      </p>
    </article>
  );
}
