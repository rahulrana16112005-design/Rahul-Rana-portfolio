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
          Graduate Engineer Trainee | DevOps & Cloud Enthusiast
        </h2>

        <p className="headline">
          AWS · Docker · Kubernetes · Terraform · Linux · CI/CD · Jenkins
        </p>

        <p className="subheadline">
          Graduate Engineer Trainee @ Surya Global Flexifilms Pvt. Ltd. · Greater
          Noida, India
        </p>

        <div className="cta">
          <a href="#projects">View Projects</a>
          <a href="#contact" className="outline">
            Contact
          </a>
        </div>

        <div className="open-to">
          Open to: DevOps Engineer · Cloud Engineer · Site Reliability Engineer ·
          Electrical & Instrumentation Engineer
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h3>About</h3>

        <p>
          I am a B.Tech (ECE) student currently working as a Graduate Engineer
          Trainee (GET) at Surya Global Flexifilms Pvt. Ltd. in the Electrical &
          Instrumentation Department.
        </p>

        <p>
          Alongside my industrial training, I have hands-on experience in DevOps
          and Cloud Engineering with AWS, Docker, Kubernetes, Terraform,
          Jenkins, Linux, GitHub Actions, and CI/CD automation.
        </p>

        <p>
          I am passionate about automation, scalable systems, Infrastructure as
          Code, cloud-native technologies, and solving real-world engineering
          problems through technology.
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
              <li>Ansible</li>
            </ul>
          </div>

          <div>
            <h4>CI/CD & Automation</h4>
            <ul>
              <li>Jenkins</li>
              <li>GitHub Actions</li>
              <li>Linux & Shell Scripting</li>
              <li>Nginx</li>
            </ul>
          </div>

          <div>
            <h4>Monitoring</h4>
            <ul>
              <li>Prometheus</li>
              <li>Grafana</li>
              <li>Alertmanager</li>
              <li>Git & GitHub</li>
            </ul>
          </div>

          <div>
            <h4>Industrial Engineering</h4>
            <ul>
              <li>Electrical Systems</li>
              <li>Instrumentation</li>
              <li>Process Control</li>
              <li>Manufacturing Operations</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <h3>Featured Projects</h3>

        <div className="project-grid">
          <div className="project-card">
            <h4>Kubernetes Self-Healing Recovery System</h4>

            <p>
              Automated recovery platform using Prometheus, Alertmanager,
              Grafana and Python webhooks for self-healing Kubernetes workloads.
            </p>

            <span>
              Kubernetes · Prometheus · Grafana · Python · Automation
            </span>
          </div>

          <div className="project-card">
            <h4>Cloud-Native DevOps Pipeline on AWS EKS</h4>

            <p>
              Built an end-to-end CI/CD pipeline using GitHub, Jenkins, Docker,
              ECR, Terraform and AWS EKS.
            </p>

            <span>
              AWS · EKS · Terraform · Jenkins · Docker · Kubernetes
            </span>
          </div>

          <div className="project-card">
            <h4>Kubernetes Monitoring Stack</h4>

            <p>
              Production-style monitoring stack using Prometheus, Grafana and
              Alertmanager with custom alerts and dashboards.
            </p>

            <span>
              Kubernetes · Prometheus · Grafana · Alertmanager
            </span>
          </div>

          <div className="project-card">
            <h4>AI-Powered DevOps Reviewer</h4>

            <p>
              AI-assisted infrastructure and DevOps code review system
              integrated with GitHub Actions.
            </p>

            <span>
              GitHub Actions · AI · Python · DevOps Automation
            </span>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section">
        <h3>Experience</h3>

        <div className="experience">
          <h4>Graduate Engineer Trainee (GET)</h4>

          <p className="meta">
            Surya Global Flexifilms Pvt. Ltd. · Jun 2026 – Present · Greater
            Noida, India
          </p>

          <ul>
            <li>Working in the Electrical & Instrumentation Department.</li>
            <li>
              Learning industrial manufacturing processes including BOPP and
              BOPET film production.
            </li>
            <li>
              Gaining exposure to plant operations, instrumentation systems and
              process control.
            </li>
            <li>
              Understanding quality control, maintenance practices and
              production workflows.
            </li>
          </ul>
        </div>

        <div className="experience">
          <h4>Data Analyst Intern</h4>

          <p className="meta">
            Bluestock Fintech · May 2026 – Present · Remote
          </p>

          <ul>
            <li>Working on data analytics and fintech projects.</li>
            <li>Using Python, Pandas, NumPy and SQL.</li>
            <li>Performing data cleaning and exploratory analysis.</li>
            <li>Creating reports and visualizations.</li>
          </ul>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section">
        <h3>Education</h3>

        <p>
          <strong>
            B.Tech – Electronics & Communication Engineering
          </strong>
          <br />
          Dronacharya College of Engineering (2023 – 2027)
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <h3>Get In Touch</h3>

        <p>Greater Noida, Uttar Pradesh, India</p>

        <p>Email: rahulrana0000011@gmail.com</p>

        <div className="links">
          <a
            href="https://www.linkedin.com/in/rahul-rana-devops01"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/rahulrana16112005-design"
            target="_blank"
            rel="noreferrer"
          >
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
