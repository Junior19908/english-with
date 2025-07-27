import Image from "next/image";
import Link from "next/link";

interface CharacterData {
  name: string;
  image: string;
  bio: string;
  traits: string[];
  quotes: string[];
}

const characters: Record<string, CharacterData> = {
  mike: {
    name: "Mike Bullet Johnson",
    image: "/images/characters/mike.png",
    bio: "Mike Johnson, mais conhecido como “Bullet”, nasceu em um bairro conturbado de Los Angeles, onde as sirenes e o som de pneus derrapando eram parte da trilha sonora diária. Cresceu cercado por gangues e corridas ilegais, mas desde cedo mostrava um talento especial para se comunicar. Tinha o dom de conquistar respeito com poucas palavras – frases diretas, carregadas de gírias de rua e uma confiança inabalável. Aos 20 anos, Mike se envolveu em corridas clandestinas, tornando-se um dos nomes mais conhecidos do submundo das ruas de LA. Ele não era apenas veloz no volante; sua língua afiada o fez se destacar como líder, articulando estratégias com uma mistura única de inglês “street” e expressões que viraram marca registrada entre seus amigos. Cansado da vida perigosa, Mike decidiu mudar de rumo quando um de seus parceiros de corrida foi preso. Ele pegou tudo o que aprendeu nas ruas – gírias, expressões autênticas e um inglês direto – e transformou em um jeito descontraído de ensinar. Agora, em Miami-Bitch, ele quer mostrar para todo mundo que aprender inglês pode ser tão eletrizante quanto uma corrida noturna na Ocean Drive.",
    traits: [
      "Fala devagar e marcante, sempre com uma gíria na ponta da língua.",
      "Adora usar expressões como: “What’s up, homie?”, “You feel me?”, e “Stay sharp.”",
      "Vive de óculos escuros e boné virado para trás, mesmo à noite.",
      "Costuma dar uma risada curta e confiante após frases de impacto."
    ],
    quotes: [
      "No one learns on the sidewalk – you gotta hit the street to learn real English.",
      "Talk like you own the place – confidence is half the language.",
      "Street English is fast, sharp, and all about attitude."
    ],
  },
  // Adicione outros personagens...
};

export default function CharacterPage({ params }: { params: { slug: string } }) {
  const character = characters[params.slug];

  if (!character) {
    return <p className="text-center mt-20 text-white">Personagem não encontrado.</p>;
  }

  return (
    <main className="relative min-h-screen text-white">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/character-bg.png"  // coloque aqui uma imagem de fundo
          alt="Background"
          fill
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/90"></div>
      </div>

      {/* Botão de Voltar */}
      <div className="absolute top-6 left-6 z-10">
        <Link
          href="/"
          className="px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-md text-sm font-semibold transition"
        >
          ← Voltar
        </Link>
      </div>

      {/* Conteúdo */}
      <div className="flex flex-col items-center pt-20 px-6">
        <Image
          src={character.image}
          alt={character.name}
          width={350}
          height={500}
          className="drop-shadow-[0_0_25px_rgba(255,0,128,0.7)]"
        />
        <h1 className="text-4xl mt-8 text-pink-400 font-bold">{character.name}</h1>
        <p className="mt-6 max-w-2xl text-center text-gray-200">{character.bio}</p>

        {/* Trejeitos */}
        <section className="mt-10 max-w-2xl text-left">
          <h2 className="text-2xl font-semibold text-pink-300 mb-4">Trejeitos</h2>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            {character.traits.map((trait, index) => (
              <li key={index}>{trait}</li>
            ))}
          </ul>
        </section>

        {/* Frases */}
        <section className="mt-10 max-w-2xl text-left">
          <h2 className="text-2xl font-semibold text-pink-300 mb-4">Frases Marcantes</h2>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            {character.quotes.map((quote, index) => (
              <li key={index}>"{quote}"</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
