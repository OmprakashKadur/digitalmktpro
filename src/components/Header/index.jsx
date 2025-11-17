import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';
import Button from '../Button';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 glass-effect border-b border-slate-800">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <Zap className="text-teal-400" size={28} />
          <span className="gradient-text">Outcome Lab</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <a href="/#campaign-studio" className="text-slate-300 hover:text-white transition-colors">
            Campaign Studio
          </a>
          <a href="/#packages" className="text-slate-300 hover:text-white transition-colors">
            Packages
          </a>
          <a href="/#case-studies" className="text-slate-300 hover:text-white transition-colors">
            Case Studies
          </a>
        </div>

        <Button size="sm">Book a Call</Button>
      </nav>
    </header>
  );
}
