import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="relative z-10 border-b border-border bg-background/80 backdrop-blur-sm">
      {/* Conteúdo do Header */}
      <div className="container relative flex items-center justify-center h-20 md:h-24 lg:h-28 py-4">
        <Link to="/" className="flex items-center relative z-10">
          {/* Logo removida */}
        </Link>
      </div>
    </header>
  );
};

export default Header;
