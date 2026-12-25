const jobs = [
  {
    company: "Softmatic Solutions",
    role: ".NET Developer",
    dates: "Sep 2026 to present",
    points: [
      "Develop and maintain web applications with ASP.NET MVC, C# and SQL Server.",
      "Work on backend functionality, business logic and database operations.",
    ],
  },
  {
    company: "Invobyte",
    role: ".NET Developer",
    dates: "Aug 2024 to Sep 2026",
    points: [
      "Built the land-processing module of a Housing Scheme Management System end to end, from the domain model and database design to the REST APIs.",
      "Fixed critical issues in application submission, validation, routing and approval workflows, including production data corrections.",
      "Integrated third-party APIs for data exchange across government and regulatory workflows.",
    ],
  },
];

const About = () => {
  return (
    <section id="experience" className="border-t border-border py-16 sm:py-24">
      <div className="page">
        <h2 className="section-title">Experience</h2>

        <ol className="mt-10">
          {jobs.map((job) => (
            <li
              key={job.company}
              className="grid gap-x-12 gap-y-4 border-t border-border py-8 md:grid-cols-[16rem_1fr]"
            >
              <div>
                <h3 className="text-xl font-semibold">{job.company}</h3>
                <p className="mt-1">{job.role}</p>
                <p className="mt-1 text-muted-foreground">{job.dates}</p>
              </div>
              <ul className="max-w-[68ch] space-y-3 leading-relaxed text-muted-foreground">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
          <li className="grid gap-x-12 gap-y-4 border-y border-border py-8 md:grid-cols-[16rem_1fr]">
            <div>
              <h3 className="text-xl font-semibold">Education</h3>
              <p className="mt-1 text-muted-foreground">2020 to 2024</p>
            </div>
            <p className="max-w-[68ch] leading-relaxed text-muted-foreground">
              Bachelor of Information Technology, Punjab University College of
              Information Technology (PUCIT), University of the Punjab. My
              final-year project, Road Surface Analyzer, used Python and
              computer vision to detect road damage and show it on a map.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
};

export default About;
