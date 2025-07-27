import { Phone, Mail, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-pink-500 text-gray-300 py-8">
      <div className="container mx-auto px-4 text-center space-y-4">
        <h2 className="text-xl md:text-2xl font-bold text-pink-400">
          English With - SkySinc
        </h2>

        <p className="text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Desenvolvido por{" "}
          <span className="text-pink-300 font-semibold">
            Carlos José de Souza Brito Júnior
          </span>, fundador da{" "}
          <span className="text-pink-300">SkySinc</span>.  
          Este projeto foi criado como parte do meu portfólio, unindo tecnologia
          e criatividade para aprendizado de inglês de forma divertida.
        </p>

        {/* Contatos com Ícones */}
        <div className="flex justify-center gap-6 mt-4 text-sm md:text-base">
          <a
            href="tel:+5582999623274"
            className="flex items-center gap-2 hover:text-pink-400 transition"
          >
            <Phone className="w-5 h-5" /> +55 (82) 9 9962-3274
          </a>
          <a
            href="mailto:carlos@skysinc.com"
            className="flex items-center gap-2 hover:text-pink-400 transition"
          >
            <Mail className="w-5 h-5" /> carlos@skysinc.com
          </a>
        </div>

        {/* Redes Sociais */}
        <div className="flex justify-center gap-6 mt-4">
          <a
            href="www.linkedin.com/in/carlos-júnior-95996721b" // seu LinkedIn
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400 transition"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href="https://github.com/seuusuario" // seu GitHub
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400 transition"
          >
            <Github className="w-6 h-6" />
          </a>
        </div>

        <p className="text-xs text-gray-500 mt-6">
          &copy; {new Date().getFullYear()} SkySinc. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
