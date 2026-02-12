import "./App.css";

function App() {
  return (
    <div className="app">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo">
          Rahul Rana <span className="badge">✔</span>
        </div>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero">
        <h1>
          Rahul Rana <span className="pronoun">(He/Him)</span>
        </h1>
        <h2>
          DevOps & Cloud Engineering Student
        </h2>
        <p className="headline">
          AWS · Docker · Kubernetes · Terraform · Linux · CI/CD · Jenkins
        </p>
        <p className="subheadline">
          Student at Dronacharya College of Engineering · Delhi, India
        </p>

        <div className="cta">
          <a href="#projects">View Projects</a>
          <a href="#contact" className="outline">Contact</a>
        </div>

        <div className="open-to">
          Open to: DevOps Engineer · Platform Engineer · Infrastructure Engineer · SRE (Junior)
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h3>About</h3>
        <p>
          I am a B.Tech (ECE) student with strong hands-on exposure to DevOps and
          Cloud Engineering. I actively work with AWS, Docker, Kubernetes,
          Terraform, Ansible, Jenkins, and Linux.
        </p>
        <p>
          I understand CI/CD pipelines, containerization, Infrastructure as Code,
          and basic cloud architecture. I am highly passionate about automation,
          scalable systems, and real-world DevOps workflows.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <h3>Core Skills</h3>

        <div className="skills-grid">
          <div>
            <h4>Cloud & DevOps</h4>
            <ul>
              <li>AWS (EC2, S3, IAM, VPC, EKS)</li>
              <li>Docker & Kubernetes</li>
              <li>Terraform (IaC)</li>
              <li>Ansible (Basics)</li>
            </ul>
          </div>

          <div>
            <h4>CI/CD & Automation</h4>
            <ul>
              <li>Jenkins Pipelines</li>
              <li>GitHub Actions</li>
              <li>Linux & Shell Scripting</li>
              <li>Nginx</li>
            </ul>
          </div>

          <div>
            <h4>Monitoring & Practices</h4>
            <ul>
              <li>Prometheus & Grafana</li>
              <li>Git & GitHub</li>
              <li>Cloud Fundamentals</li>
              <li>System Design (Basics)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <h3>Featured Projects</h3>

        <div className="project-grid">
          <div className="project-card">
            <h4>Kubernetes + Terraform (NGINX)</h4>
            <p>
              Deployed an NGINX application on a Kubernetes cluster using
              Minikube. Infrastructure provisioned using Terraform following IaC
              practices.
            </p>
            <span>Kubernetes · Terraform · Docker · GitHub</span>
          </div>

          <div className="project-card">
            <h4>CI/CD Pipeline with Jenkins</h4>
            <p>
              Built CI/CD pipelines for automated build, test, and deployment
              using Jenkins and Docker.
            </p>
            <span>Jenkins · Docker · CI/CD</span>
          </div>

          <div className="project-card">
            <h4>AWS Cloud Practice Labs</h4>
            <p>
              Hands-on labs with EC2, IAM, S3, VPC, and basic EKS architecture
              following cloud best practices.
            </p>
            <span>AWS · Cloud Architecture</span>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section">
        <h3>Experience</h3>
        <div className="experience">
          <h4>DevOps Trainee</h4>
          <p className="meta">
            Self-Learning / Personal Projects · Dec 2025 – Present · Remote
          </p>
          <ul>
            <li>Practicing Linux system administration and shell scripting</li>
            <li>Building Docker images and managing containers</li>
            <li>Working with Kubernetes fundamentals</li>
            <li>Creating CI/CD pipelines using Jenkins</li>
            <li>Practicing IaC using Terraform and Ansible basics</li>
          </ul>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section">
        <h3>Education</h3>
        <p>
          <strong>B.Tech – Electronics & Communication Engineering</strong><br />
          Dronacharya College of Engineering (2023 – 2027)
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <h3>Get In Touch</h3>
        <p>Delhi, India</p>
        <p>phone: 9868050394</p>
        <p>Email: rahulrana0000011@gmail.com</p>

        <div className="links">
          <a
            href="https://www.linkedin.com/in/rahul-rana-b01a053ab"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="https://github.com/rahulrana16112005-design" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </section>

      <footer className="footer">
        Designed & Built by Rahul Rana
      </footer>
    </div>
  );
}

export default App;
