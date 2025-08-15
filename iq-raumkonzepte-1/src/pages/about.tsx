import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const About: React.FC = () => {
  return (
    <div>
      <Header />
      <main className="container mx-auto p-4">
        <h1 className="text-4xl font-display mb-4">Über uns</h1>
        <p className="text-ink mb-4">
          IQ Raumkonzepte ist ein führendes Unternehmen in der CNC-Fertigung. 
          Wir bieten maßgeschneiderte Lösungen für Ihre Projekte, von der Planung bis zur Produktion.
        </p>
        <h2 className="text-2xl font-display mb-2">Unsere Mission</h2>
        <p className="text-ink mb-4">
          Unsere Mission ist es, höchste Präzision und Qualität in jedem Projekt zu gewährleisten. 
          Wir arbeiten eng mit unseren Kunden zusammen, um ihre Visionen in die Realität umzusetzen.
        </p>
        <h2 className="text-2xl font-display mb-2">Unser Team</h2>
        <p className="text-ink mb-4">
          Unser Team besteht aus erfahrenen Fachleuten, die sich leidenschaftlich für ihre Arbeit einsetzen. 
          Wir kombinieren technisches Know-how mit kreativen Lösungen, um die besten Ergebnisse zu erzielen.
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default About;