import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Services from '../components/Services';

const ServicesPage: React.FC = () => {
  return (
    <div>
      <Header />
      <main>
        <h1 className="text-4xl font-bold text-center my-8">Unsere Dienstleistungen</h1>
        <Services />
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;