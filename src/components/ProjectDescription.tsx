export default function ProjectDescription() {
  return (
    <section className="bg-black py-16 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-pink-400 mb-6">
          Sobre o Projeto
        </h2>
        <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
          <span className="text-pink-300 font-semibold">English With</span> é um
          projeto interativo e divertido para aprender inglês com temas e
          personagens inspirados na vibe <span className="italic">Miami-Bitch</span>,
          unindo cultura pop, cenários vibrantes e tecnologia moderna.  
          Nosso objetivo é tornar o aprendizado do inglês tão emocionante quanto 
          explorar um jogo cheio de aventuras e histórias cativantes.
        </p>
        <p className="text-lg md:text-xl text-gray-300 mt-4 leading-relaxed">
          O projeto foi desenvolvido por{" "}
          <span className="text-pink-300 font-semibold">
            Carlos José de Souza Brito Júnior
          </span>, criador da <span className="text-pink-300">SkySinc</span>, com foco em 
          performance, design moderno e tecnologias como{" "}
          <span className="text-pink-300">Next.js, TailwindCSS, e Firebase</span>.
        </p>
      </div>
    </section>
  );
}
