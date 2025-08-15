import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-offWhite text-ink py-6">
      <div className="container mx-auto text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} IQ Raumkonzepte. Alle Rechte vorbehalten.
        </p>
        <div className="mt-4">
          <a href="/impressum" className="text-muted hover:text-accent">Impressum</a>
          <span className="mx-2">|</span>
          <a href="/datenschutz" className="text-muted hover:text-accent">Datenschutz</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;