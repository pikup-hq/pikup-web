type PhoneProps = { src: string; alt: string; className?: string; eager?: boolean };

/** A phone frame around a real screenshot of the app. `className` sets its width and place. */
export function Phone({ src, alt, className = "", eager = false }: PhoneProps) {
  return (
    <div className={className}>
      <div className="relative rounded-[15.5%/7.2%] bg-navy p-[2.8%] shadow-[0_30px_60px_-20px_rgb(25_28_47/0.35)] ring-1 ring-white/15 ring-inset">
        <img
          src={src}
          alt={alt}
          width={660}
          height={1431}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className="block h-auto w-full rounded-[13.5%/6.2%] bg-mist"
        />
        <span aria-hidden="true" className="absolute top-[3%] left-1/2 h-[2.9%] w-[29%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}
