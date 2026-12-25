import { Download } from "lucide-react";

const Hero = () => {
  return (
    <section id="hero" className="page py-14 sm:py-20 lg:py-24">
      <div className="grid items-center gap-12 md:grid-cols-[1.35fr_1fr] lg:gap-20">
        <div>
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Isha Waris
          </h1>
          <p className="mt-4 text-xl font-medium text-primary sm:text-2xl">
            .NET Developer at Softmatic Solutions
          </p>
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-muted-foreground">
            I build backend systems with C#, ASP.NET Core and SQL Server: REST
            APIs, approval workflows and the databases behind them. I have more
            than two years of experience and live in Lahore, Pakistan.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              See my work
            </a>
            <a
              href="/Isha_Waris_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-quiet"
            >
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </div>
        </div>

        <img
          src="/images/mypic.jpeg"
          alt="Isha Waris"
          width={456}
          height={335}
          className="order-first aspect-square w-44 rounded-2xl object-cover object-[42%_50%] sm:w-56 md:order-none md:aspect-[4/5] md:w-full md:max-w-xs md:justify-self-end"
        />
      </div>
    </section>
  );
};

export default Hero;
