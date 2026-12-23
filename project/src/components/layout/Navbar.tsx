import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navLinks } from '@/config/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navigation">
      <a className="wordmark" href="#home" onClick={() => setOpen(false)} aria-label="Claudia Pauzano, home">cp<span>.</span></a>
      <button className="menu-toggle" type="button" aria-label={open ? 'Chiudi menu' : 'Apri menu'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav id="site-navigation" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Navigazione principale">
        {navLinks.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}{link.href === '#contatti' && <ArrowUpRight size={14}/>}</a>)}
      </nav>
    </header>
  );
}
