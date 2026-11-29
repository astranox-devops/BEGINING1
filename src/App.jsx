import PixelCard from './components/PixelCard';
import GooeyNav from './components/GooeyNav';
import DitherVeil from './components/DitherVeil';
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

        <nav className="navbar">
  <div className="logo">ASTRANOX</div>

 <div
  onClickCapture={(e) => {
    const link = e.target.closest('a[href^="#"]');

    if (!link) return;

    e.preventDefault();

    const target = link.getAttribute('href');

    setTimeout(() => {
      document.querySelector(target)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 500);
  }}
>
  <GooeyNav
    items={[
      { label: 'Services', href: '#services' },
      { label: 'Projects', href: '#projects' },
      { label: 'Contact', href: '#contact' }
    ]}
    initialActiveIndex={0}
    animationTime={600}
    particleCount={15}
    colors={['#5599ff', '#8ab4ff', '#3478f6']}
    timeVariance={300}
    theme="dark"
    color="#8ab4ff"
    size="md"
    gooeyness={0.5}
    hoverEffect={true}
  />
</div>
</nav>
      </nav>

      <div className="hero-layout">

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

  <div className="hero-visual">
  <DitherVeil
    src="https://png.pngtree.com/png-vector/20260624/ourmid/pngtree-volcanic-magma-lava-skull-with-cracking-stone-textures-png-image_19579204.webp"
    fit="fill"
    pattern="flow"
    pixelSize={3}
    levels={5}
    palette="rainbow"
    inkColor="transparent"
    contrast={1.2}
    brightness={0.7}
    revealRadius={200}
    softness={0.65}
    linger={1}
    rim={0}
    wander={false}
    clickBurst={true}
  />
</div>

</div>
      <section className="services-section" id="services">
  <section className="services-section" id="services">
  <div className="section-heading">
    <p className="eyebrow">WHAT WE DO</p>
    <h2>Technology built around problems.</h2>
    <p>
      We combine engineering, creativity and practical thinking
      to build useful digital solutions.
    </p>
  </div>

  <div className="services-grid">

    <PixelCard
      variant="blue"
      theme="dark"
      trigger="hover"
      pixelSize={3}
      gap={7}
      speed={35}
      glow={0.5}
      radius={16}
    >
      <div className="pixel-card-content">
        <span className="pixel-card-label">01 / ENGINEERING</span>
        <div className="pixel-card-preview">CODE → PRODUCT</div>
        <div className="pixel-card-details">
          <h3>Software Development</h3>
          <p>
            Building reliable software, applications and systems
            designed to solve practical problems.
          </p>
        </div>
      </div>
    </PixelCard>

    <PixelCard
      variant="blue"
      theme="dark"
      trigger="hover"
      pixelSize={3}
      gap={7}
      speed={35}
      glow={0.5}
      radius={16}
    >
      <div className="pixel-card-content">
        <span className="pixel-card-label">02 / EFFICIENCY</span>
        <div className="pixel-card-preview">FLOW → AUTOMATE</div>
        <div className="pixel-card-details">
          <h3>Workflow Automation</h3>
          <p>
            Reducing repetitive work through structured,
            efficient and automated workflows.
          </p>
        </div>
      </div>
    </PixelCard>

    <PixelCard
      variant="blue"
      theme="dark"
      trigger="hover"
      pixelSize={3}
      gap={7}
      speed={35}
      glow={0.5}
      radius={16}
    >
      <div className="pixel-card-content">
        <span className="pixel-card-label">03 / INTELLIGENCE</span>
        <div className="pixel-card-preview">DATA → INSIGHT</div>
        <div className="pixel-card-details">
          <h3>Intelligent Systems</h3>
          <p>
            Exploring data-driven tools and intelligent systems
            that support better decisions.
          </p>
        </div>
      </div>
    </PixelCard>

    <PixelCard
      variant="blue"
      theme="dark"
      trigger="hover"
      pixelSize={3}
      gap={7}
      speed={35}
      glow={0.5}
      radius={16}
    >
      <div className="pixel-card-content">
        <span className="pixel-card-label">04 / EXPERIENCE</span>
        <div className="pixel-card-preview">DESIGN × INTERACTION</div>
        <div className="pixel-card-details">
          <h3>Digital Experiences</h3>
          <p>
            Creating intuitive interfaces and engaging
            digital experiences with purpose.
          </p>
        </div>
      </div>
    </PixelCard>

  </div>
</section>
</section>
{/* PROJECTS SECTION */}
<section className="projects-section" id="projects">
  <div className="section-heading">
    <p className="eyebrow">SELECTED WORK</p>
    <h2>Ideas turned into digital experiences.</h2>
    <p>
      A collection of projects, experiments and systems
      built around solving practical problems.
    </p>
  </div>

  <div className="projects-grid">

  <PixelCard
    variant="blue"
    theme="dark"
    trigger="hover"
    pixelSize={3}
    gap={7}
    speed={35}
    colors={['#5599ff', '#3478f6', '#8ab4ff']}
    glowColor="#5599ff"
    glow={0.5}
    radius={16}
    intro={true}
  >
    <div className="pixel-card-content">
      <span className="pixel-card-label">
        01 / WEB DEVELOPMENT
      </span>

      <div className="pixel-card-preview">
        ASTRANOX
      </div>

      <div className="pixel-card-details">
        <h3>ASTRANOX Website</h3>
        <p>
          A digital home for our software and technology work.
        </p>
        <span className="pixel-card-status">IN PROGRESS</span>
      </div>
    </div>
  </PixelCard>


  <PixelCard
    variant="blue"
    theme="dark"
    trigger="hover"
    pixelSize={3}
    gap={7}
    speed={35}
    colors={['#5599ff', '#3478f6', '#8ab4ff']}
    glowColor="#5599ff"
    glow={0.5}
    radius={16}
    intro={true}
  >
    <div className="pixel-card-content">
      <span className="pixel-card-label">
        02 / PYTHON
      </span>

      <div className="pixel-card-preview">
        DATA → INSIGHT
      </div>

      <div className="pixel-card-details">
        <h3>Data Matching System</h3>
        <p>
          A decision-support prototype using structured data and custom logic.
        </p>
        <span className="pixel-card-status">PROTOTYPE</span>
      </div>
    </div>
  </PixelCard>


  <PixelCard
    variant="blue"
    theme="dark"
    trigger="hover"
    pixelSize={3}
    gap={7}
    speed={35}
    colors={['#5599ff', '#3478f6', '#8ab4ff']}
    glowColor="#5599ff"
    glow={0.5}
    radius={16}
    intro={true}
  >
    <div className="pixel-card-content">
      <span className="pixel-card-label">
        03 / EXPERIMENTS
      </span>

      <div className="pixel-card-preview">
        INTERACTIVE UI
      </div>

      <div className="pixel-card-details">
        <h3>Interface Experiments</h3>
        <p>
          Exploring motion, interaction and modern web experiences.
        </p>
        <span className="pixel-card-status">EXPLORATION</span>
      </div>
    </div>
  </PixelCard>

</div>
</section>


{/* CONTACT SECTION */}
<section className="contact-section" id="contact">
  <div className="contact-content">

    <div className="contact-heading">
      <p className="eyebrow">GET IN TOUCH</p>
      <h2>Have an idea?<br />Let's explore it.</h2>
      <p>
        Have a question, an interesting problem or an idea
        worth building? Send us a message.
      </p>
    </div>

    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        alert('The contact form is not connected yet.');
      }}
    >
      <div className="form-group">
        <label htmlFor="contact-name">Your name</label>
        <input
          id="contact-name"
          type="text"
          placeholder="Enter your name"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="contact-email">Email address</label>
        <input
          id="contact-email"
          type="email"
          placeholder="you@example.com"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="contact-subject">Subject</label>
        <input
          id="contact-subject"
          type="text"
          placeholder="What is this about?"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="contact-message">Your message</label>
        <textarea
          id="contact-message"
          rows="5"
          placeholder="Tell us about your idea..."
          required
        />
      </div>

      <button type="submit" className="contact-submit">
        Send message <span>↗</span>
      </button>
    </form>

  </div>

  <div className="contact-footer">
    <span>ASTRANOX © 2026</span>
    <span>ENGINEERED WITH INTENT.</span>
  </div>
</section>
    </main>
  );
}

export default App;