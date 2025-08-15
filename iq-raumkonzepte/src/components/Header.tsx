import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-glassBg backdrop-blur-md p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/">
          <Image src="/assets/logo-lockup.svg" alt="IQ Raumkonzepte Logo" width={150} height={50} />
        </Link>
        <nav className="flex space-x-4">
          <Link href="/" className="text-ink hover:text-accent">Home</Link>
          <Link href="/about" className="text-ink hover:text-accent">About</Link>
          <Link href="/services" className="text-ink hover:text-accent">Services</Link>
          <Link href="/projects" className="text-ink hover:text-accent">Projects</Link>
          <Link href="/contact" className="text-ink hover:text-accent">Contact</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;