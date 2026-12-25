const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="page flex flex-wrap items-center justify-between gap-4 text-muted-foreground">
        <p>© {new Date().getFullYear()} Isha Waris</p>
        <a href="#top" className="transition-colors hover:text-foreground">
          Back to top
        </a>
      </div>
    </footer>
  );
};

export default Footer;
