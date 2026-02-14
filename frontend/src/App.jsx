import { useEffect } from 'react';
import { ThemeProvider } from 'next-themes';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Toaster } from './components/ui/sonner';

/**
 * Main App component that renders the complete portfolio website.
 * Includes all sections: Hero, About, Skills, Projects, Certifications, and Contact.
 */
function App() {
  // Set SEO meta tags
  useEffect(() => {
    document.title = 'Aliya Khan | Full Stack MERN Developer';
    
    // Add meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Portfolio of Aliya Khan, Full Stack MERN Developer specializing in MongoDB, Express, React, and Node.js. Building secure and responsive web applications.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Portfolio of Aliya Khan, Full Stack MERN Developer specializing in MongoDB, Express, React, and Node.js. Building secure and responsive web applications.';
      document.head.appendChild(meta);
    }

    // Add keywords meta tag
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      const meta = document.createElement('meta');
      meta.name = 'keywords';
      meta.content = 'Full Stack Developer, MERN Stack, React, Node.js, MongoDB, Express, JavaScript, Web Development, Aliya Khan';
      document.head.appendChild(meta);
    }

    // Add Open Graph tags for social sharing
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:title');
      meta.content = 'Aliya Khan | Full Stack MERN Developer';
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <Contact />
        </main>
        <Footer />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;
