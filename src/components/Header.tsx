import Link from 'next/link';
import { Button } from './ui/button';
import { Menu } from 'lucide-react';

const Header = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-30 p-4 md:p-6">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/">
          <span className="font-heading text-3xl text-white">Vana Estate</span>
        </Link>
        <nav className="hidden md:flex gap-8 items-center">
          <Link href="#villas" className="text-white hover:text-terracotta transition-colors">The Villas</Link>
          <Link href="#amenities" className="text-white hover:text-terracotta transition-colors">Amenities</Link>
          <Link href="#map" className="text-white hover:text-terracotta transition-colors">Master Plan</Link>
          <Link href="#contact" className="text-white hover:text-terracotta transition-colors">Contact</Link>
        </nav>
        <Button variant="ghost" className="md:hidden text-white">
          <Menu />
        </Button>
      </div>
    </header>
  );
};

export default Header;
