import Head from 'next/head';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import ProjectsGrid from '../components/ProjectsGrid';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <Head>
        <title>IQ Raumkonzepte</title>
        <meta name="description" content="IQ Raumkonzepte - CNC-Fertigung für individuelle Raumkonzepte." />
        <link rel="icon" href="/assets/logo-icon.svg" />
      </Head>
      <Header />
      <main>
        <Hero />
        <Services />
        <ProjectsGrid />
      </main>
      <Footer />
    </>
  );
};

export default Home;