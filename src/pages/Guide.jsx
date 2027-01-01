import { Link, useLocation } from 'react-router-dom';
import { guides, articles } from '../content';
import { projects } from '../projects';

export default function Guide() {
  const { pathname } = useLocation();
  const page = guides[pathname] || articles[pathname];
  const demo = projects.find(item => item.title === page.example);
  return (
    <article className="max-w-4xl mx-auto px-5 py-12 space-y-8 text-slate-300 leading-relaxed">
      <nav aria-label="Breadcrumb" className="text-blue-300 text-sm">
        <Link to="/">Home</Link> / {page.service && <Link to="/services">Services / </Link>}
        <span className="text-slate-400">{page.name}</span>
      </nav>
      <h1 className="text-4xl font-extrabold text-white sm:text-5xl">{page.name}</h1>
      <p className="text-lg">{page.intro}</p>
      {page.sections.map(([question, answer]) => (
        <section key={question} className="glass-card p-6 rounded-2xl space-y-3">
          <h2 className="text-xl font-bold text-white">{question}</h2>
          <p>{answer}</p>
        </section>
      ))}
      {demo && <p>Related interface example using simulated data — <a className="text-blue-300 underline" target="_blank" rel="noopener noreferrer" href={'/demos/' + demo.file.slice(0,-5)}>{demo.title}</a></p>}
      <div className="flex items-center gap-5 flex-wrap text-blue-300">
        <Link to={page.service ? '/contact?service=' + encodeURIComponent(page.service) : '/contact'} className="rounded-lg bg-[#2962ff] text-white py-3 px-5 font-semibold">Contact a developer</Link>
        <Link to="/pricing">Compare prices</Link>
        <Link to="/portfolio">Explore demos</Link>
        {page.service && <a href={'https://wa.me/919686928568?text=' + encodeURIComponent('Hello, I would like a quote for ' + page.name + '.')} target="_blank" rel="noopener noreferrer">Request a WhatsApp quote</a>}
      </div>
    </article>
  );
}
