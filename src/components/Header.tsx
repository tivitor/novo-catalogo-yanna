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
            className="h-16 md:h-20 lg:h-24 w-auto object-contain relative z-10"
            style={{
              filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.15))',
            }}
          />
        </Link>
      </div>
    </header>
  );
};

export default Header;
