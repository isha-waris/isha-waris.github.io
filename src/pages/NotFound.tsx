import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <main className="page flex min-h-screen flex-col items-start justify-center">
      <h1 className="section-title">Page not found</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        This address does not match any page on the site.
      </p>
      <a href="/" className="btn-primary mt-8">
        Go to the homepage
      </a>
    </main>
  );
};

export default NotFound;
