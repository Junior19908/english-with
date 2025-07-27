"use client";
import HeroSection from "@/components/HeroSection";
import { ParallaxProvider } from "react-scroll-parallax";
import CharacterCard from "@/components/CharacterCard";
import CharacterStorySection from "@/components/CharacterStorySection";
import Footer from "@/components/footer";
import ProjectDescription from "@/components/ProjectDescription";

export default function Home() {
  return (
    <ParallaxProvider>
      <main className="bg-black text-white">
        <HeroSection />

        <ProjectDescription />

        {/* Seção de Cards (galeria dos personagens) */}
        <section className="relative py-32 bg-black text-center">
          <h2 className="text-4xl font-bold mb-12">Meet the Characters</h2>
          <div className="flex flex-wrap justify-center gap-12">
            <CharacterCard
              name="Mike Bullet Johnson"
              slug="mike"
              image="/images/characters/mike.png"
              speed={-5}
              description="Um ex-mecânico de Los Angeles que fala inglês de rua com estilo único."
              tooltip="Mike é carismático e adora ensinar gírias urbanas, com um jeito descontraído e divertido."
            />
            <CharacterCard
              name="Vanessa Vee Cortez"
              slug="vanessa"
              image="/images/characters/vanessa.png"
              speed={-5}
              description="Influencer latina apaixonada por corridas e cultura pop."
              tooltip="Vee mistura inglês e espanhol (Spanglish) para ensinar expressões modernas e ligadas a estilo de vida."
            />
            <CharacterCard
              name="Tony Sharp DeLuca"
              slug="tony"
              image="/images/characters/tony.png"
              speed={-5}
              description="Um ex-mafioso nova-iorquino com inglês formal e sagaz."
              tooltip="Tony ensina inglês de negócios, expressões de negociação e frases 'afiadas'."
            />
            <CharacterCard
              name="Keisha Queen K Brown"
              slug="keisha"
              image="/images/characters/keisha.png"
              speed={-5}
              description="DJ de Atlanta que ensina inglês com rap e R&B."
              tooltip="Keisha traz gírias musicais, expressões da cultura pop e dicas de pronúncia via música."
            />
            <CharacterCard
              name="Jack Money Bags Harris"
              slug="jack"
              image="/images/characters/jack.png"
              speed={-5}
              description="Empresário luxuoso de cassinos que ama ostentar."
              tooltip="Jack ensina inglês relacionado a luxo, viagens, apostas e negócios sofisticados."
            />
          </div>
        </section>

        {/* Seções de História dos Personagens */}
        <CharacterStorySection
          characterImage="/images/characters/mike.png"
          name="Mike 'Bullet' Johnson"
          story="Mike cresceu em Los Angeles, entre gangues e corridas ilegais, mas sempre quis algo maior. Agora, ele ajuda a ensinar gírias urbanas e inglês de rua com estilo próprio."
          background="/images/miami-street-night.png"
          angle={-2}
        />
        <CharacterStorySection
          characterImage="/images/characters/vanessa.png"
          name="Vanessa 'Vee' Cortez"
          story="Vanessa é uma influencer latina apaixonada por corridas, moda e cultura pop. Ela ensina inglês de um jeito moderno, com expressões do dia a dia e muita atitude."
          background="/images/miami-street-night-2.png"
          angle={2}
        />
        <CharacterStorySection
          characterImage="/images/characters/tony.png"
          name="Tony 'Sharp' DeLuca"
          story="Tony é um ex-mafioso nova-iorquino que conhece todos os truques de negociação. Ele ensina inglês de negócios, frases afiadas e comunicação estratégica para quem quer falar com autoridade."
          background="/images/bg-miami.png"
          angle={-1}
        />
        <CharacterStorySection
          characterImage="/images/characters/keisha.png"
          name="Keisha 'Queen K' Brown"
          story="Keisha é uma DJ carismática de Atlanta que mistura inglês, música e cultura pop. Ela ensina expressões ligadas ao rap, R&B e gírias musicais com muito estilo."
          background="/images/bg-beach.png"
          angle={2}
        />
        <CharacterStorySection
          characterImage="/images/characters/jack.png"
          name="Jack 'Money Bags' Harris"
          story="Jack é um empresário luxuoso e mestre das apostas. Ele ensina inglês com foco em negócios, luxo, viagens e o mundo sofisticado dos cassinos de Miami-Bitch."
          background="/images/bg-city-night.png"
          angle={-2}
        />
        <Footer />
      </main>
    </ParallaxProvider>
  );
}
