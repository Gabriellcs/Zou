import { Link } from 'react-router-dom';
import { PawPrint, Milk, DollarSign, Tag } from 'lucide-react';
import AnimalsIcon from '../imagens/AnimalsIcon';

export default function Home() {
  const cards = [
    {
      title: 'Animais',
      icon: PawPrint,
      link: '/animals',
      color: 'emerald',
    },
    {
      title: 'Produção',
      icon: Milk,
      link: '/production',
      color: 'blue',
    },
    {
      title: 'Lucro',
      icon: DollarSign,
      link: '/profit',
      color: 'yellow',
    },
    {
      title: 'Gastos',
      icon: Tag,
      link: '/expenses',
      color: 'red',
    },
  ];

  const colorStyles = {
    emerald: 'bg-emerald-500/10 border-emerald-500/30 hover:bg-emerald-500/20',
    blue: 'bg-blue-500/10 border-blue-500/30 hover:bg-blue-500/20',
    yellow: 'bg-yellow-500/10 border-yellow-500/30 hover:bg-yellow-500/20',
    red: 'bg-red-500/10 border-red-500/30 hover:bg-red-500/20',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white flex flex-col items-center p-10">
      {/* Logo / Título */}
      <h1 className="text-5xl font-bold mb-16 tracking-wide">ZOU</h1>

      {/* Grid 2x2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 w-full max-w-4xl">
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <Link
              key={index}
              to={card.link}
              className={`
                group
                border rounded-2xl p-10
                flex flex-col items-center justify-center
                backdrop-blur-sm
                hover:scale-105 transition-all duration-300
                shadow-lg
                ${colorStyles[card.color]}
              `}
            >
              {/* ÍCONE PADRONIZADO */}
              <div className="w-20 h-20 mb-6 flex items-center justify-center">
                <Icon className="w-full h-full text-zinc-300 group-hover:text-white transition-colors duration-300" />
              </div>

              {/* Título */}
              <span className="text-2xl font-semibold tracking-wide">
                {card.title}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
