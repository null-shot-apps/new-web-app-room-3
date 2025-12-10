'use client';

import { useState } from 'react';
import { Github, Mail, ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('about');

  const projects = [
    {
      title: "Community Management Platform",
      description: "Built scalable community management tools using Node.js, enabling seamless Web2-to-Web3 transitions with non-custodial payments and smart automation.",
      tech: ["Node.js", "Web3", "Blockchain"],
      link: "https://github.com/Walintin1"
    },
    {
      title: "Web3 Content Creation",
      description: "Creating insightful threads and breakdowns on blockchain, crypto, and decentralized innovation - bridging complex tech with everyday adoption.",
      tech: ["Content Strategy", "Web3", "Community Building"],
      link: "https://x.com/Walintin_1"
    },
    {
      title: "Privacy-Focused Tools",
      description: "Developing and promoting privacy-focused blockchain solutions with account abstraction and on-chain financial systems.",
      tech: ["Privacy Tech", "Smart Contracts", "DeFi"],
      link: "https://github.com/Walintin1"
    }
  ];

  const skills = [
    "Node.js", "Web3 Development", "Blockchain", "Smart Contracts",
    "Community Management", "Content Creation", "DeFi", "Privacy Tech",
    "Account Abstraction", "On-chain Systems", "JavaScript", "TypeScript"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-lg border-b border-white/10 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Walintin
          </h1>
          <div className="flex gap-6">
            <button onClick={() => setActiveSection('about')} className={`hover:text-purple-400 transition ${activeSection === 'about' ? 'text-purple-400' : ''}`}>About</button>
            <button onClick={() => setActiveSection('projects')} className={`hover:text-purple-400 transition ${activeSection === 'projects' ? 'text-purple-400' : ''}`}>Projects</button>
            <button onClick={() => setActiveSection('skills')} className={`hover:text-purple-400 transition ${activeSection === 'skills' ? 'text-purple-400' : ''}`}>Skills</button>
            <button onClick={() => setActiveSection('contact')} className={`hover:text-purple-400 transition ${activeSection === 'contact' ? 'text-purple-400' : ''}`}>Contact</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Web3 Developer & Content Creator
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Only God and web3 – please don&apos;t Rug me just vibe
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      {activeSection === 'about' && (
        <section className="py-20 px-6 animate-fadeIn">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-4xl font-bold mb-8 text-center">About Me</h3>
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                I&apos;m Walintin (@Walintin_1 on X), a passionate Web3 enthusiast and content creator deeply immersed in the world of blockchain, crypto, and decentralized innovation.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                My content revolves around emerging technologies delivering genuine utility: from privacy-focused tools and on-chain financial systems to AI-powered gaming, prediction platforms, and seamless Web2-to-Web3 transitions.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                I highlight features like non-custodial payments, yields, smart automation, account abstraction, and privacy enhancements that make blockchain accessible and practical for everyday users.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Projects Section */}
      {activeSection === 'projects' && (
        <section className="py-20 px-6 animate-fadeIn">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl font-bold mb-12 text-center">Featured Projects</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-400/50 transition-all hover:transform hover:scale-105">
                  <h4 className="text-2xl font-bold mb-4 text-purple-400">{project.title}</h4>
                  <p className="text-gray-300 mb-6">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-purple-500/20 rounded-full text-sm text-purple-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition">
                    View Project <ExternalLink size={16} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Skills Section */}
      {activeSection === 'skills' && (
        <section className="py-20 px-6 animate-fadeIn">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-4xl font-bold mb-12 text-center">Skills & Technologies</h3>
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
              <div className="flex flex-wrap gap-4 justify-center">
                {skills.map((skill, index) => (
                  <span key={index} className="px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full text-lg font-medium border border-purple-400/30 hover:border-purple-400 transition">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      {activeSection === 'contact' && (
        <section className="py-20 px-6 animate-fadeIn">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-4xl font-bold mb-12 text-center">Get In Touch</h3>
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-12 border border-white/10 text-center">
              <p className="text-xl text-gray-300 mb-8">
                Let&apos;s connect and build the future of Web3 together!
              </p>
              <div className="flex justify-center gap-8">
                <a href="https://github.com/Walintin1" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 hover:text-purple-400 transition group">
                  <div className="p-4 bg-white/5 rounded-full group-hover:bg-purple-500/20 transition">
                    <Github size={32} />
                  </div>
                  <span>GitHub</span>
                </a>
                <a href="https://x.com/Walintin_1" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 hover:text-purple-400 transition group">
                  <div className="p-4 bg-white/5 rounded-full group-hover:bg-purple-500/20 transition">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </div>
                  <span>X (Twitter)</span>
                </a>
                <a href="mailto:contact@walintin.dev" className="flex flex-col items-center gap-2 hover:text-purple-400 transition group">
                  <div className="p-4 bg-white/5 rounded-full group-hover:bg-purple-500/20 transition">
                    <Mail size={32} />
                  </div>
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/10 mt-20">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>© 2024 Walintin. Building the future of Web3, one block at a time.</p>
        </div>
      </footer>
    </div>
  );
}




