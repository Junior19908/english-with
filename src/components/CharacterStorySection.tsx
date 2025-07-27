import Image from "next/image";
import { useState } from "react";

interface CharacterStoryProps {
  characterImage: string;
  name: string;
  story: string;
  background: string;
  angle?: number; // Ângulo inicial
}

export default function CharacterStorySection({
  characterImage,
  name,
  story,
  background,
  angle = 0,
}: CharacterStoryProps) {
  const [hover, setHover] = useState(false);

  return (
    <section className="relative flex flex-col md:flex-row items-center justify-between h-[110vh] bg-black">
      {/* Lado Esquerdo: Personagem + História */}
      <div
        className="w-full md:w-[55%] flex flex-col items-center md:items-start justify-center px-12 text-center md:text-left"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div
          className="bg-black/50 p-8 rounded-xl shadow-lg transition-transform duration-500"
          style={{
            transform: hover ? "rotate(0deg)" : `rotate(${angle}deg)`,
          }}
        >
          <Image
            src={characterImage}
            alt={name}
            width={400}
            height={550}
            className="drop-shadow-[0_0_30px_rgba(255,0,128,0.8)] rounded-lg mx-auto"
          />
          <h3 className="mt-6 text-4xl md:text-5xl font-bold text-pink-400">{name}</h3>
          <p className="mt-6 text-base md:text-lg text-gray-300 max-w-xl leading-relaxed">
            {story}
          </p>
        </div>
      </div>

      {/* Lado Direito: Imagem inclinada */}
      <div className="relative w-full md:w-[55%] h-[60vh] md:h-full">
        <div className="absolute inset-0 clip-diagonal">
          <Image
            src={background}
            alt="Background"
            fill
            className="object-cover scale-110 md:scale-125"
          />
        </div>
      </div>
    </section>
  );
}
