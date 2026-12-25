const skillGroups = [
  {
    title: "Backend",
    skills: [
      "C#",
      ".NET",
      "ASP.NET Core",
      "ASP.NET MVC",
      "REST APIs",
      "Entity Framework Core",
      "Clean Architecture",
      "CQRS and MediatR",
      "JWT authentication",
    ],
  },
  { title: "Databases", skills: ["SQL Server", "MongoDB", "Firebase"] },
  { title: "Frontend", skills: ["React.js", "JavaScript", "HTML", "CSS"] },
  {
    title: "Tools",
    skills: ["Git", "Docker", "Postman", "SonarQube", "CI/CD"],
  },
  { title: "Also used", skills: ["Python", "C++"] },
];

const Skills = () => {
  return (
    <section id="skills" className="border-t border-border py-16 sm:py-24">
      <div className="page">
        <h2 className="section-title">Skills</h2>

        <dl className="mt-10 space-y-6">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="grid gap-x-12 gap-y-3 md:grid-cols-[16rem_1fr]"
            >
              <dt className="text-lg font-semibold">{group.title}</dt>
              <dd className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Skills;
