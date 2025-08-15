import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ContactForm from '../components/ContactForm';
import CookieConsent from '../components/CookieConsent';

const ContactPage = () => {
  return (
    <div>
      <Header />
      <main className="flex flex-col items-center justify-center min-h-screen bg-offWhite">
        <h1 className="text-3xl font-display mb-6">Kontaktieren Sie uns</h1>
        <p className="text-ink mb-8">Wir freuen uns auf Ihre Anfrage!</p>
        <ContactForm />
      </main>
      <Footer />
      <CookieConsent />
    </div>
  );
};

export default ContactPage;