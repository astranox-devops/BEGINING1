import DotGrid from './components/DotGrid';
import './App.css';

function App() {
  return (
    <main className="hero">
      <div className="background">
  <DotGrid
  dotSize={3}
  gap={24}
  baseColor="#989595"
  activeColor="#15ccff"
  proximity={150}
  strength={1}
  tension={0.7}
  bounce={0.8}
  swell={0.8}
  stretch={0.5}
  glow={1}
  fade={0.2}
  opacity={0.8}
  mouseInteraction={true}
  clickShock={true}
/>
</div>
      <nav className="navbar">
        <div className="logo">ASTRANOX-DEVOPS</div>

        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero-content">
        <p className="eyebrow">SOFTWARE · SYSTEMS · AUTOMATION</p>

        <h1>
          Engineering solutions
          <br />
          for real-world problems.
        </h1>

        <p className="description">
          We build digital experiences, practical software systems
          and intelligent workflows.
        </p>

        <button>Explore our work</button>
      </section>
    </main>
  );
}

export default App;