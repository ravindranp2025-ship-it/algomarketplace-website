import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle, ShieldCheck } from 'lucide-react';

import { projects } from '../projects';

function ProjectCard({ project, index }) {
  const { title, category, file, image, description } = project;
  const message = `Hello, I viewed your ${title} software demonstration. I am interested in developing similar customized software. Please share the details.`;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#2a2e39] bg-[#131722]">
      <picture>
        <source type="image/webp" srcSet={`/demos/${image}-1440.webp`} />
        <img loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'auto'} decoding="async" src={`/demos/${image}.png`} alt={`${title} — simulated ${category.toLowerCase()} screen`} width="1440" height="900" className="w-full border-b border-[#2a2e39]" />
      </picture>
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-blue-400">{category}</p>
          <h2 className="mt-1 text-2xl font-bold text-white">{title}</h2>
        </div>
        <p className="flex-1 text-sm leading-relaxed text-[#d1d4dc]">{description}</p>
        <div className="rounded-lg bg-[#0b0e14] p-4 text-xs leading-relaxed text-[#d1d4dc]">
          <strong className="mb-1 block tracking-wide text-amber-300">DEMO — SIMULATED DATA</strong>
          This software demonstration uses simulated market and trading data for illustrative purposes only. It does not represent actual trading activity, verified investment performance or live broker execution.
        </div>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <a href={`/demos/${file.replace(/\.html$/, '')}`} target="_blank" rel="noopener noreferrer"
            className="flex flex-auto items-center justify-center gap-2 rounded-lg bg-[#2962ff] px-3 py-3 text-white hover:bg-[#1e4bd8]">
            Open Demo Terminal <ArrowUpRight size={17} />
          </a>
          <a href={`https://wa.me/919686928568?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"
            className="flex flex-auto items-center justify-center gap-2 rounded-lg border border-[#394456] px-3 py-3 text-white hover:bg-[#202937]">
            <MessageCircle size={17} className="text-emerald-400" /> Request Similar Software
          </a>
        </div>
      </div>
    </article>
  );
}

const Portfolio = () => {
  return (
    <div id="portfolio-page-container" className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-4xl space-y-4 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Our Software Development Portfolio
        </h1>
        <p className="mx-auto max-w-2xl leading-relaxed text-slate-400">
          Explore our custom-developed algo trading systems, advanced trading terminals, market scanners and automation dashboards.
        </p>
      </header>
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => <ProjectCard index={index} key={project.file} project={project} />)}
      </div>

      {/* NDA notice callout */}
      <div className="bg-[#131722] border border-[#2a2e39] rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-[#2962ff]/10 border border-[#2962ff]/20 rounded-xl text-[#2962ff]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">We prioritize Intellectual Property Protection</h2>
            <p className="text-xs text-[#787b86] leading-relaxed">
              We protect customer strategies and confidential information. An NDA is available by mutual agreement.
            </p>
          </div>
        </div>
        <Link 
          to="/contact"
          className="w-full md:w-auto text-center px-6 py-3 rounded-lg bg-[#2962ff] hover:bg-[#1e4bd8] text-white text-xs font-bold transition-all shrink-0"
        >
          Request NDA Draft & Consult
        </Link>
      </div>
    </div>
  );
};

export default Portfolio;
