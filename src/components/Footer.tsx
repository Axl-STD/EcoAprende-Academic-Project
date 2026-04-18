import { Leaf } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/30 py-8">
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2 font-semibold text-foreground">
          <Leaf className="w-4 h-4 text-primary" />
          EcoAprende — Educación Ambiental
        </div>
        <p>© {new Date().getFullYear()} Construido con 🌱 para el planeta.</p>
      </div>
    </footer>
  );
};

export default Footer;
