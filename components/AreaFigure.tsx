import Image from "next/image";
import ResearchArt from "@/components/ResearchArt";
import type { ResearchArea } from "@/lib/types";

/** The area's figure: its image if set in research.yml, else the placeholder illustration. */
export default function AreaFigure({
  area,
  sizes,
  className = "",
  hover = false,
}: {
  area: ResearchArea;
  sizes: string;
  className?: string;
  hover?: boolean;
}) {
  const zoom = hover ? "transition-transform duration-500 group-hover:scale-[1.04]" : "";
  return (
    <div className={`relative overflow-hidden bg-surface ${className}`}>
      {area.image ? (
        <Image src={area.image} alt={area.title} fill sizes={sizes} className={`object-cover ${zoom}`} />
      ) : (
        <ResearchArt art={area.art} className={`absolute inset-0 h-full w-full p-4 ${zoom}`} />
      )}
    </div>
  );
}
