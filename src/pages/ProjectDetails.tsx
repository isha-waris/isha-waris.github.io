import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { projectsData } from "@/components/ProjectData";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Navbar />
      <main className="page flex-grow py-10 sm:py-14">
        <Link
          to="/#projects"
          className="inline-flex min-h-11 items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          All projects
        </Link>

        {!project ? (
          <h1 className="section-title mt-6">This project does not exist</h1>
        ) : (
          <>
            <h1 className="section-title mt-6 max-w-[24ch]">{project.title}</h1>
            <p className="mt-5 max-w-[68ch] text-lg leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            {project.video && (
              <video
                src={project.video}
                poster={project.poster}
                controls
                muted
                playsInline
                preload="metadata"
                aria-label={`Short demo of ${project.title}`}
                className="mt-10 w-full rounded-xl border border-border bg-card"
              />
            )}

            <div className="mt-12 grid gap-12 md:grid-cols-[1.6fr_1fr]">
              <section>
                <h2 className="text-xl font-semibold">
                  {project.video ? "What I did" : "Features"}
                </h2>
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold">Built with</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
                {project.note && (
                  <p className="mt-8 leading-relaxed text-muted-foreground">
                    {project.note}
                  </p>
                )}
              </section>
            </div>

            {project.screenshots.length > 0 && (
              <section className="mt-14">
                <h2 className="text-xl font-semibold">Screenshots</h2>
                <div className="mt-5 grid gap-6 md:grid-cols-2">
                  {project.screenshots.map((src, i) => (
                    <img
                      key={src}
                      src={src}
                      alt={`${project.title}, screenshot ${i + 1}`}
                      loading="lazy"
                      className="w-full rounded-xl border border-border"
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetails;
