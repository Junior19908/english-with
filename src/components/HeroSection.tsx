"use client";
import Image from "next/image";
import { Parallax } from "react-scroll-parallax";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Miami */}
      <Image
        src="/images/bg-miami.jpg"
        alt="Miami Background"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay escuro para dar contraste no topo */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Logo */}
      <div className="relative z-10 flex justify-center pt-12">
        <Image
          src="/images/logo.png"
          alt="English With Logo"
          width={360}
          height={120}
          className="drop-shadow-[0_5px_20px_rgba(0,0,0,0.7)]"
        />
      </div>

      {/* Texto Parallax */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
        <Parallax speed={90}>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4">
            Welcome to <span className="text-pink-400">English With</span>
          </h1>
        </Parallax>

        <Parallax speed={-15}>
          <p className="max-w-2xl text-4xl md:text-xl text-gray-200 px-4">
                Aprenda inglês de forma divertida, com missões e personagens
                inspirados no universo de MIAMI BITCH.
          </p>
        </Parallax>
      </div>
    </section>
  );
}
