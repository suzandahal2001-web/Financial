import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Project from './components/Project';
import Skills from './components/Skills';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0B0F19] text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Project />
        <Skills />
        <Education />
        <Certifications />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
