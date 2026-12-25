const contacts = [
  {
    label: "Email",
    value: "ishawaris844@gmail.com",
    href: "mailto:ishawaris844@gmail.com",
  },
  { label: "Phone", value: "+92 308 4138763", href: "tel:+923084138763" },
  {
    label: "WhatsApp",
    value: "Message me on WhatsApp",
    href: "https://wa.me/923084138763?text=Hi%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/isha-waris",
    href: "https://www.linkedin.com/in/isha-waris/",
  },
  {
    label: "GitHub",
    value: "github.com/isha-waris",
    href: "https://github.com/isha-waris",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="border-t border-border bg-card py-16 sm:py-24">
      <div className="page grid gap-10 md:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="section-title">Contact</h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">
            Email is the best way to reach me about backend work, a project or
            a question about anything on this page.
          </p>
        </div>

        <dl className="space-y-5">
          {contacts.map((contact) => (
            <div key={contact.label} className="sm:flex sm:gap-6">
              <dt className="w-24 shrink-0 text-muted-foreground">
                {contact.label}
              </dt>
              <dd>
                <a
                  href={contact.href}
                  {...(contact.href.startsWith("http") && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="break-words text-lg font-medium underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                >
                  {contact.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Contact;
