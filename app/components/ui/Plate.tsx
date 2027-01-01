/** A round plate of food that turns slowly. Only decoration, so screen readers skip it. */
export function Plate({ food, className = "", back = false }: { food: string; className?: string; back?: boolean }) {
  return (
    <div aria-hidden="true" className={className}>
      <img src={`/food/${food}.webp`} alt="" width={480} height={480} fetchPriority="low" className={`plate aspect-square w-full rounded-full border-[10px] border-white object-cover shadow-float md:border-[14px] ${back ? "[animation-direction:reverse]" : ""}`} />
    </div>
  );
}
