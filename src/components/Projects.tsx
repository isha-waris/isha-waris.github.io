import { Link } from "react-router-dom";
import { ArrowRight, Github } from "lucide-react";

const projects = [
  {
    id: "techvista",
    title: "TechVista",
    description:
      "A responsive single-page app with a dashboard layout and reusable components.",
    technologies: ["React.js", "Material UI"],
    image: "/images/techvista-3.png",
    code: "https://github.com/isha-waris/tech-vista-app",
  },
  {
    id: "taskmaster",
    title: "TaskMaster API",
    description:
      "A REST API for managing tasks, with JWT authentication, status tracking and input validation.",
    technologies: ["ASP.NET Core", "EF Core", "SQL Server"],
    image: "/images/taskmaster-1.png",
    code: "https://github.com/isha-waris/taskmaster-fullstack",
  },
  {
    id: "blogplatform",
    title: "Blog Platform API",
    description:
      "A REST API for posts and comments, with user accounts and role-based access.",
    technologies: ["ASP.NET Core", "EF Core", "SQL Server"],
    image: "/images/blogplatform-1.png",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="border-t border-border py-16 sm:py-24">
      <div className="page">
        <h2 className="section-title">Projects</h2>

        <article className="mt-10 grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <video
            src="/videos/hsms-demo.mp4"
            poster="/videos/hsms-demo-poster.jpg"
            controls
            muted
            playsInline
            preload="none"
            aria-label="Short demo of the Housing Scheme Management System"
            className="aspect-[1280/592] w-full rounded-xl border border-border bg-card"
          />
          <div>
            <h3 className="text-2xl font-bold tracking-tight">
              Housing Scheme Management System
            </h3>
            <p className="mt-1 text-primary">Built at Invobyte</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              An enterprise system that takes housing scheme and plot
              applications from submission through review and payment to final
              approval. I built the plot application module end to end.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["ASP.NET Core", "Clean Architecture", "CQRS", "SQL Server"].map(
                (tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                )
              )}
            </div>
            <Link to="/projects/hsms" className="btn-quiet mt-7">
              Read about HSMS
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </article>

        <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.id}>
              <Link to={`/projects/${project.id}`} className="group block rounded-xl">
                <img
                  src={project.image}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/9] w-full rounded-xl border border-border bg-card object-cover object-left-top transition-colors group-hover:border-primary/60"
                />
                <h3 className="mt-5 text-xl font-semibold transition-colors group-hover:text-primary">
                  {project.title}
                </h3>
              </Link>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
              {project.code && (
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} code on GitHub`}
                  className="mt-3 inline-flex min-h-11 items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
                >
                  <Github size={18} aria-hidden="true" />
                  View code
                </a>
              )}
            </article>
          ))}
        </div>

        <a
          href="https://github.com/isha-waris"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-quiet mt-12"
        >
          <Github size={18} aria-hidden="true" />
          More on GitHub
        </a>
      </div>
    </section>
  );
};

export default Projects;
