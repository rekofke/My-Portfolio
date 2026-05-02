'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Project {
  title: string;
  description: string;
  longDesc?: string;
  tech: string[];
  liveUrl: string | null;
  githubUrl: string;
  image: string;
}

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: "EcoThread Apparel",
      description: "Full-stack sustainable e-commerce store with shopping cart, responsive design, and checkout flow.",
      longDesc: "Built a complete e-commerce experience including product grid, cart management with quantity controls, and a success modal.",
      tech: ["Next.js 15", "TypeScript", "Tailwind CSS", "React Context"],
      liveUrl: "https://eco-thread-apparel-rekofkes-projects.vercel.app",
      githubUrl: "https://github.com/rekofke/EcoThread_Apparel",
      image: "https://picsum.photos/id/1015/800/500",
    },
    {
      title: "Rekode Fitness",
      description: "A complete fitness studio management platform enabling clients to book classes, trainers to manage schedules, and admins to oversee operations.",
      longDesc: "Full-stack portfolio piece demonstrating modern web development skills with React frontend and Flask backend.",
      tech: ["React 18", "Vite", "React Router", "Flask", "SQLAlchemy"],
      liveUrl: null,
      githubUrl: "https://github.com/rekofke/Rekode_Fitness",
      image: "https://picsum.photos/id/201/800/500", // temporary placeholder - replace with real screenshot later
    },
    {
      title: "Tallman Lumber Website",
      description: "A custom single page website for a local lumber company with clean design, responsive layout, and contact form.",
      tech: ["React 18", "Vite", "Tailwind CSS", "EmailJS"],
      liveUrl: "https://www.tallman-lumber.com",
      githubUrl: "https://github.com/rekofke/tallman-lumber",
      image: "https://picsum.photos/id/251/800/500", // temporary
    }
  ];

  const skills = [
    "Next.js / React", "TypeScript", "Tailwind CSS", "Node.js", "Supabase / Firebase",
    "Stripe Integration", "Git & GitHub", "E-commerce Development", "AI API Integration",
    "WordPress / CMS Customization", "Flask / Flask-SQLAlchemy", "PostgreSQL / SQLite", "CI/CD", "Swagger & Marshmallow", "Application Factory Pattern, / Blueprint Architecture"
  ];

  return (
    <div
      className="
        min-h-screen
        text-white
        bg-zinc-950
      "
    >
      {/* HERO */}
      <section
        className="
          flex overflow-hidden
          min-h-screen
          px-6
          items-center justify-center relative
        "
      >
        <div
          className="
            bg-[radial-gradient(at_center,#4f46e510_0%,transparent_70%)]
            absolute inset-0
          "
        ></div>
        <div
          className="
            z-10
            max-w-4xl
            text-center
            relative
          "
        >
          <div
            className="
              inline-flex
              mb-6 px-5 py-2
              text-sm
              bg-white/5
              rounded-full
              items-center gap-3
            "
          >
            <span
              className="
                text-emerald-400
              "
            >●</span> Available for freelance / contract work
          </div>
          <h1
            className="
              mb-6
              text-7xl font-bold tracking-tighter
              md:text-8xl
            "
          >
            Eric Rekofke
          </h1>
          <p
            className="
              mb-8
              text-3xl text-zinc-400
            "
          >Junior Full-Stack Developer</p>
          <p
            className="
              max-w-xl
              mx-auto
              text-xl text-zinc-500
            "
          >
            I build clean, functional web applications with a focus on e-commerce, modern frontend, and AI integrations.
          </p>
          <div
            className="
              flex
              mt-12
              gap-4 justify-center
            "
          >
            <a
              href="#projects"
              className="
                px-10 py-4
                text-black font-medium
                bg-white
                rounded-2xl
                hover:bg-zinc-200 transition
              "
            >View Projects</a>
            <a
              href="#contact"
              className="
                px-10 py-4
                border border-white/30 rounded-2xl
                hover:bg-white/5 transition
              "
            >Get in Touch</a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        className="
          py-24 px-6
          bg-zinc-900
        "
      >
        <div
          className="
            max-w-4xl
            mx-auto
          "
        >
          <h2
            className="
              mb-10
              text-5xl font-bold
            "
          >About Me</h2>
          <div
            className="
              max-w-none
              text-lg text-zinc-400
              prose prose-invert
            "
          >
            <p>I am a quick-learning junior developer passionate about creating delightful user experiences. My recent focus has been on building full-stack applications with Next.js, Tailwind, and modern tooling.</p>
            <p>I enjoy turning business needs into functional, beautiful web solutions — especially in the e-commerce and small business space.</p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="
          py-24 px-6
        "
      >
        <div
          className="
            max-w-6xl
            mx-auto
          "
        >
          <h2
            className="
              mb-4
              text-5xl font-bold
            "
          >Featured Projects</h2>
          <p
            className="
              mb-12
              text-zinc-500
            "
          >Click any project for details</p>

          <div
            className="
              grid
              gap-8
              md:grid-cols-2
            "
          >
            {projects.map((project, index) => (
              <div
                key={index}
                onClick={() => setSelectedProject(project)}
                className="
                  overflow-hidden
                  bg-zinc-900
                  rounded-3xl
                  cursor-pointer transition-all
                  group hover:ring-2 hover:ring-emerald-500/50
                "
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  width={800}
                  height={500}
                  className="
                    object-cover
                    w-full h-64
                    transition-transform
                    group-hover:scale-105
                  "
                />
                <div
                  className="
                    p-8
                  "
                >
                  <h3
                    className="
                      mb-3
                      text-2xl font-semibold
                    "
                  >{project.title}</h3>
                  <p
                    className="
                      mb-6
                      text-zinc-400
                      line-clamp-2
                    "
                  >{project.description}</p>
                  <div
                    className="
                      flex flex-wrap
                      gap-2
                    "
                  >
                    {project.tech.slice(0, 3).map((t, i) => (
                      <span
                        key={i}
                        className="
                          px-3 py-1
                          text-xs
                          bg-zinc-800
                          rounded-full
                        "
                      >{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        className="
          py-24 px-6
          bg-zinc-900
        "
      >
        <div
          className="
            max-w-4xl
            mx-auto
          "
        >
          <h2
            className="
              mb-12
              text-5xl font-bold
            "
          >Skills & Tools</h2>
          <div
            className="
              flex flex-wrap
              gap-3
            "
          >
            {skills.map((skill, i) => (
              <div
                key={i}
                className="
                  px-6 py-3
                  bg-zinc-800
                  rounded-2xl
                  hover:bg-zinc-700 transition
                "
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="
          py-24 px-6
        "
      >
        <div
          className="
            max-w-2xl
            mx-auto
            text-center
          "
        >
          <h2
            className="
              mb-8
              text-5xl font-bold
            "
          >Let's Work Together</h2>
          <p
            className="
              mb-12
              text-xl text-zinc-400
            "
          >
            I'm currently open to freelance/contract opportunities, especially in web development, e-commerce builds, and small business tools.
          </p>
          <a
            href="mailto:rekofke.eric@gmail.com"
            className="
              inline-block
              px-12 py-5
              text-black text-xl font-medium
              bg-white
              rounded-2xl
              hover:bg-zinc-200
            "
          >
            Send me an email
          </a>
          <p
            className="
              mt-8
              text-zinc-500
            "
          >or message me on X: @rekofke</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="
          py-12
          text-center text-zinc-500
          border-t border-white/10
        "
      >
        © {new Date().getFullYear()} Eric Rekofke. Built with Next.js & Tailwind.
      </footer>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="
            z-50 flex
            p-6
            bg-black/90
            fixed inset-0 items-center justify-center
          "
        >
          <div
            onClick={e => e.stopPropagation()}
            className="
              max-w-2xl w-full
              p-10
              bg-zinc-900
              rounded-3xl
            "
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="
                float-right
                text-4xl leading-none
              "
            >×</button>
            
            <Image
              src={selectedProject.image}
              alt={selectedProject.title}
              width={800}
              height={500}
              className="
                w-full
                mb-8
                rounded-2xl
              "
            />
            
            <h3
              className="
                mb-4
                text-4xl font-bold
              "
            >{selectedProject.title}</h3>
            <p
              className="
                mb-8
                text-zinc-400 text-lg
              "
            >{selectedProject.longDesc || selectedProject.description}</p>
            
            <div
              className="
                flex
                gap-4
              "
            >
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  className="
                    flex-1
                    py-4
                    text-black font-medium text-center
                    bg-white
                    rounded-2xl
                  "
                >Live Demo</a>
              )}
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                className="
                  flex-1
                  py-4
                  font-medium text-center
                  border border-white/30 rounded-2xl
                "
              >View Code</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}