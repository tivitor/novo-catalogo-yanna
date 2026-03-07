import { Link } from 'react-router-dom';
import logoEstrelas from '@/assets/logo-estrelas.png';

const Header = () => {
  return (
    <header className="relative z-10 border-b border-border bg-background/80 backdrop-blur-sm">
      {/* Conteúdo do Header */}
      <div className="container relative flex items-center justify-center h-20 md:h-24 lg:h-28 py-4">
        <Link to="/" className="flex items-center relative z-10">
          <img 
            src={logoEstrelas} 
            alt="Estrelas Moda Feminina" 
            className="h-20 md:h-28 lg:h-32 w-auto object-contain mx-auto relative z-10 rounded-lg shadow-lg border border-[#a87a8a]"
            style={{
              filter: 'drop-shadow(0 4px 16px rgba(168, 122, 138, 0.25))',
              background: 'rgba(255,255,255,0.7)',
              padding: '8px',
            }}
          />
        </Link>
      </div>
    </header>
  );
};

export default Header;
