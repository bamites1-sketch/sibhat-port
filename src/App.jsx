import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Hobbies from './components/Hobbies';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Particles from './components/Particles';

export default function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen">
        <Particles />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Hobbies />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
