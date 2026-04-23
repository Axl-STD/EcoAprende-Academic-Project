import { Leaf } from "lucide-react";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#contenido", label: "Contenido" },
  { href: "#estadisticas", label: "Estadísticas" },
  { href: "#quizzes", label: "Quizzes" },
];

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-background/70 backdrop-blur-lg border-b border-border/50">
      <nav className="container flex items-center justify-between h-16">
        <a href="#inicio" className="flex items-center gap-2 font-bold text-lg text-primary">
          <span className="w-9 h-9 rounded-full gradient-nature flex items-center justify-center shadow-soft">
            <Leaf className="w-5 h-5 text-primary-foreground" />
          </span>
          EcoAprende
        </a>
        <ul className="flex items-center gap-1 sm:gap-2">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="px-3 py-2 text-sm font-semibold text-foreground/80 hover:text-primary rounded-md hover:bg-muted transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
