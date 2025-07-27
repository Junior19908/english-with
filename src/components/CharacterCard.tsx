"use client";
import Image from "next/image";
import { Parallax } from "react-scroll-parallax";
import Link from "next/link";

interface CharacterCardProps {
  name: string;
  image: string;
  speed?: number;
  slug: string;
  description: string;
  tooltip: string;
}

export default function CharacterCard({
  name,
  image,
  speed = -5,
  slug,
  description,
  tooltip,
}: CharacterCardProps) {
  return (
    <Parallax speed={speed}>
      <Link href={`/characters/${slug}`} className="relative flex flex-col items-center group">
        <div className="relative w-64 h-96 transition-transform duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_25px_rgba(255,0,128,0.7)]">
          <Image
            src={image}
            alt={name}
            fill
            className="object-contain rounded-lg drop-shadow-[0_5px_20px_rgba(0,0,0,0.7)]"
          />
        </div>
        <span className="mt-4 text-lg font-semibold text-gray-200 group-hover:text-pink-400 transition-colors">
          {name}
        </span>
        <p className="mt-2 text-sm text-gray-400 max-w-xs px-2 text-center">
          {description}
        </p>
      </Link>
    </Parallax>
  );
}
