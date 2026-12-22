import Navbar from './components/Navbar';
import Main from './components/Main';
import About from './components/About';
import Education from './components/Education';
import Work from './components/Work';
import Services from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Certificate from './components/Certificate';
import Contact from './components/Contact';

function App() {
  return (
    <>
      {/* Orange side rails */}
      <div className="pointer-events-none fixed inset-y-0 left-0 z-30 w-3 bg-brand md:w-16" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-y-0 right-0 z-30 w-3 bg-brand md:w-16" aria-hidden="true" />
      <Navbar />
      <main className="mx-3 overflow-x-clip md:mx-16">
        <Main />
        <About />
        <Education />
        <Work />
        <Services />
        <Experience />
        <Skills />
        <Certificate />
        <Contact />
      </main>
    </>
  );
}

export default App;
