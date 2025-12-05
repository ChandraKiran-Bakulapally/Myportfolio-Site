import { useState } from 'react';
import { Github, Linkedin, Mail, Code, Terminal, BookOpen, User, Phone } from 'lucide-react';

/* 
  Ideally these would be in separate files, but for the initial shell 
  we can scaffold them here or import them. 
  For this step, I'll keep the shell in App.jsx and imports will follow.
*/

import Hero from './sections/Hero';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';

function App() {
  const [activeSection, setActiveSection] = useState('about');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col md:flex-row font-sans selection:bg-teal-500/30">

      {/* Sidebar / Navigation */}
      <header className="w-full md:w-80 md:fixed md:inset-y-0 md:left-0 flex flex-col justify-between p-8 bg-slate-950/95 backdrop-blur z-50 border-r border-slate-800/50 md:overflow-y-auto">
        <div>
          <img src="/profile.jpg" alt="Chandra Kiran Bakulapally" className="w-32 h-32 rounded-full border-4 border-slate-700/50 mb-6 object-cover" />
          <h1 className="text-4xl font-bold tracking-tight text-slate-100">
            <a href="/">Chandra Kiran Bakulapally</a>
          </h1>
          <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200">
            Full Stack Developer
          </h2>
          <p className="mt-4 max-w-xs leading-normal text-slate-400">
            Building scalable and secure web applications with Java, Spring Boot, and React.js.
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Chicago, IL
          </p>

          <nav className="hidden md:block mt-16">
            <ul className="space-y-4">
              <li>
                <a href="https://www.linkedin.com/in/chandra-kiran-bakulapally-1a348a1a4/" className="group flex items-center py-3" target="_blank" rel="noreferrer">
                  <span className="mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-teal-400 motion-reduce:transition-none" />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 flex items-center gap-2">
                    <Linkedin size={16} /> LinkedIn
                  </span>
                </a>
              </li>
              <li>
                <a href="https://github.com/ChandraKiran-Bakulapally" className="group flex items-center py-3" target="_blank" rel="noreferrer">
                  <span className="mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-teal-400 motion-reduce:transition-none" />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 flex items-center gap-2">
                    <Github size={16} /> GitHub
                  </span>
                </a>
              </li>
              <li>
                <a href="mailto:Chandrakiran.ck66@gmail.com" className="group flex items-center py-3">
                  <span className="mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-teal-400 motion-reduce:transition-none" />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 flex items-center gap-2">
                    <Mail size={16} /> Gmail
                  </span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex items-center gap-5">
          <span className="text-slate-400 text-sm whitespace-nowrap hidden lg:flex items-center gap-2">
            <Phone size={16} /> +1 217 790 9585
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 md:pl-80">
        <div className="mx-auto max-w-4xl px-6 py-12 md:px-12 md:py-20 lg:px-24">

          {/* Sections placeholder */}
          <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24">
            <Hero />
          </section>

          <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24">
            <Experience />
          </section>

          <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24">
            <Projects />
          </section>

          <section id="skills" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24">
            <Skills />
          </section>

          <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
            <p>
              Designed in Figma and coded in Visual Studio Code. Built with React and Tailwind CSS, deployed with Vercel.
            </p>
          </footer>
        </div>
      </main>

    </div>
  );
}

export default App;
