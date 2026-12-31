import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle, ShieldCheck } from 'lucide-react';

const projects = [
  {
    title: 'IndexFlow Pro',
    category: 'Options scanner',
    file: 'index_options_orderflow_dashboard.html',
    image: 'indexflow',
    description: 'Explore NIFTY and SENSEX options in an interactive scanner. Filter contracts, switch chart views and export sample data.',
  },
  {
    title: 'MTF Auction V3',
    category: 'Market visualization',
    file: 'MTF_Auction_V3_Approved_Levels_Design.html',
    image: 'mtf-auction',
    description: 'Compare NIFTY 50 and BANK NIFTY in a read-only dashboard. Each chart shows a sample spot price against marked market levels.',
  },
  {
    title: 'ATLAS R9 Options Desk',
    category: 'Options dashboard',
    file: 'ATLAS_R9.html',
    image: 'ATLAS_R9',
    description: 'Compare three index panels, switch volume views and step through simulated ticket activity.',
  },
  {
    title: 'VBT Garuda',
    category: 'Trading workspace',
    file: 'VBT_Garuda_Dashboard_V4.html',
    image: 'VBT_Garuda_Dashboard_V4',
    description: 'Explore paired option charts, switch themes and search or export fictional order records.',
  },
  {
    title: 'Order Flow Trading Terminal',
    category: 'Market replay',
    file: 'Order_Flow_Algo_Trading_Terminal_Advanced.html',
    image: 'Order_Flow_Algo_Trading_Terminal_Advanced',
    description: 'Replay synthetic candles, inspect price levels and switch between footprint and candlestick views.',
  },
  {
    title: 'Scalper10 Market Simulator',
    category: 'Tick replay',
    file: 'Scalper10_Simulation_V2.html',
    image: 'Scalper10_Simulation_V2',
    description: 'Follow two animated premium charts and review scripted events at your own pace.',
  },
  {
    title: 'Top FNO Trading Dashboard',
    category: 'Stock scanner',
    file: 'top_fno_trading_dashboard_v3.html',
    image: 'top_fno_trading_dashboard_v3',
    description: 'Scan sample movers, build a watchlist and open local chart previews for individual stocks and options.',
  },
  {
    title: 'ATLAS Strategy Model Lab',
    category: 'Data visualization',
    file: 'ATLAS_Strategy_Model_Lab.html',
    image: 'ATLAS_Strategy_Model_Lab',
    description: 'Switch between sample datasets, compare chart views and download the displayed series as a CSV file.',
  },
];

function ProjectCard({ project }) {
  const { title, category, file, image, description } = project;
  const message = `Hello, I viewed your ${title} software demonstration. I am interested in developing similar customized software. Please share the details.`;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#2a2e39] bg-[#131722]">
      <img src={`/demos/${image}.png`} alt={`${title} dashboard preview`} width="1440" height="900" className="w-full border-b border-[#2a2e39]" />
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
          <a href={`/demos/${file}`} target="_blank" rel="noopener noreferrer"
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
        {projects.map(project => <ProjectCard key={project.file} project={project} />)}
      </div>

      {/* NDA notice callout */}
      <div className="bg-[#131722] border border-[#2a2e39] rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-[#2962ff]/10 border border-[#2962ff]/20 rounded-xl text-[#2962ff]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">We prioritize Intellectual Property Protection</h3>
            <p className="text-xs text-[#787b86] leading-relaxed">
              We sign Non-Disclosure Agreements (NDAs) prior to discussing complex trading structures. Your edge remains strictly your own.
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
