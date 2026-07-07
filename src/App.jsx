const navItems = ['Home', 'About', 'Services', 'Portfolio', 'Blog', 'Contact']

const clients = ['verizon', 'Lenovo', 'Slack', 'YouTube', 'amazon', 'Google', 'Microsoft']

const projects = [
  {
    id: '01',
    title: 'Portfolio',
    category: 'Case study',
    variant: 'portfolio',
  },
  {
    id: '02',
    title: 'Fashion App',
    category: 'Mobile app',
    variant: 'fashion-app',
  },
  {
    id: '03',
    title: 'Real State web',
    category: 'Website design',
    variant: 'real-estate',
  },
  {
    id: '03',
    title: 'Management Web',
    category: 'Web dashboard',
    variant: 'dashboard',
  },
  {
    id: '04',
    title: 'Fashion App',
    category: 'Ecommerce',
    variant: 'fashion-grid',
  },
  {
    id: '06',
    title: 'Pet App',
    category: 'Mobile app',
    variant: 'pet',
  },
]

const skills = [
  { name: 'Figma', className: 'figma' },
  { name: 'Xd', className: 'xd' },
  { name: 'Air Effects', className: 'ae' },
  { name: 'Photoshop', className: 'ps' },
  { name: 'Html5', className: 'html' },
  { name: 'Css3', className: 'css' },
]

const services = [
  'User Experience (UX)',
  'Front-End Development',
  'User Experience (UX)',
  'Website Optimization',
  'User Interface (UI) Design',
]

function App() {
  return (
    <main className="page-shell">
      <section className="hero section-pad">
        <Header />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Portfolio</p>
            <h1>Loujain Mohammed</h1>
            <p className="intro">
              Welcome to this pleasing online demonstration of my beautiful
              UI/UX design. I enjoy turning user problems into polished product
              experiences.
            </p>
            <div className="hero-title-card">
              <span>I&apos;m a</span>
              <strong>UI-UX Designer</strong>
            </div>
            <button className="primary-action">Browse all works</button>
          </div>

          <div className="hero-portrait-wrap" aria-label="Portrait placeholder">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="portrait">
              <div className="portrait-face" />
            </div>
            <div className="quote-card">
              <strong>Design with care</strong>
              <span>I make interfaces that feel natural to use.</span>
            </div>
          </div>
        </div>
      </section>

      <ClientStrip />
      <Projects />
      <Skills />
      <Services />
      <Testimonials />
      <Cta />
      <Contact />
    </main>
  )
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Loujain portfolio home">
        logo
      </a>
      <nav className="nav-links" aria-label="Main navigation">
        {navItems.map((item) => (
          <a href={`#${item.toLowerCase()}`} key={item}>
            {item}
          </a>
        ))}
      </nav>
      <a className="mini-pill" href="#contact">
        Let&apos;s contact
      </a>
    </header>
  )
}

function ClientStrip() {
  return (
    <section className="client-strip section-pad" aria-label="Satisfied clients">
      <p className="section-kicker">I get satisfied clients</p>
      <div className="client-row">
        {clients.map((client) => (
          <span key={client}>{client}</span>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="projects section-pad" id="portfolio">
      <div className="section-heading">
        <div>
          <p className="section-kicker">Latest Projects</p>
          <h2>Projects and practice</h2>
        </div>
        <a className="dark-pill" href="#portfolio">
          See More
        </a>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={`${project.id}-${project.title}-${project.variant}`}>
            <span className="project-number">{project.id}</span>
            <h3>{project.title}</h3>
            <p>{project.category}</p>
            <MockImage variant={project.variant} />
            <a className="card-link" href="#contact">
              View Project
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

function MockImage({ variant }) {
  return (
    <div className={`mock-image ${variant}`}>
      <div className="mock-topbar" />
      <div className="mock-body">
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

function Skills() {
  return (
    <section className="skills section-pad" id="about">
      <p className="section-kicker">Skills</p>
      <h2>Exploring My Diverse Skill Set</h2>
      <div className="skill-row">
        {skills.map((skill) => (
          <article className="skill-card" key={skill.name}>
            <span className={`skill-icon ${skill.className}`}>{skill.name.slice(0, 1)}</span>
            <strong>{skill.name}</strong>
          </article>
        ))}
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="services section-pad" id="services">
      <div className="section-heading">
        <div>
          <p className="section-kicker">My Services</p>
          <h2>Unmatched Services for Your Needs</h2>
        </div>
        <a className="dark-pill" href="#contact">
          Start a Project
        </a>
      </div>
      <div className="services-grid">
        <div className="service-photo" aria-label="Workspace placeholder" />
        <div className="service-list">
          {services.map((service, index) => (
            <article className="service-item" key={`${service}-${index}`}>
              <div>
                <h3>{service}</h3>
                <p>
                  Research-led design support that keeps the product experience
                  clear, accessible, and ready to scale.
                </p>
              </div>
              <span>{String(index + 1).padStart(2, '0')}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="testimonials section-pad" id="blog">
      <div className="section-heading">
        <div>
          <p className="section-kicker">Testimonials</p>
          <h2>What Our Client Says</h2>
        </div>
        <a className="dark-pill" href="#contact">
          Browse Client
        </a>
      </div>
      <div className="testimonial-grid">
        <article className="testimonial-card">
          <span className="quote-mark">&ldquo;</span>
          <p>
            Working with her was an absolute pleasure! She incorporated both
            UI/UX strategy with flawless designs and my users loved the flow.
          </p>
          <strong>Carolyn Williams</strong>
          <small>Product owner</small>
        </article>
        <div className="testimonial-photo" aria-label="Client portrait placeholder" />
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta-band">
      <div className="cta-rings">
        <h2>Let&apos;s Get In Touch</h2>
        <a href="#contact">Become a Client</a>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact section-pad" id="contact">
      <div>
        <p className="section-kicker">Testimonials</p>
        <h2>Let&apos;s Get in Touch</h2>
        <p className="contact-copy">
          Have a project in mind? I&apos;d love to understand your goals and make
          them feel clear from the first interaction.
        </p>
        <div className="contact-pills">
          <span>UI Design</span>
          <span>UX Research</span>
          <span>Product Design</span>
        </div>
      </div>
      <form className="contact-form">
        <label>
          Name
          <input type="text" name="name" />
        </label>
        <label>
          Email
          <input type="email" name="email" />
        </label>
        <label>
          Topic
          <textarea name="topic" rows="4" />
        </label>
        <button type="submit">Send a Message</button>
      </form>
      <footer className="site-footer">
        <small>All rights reserved by Visual Portfolio</small>
        <nav aria-label="Footer navigation">
          {navItems.slice(0, 5).map((item) => (
            <a href={`#${item.toLowerCase()}`} key={item}>
              {item}
            </a>
          ))}
        </nav>
      </footer>
    </section>
  )
}

export default App
