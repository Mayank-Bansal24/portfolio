import Header from './components/Header';
import Hero from './components/Hero';
import Work from './components/Work';
import Projects from './components/Projects';
import Background from './components/Background';
import Contact from './components/Contact';
import './App.css';

export default function App() {
  return (
    <>
      <a href="#work" className="skip-link">Skip to work</a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Projects />
        <Background />
      </main>
      <Contact />
    </>
  );
}
