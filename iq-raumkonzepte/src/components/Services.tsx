import React from 'react';

const Services = () => {
  return (
    <section className="py-16 bg-offWhite">
      <div className="container mx-auto">
        <h2 className="text-3xl font-display text-ink text-center mb-8">Unsere Dienstleistungen</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105">
            <h3 className="text-xl font-semibold text-ink">CNC-Fertigung</h3>
            <p className="text-muted mt-2">Präzise CNC-Bearbeitung für Ihre Projekte.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105">
            <h3 className="text-xl font-semibold text-ink">Prototypenbau</h3>
            <p className="text-muted mt-2">Schnelle Erstellung von Prototypen für Ihre Ideen.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105">
            <h3 className="text-xl font-semibold text-ink">Serienproduktion</h3>
            <p className="text-muted mt-2">Effiziente Serienproduktion für große Aufträge.</p>
          </div>
          {/* TODO: Add more services as needed */}
        </div>
      </div>
    </section>
  );
};

export default Services;