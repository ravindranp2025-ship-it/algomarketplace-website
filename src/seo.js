import { guides, articles } from './content.js';
import { projects } from './projects.js';

export const origin = 'https://algomarketplace.in';
const brand = 'AlgoMarketplace.in';
const provider = { '@id': origin + '/#organization' };
export const pages = {
  '/': ['Custom Algo Trading Software Development in India', 'Hire AlgoMarketplace.in for Python trading tools, Tradetron strategies, MT5 Expert Advisors and broker integrations. Compare prices and try eight demos.'],
  '/services': ['Algo Trading Development Services', 'Compare Python, Pine Script, Tradetron, MT5 and OpenAlgo development. Find the right setup for NIFTY options, backtesting or a custom trading dashboard.'],
  '/pricing': ['Algo Development Pricing in India', 'Compare ₹6,000 Tradetron and MT5 EA packages, advanced custom algo software from ₹15,000 and separately quoted mobile apps. Review costs and request a quote.'],
  '/portfolio': ['Trading Dashboard and Algo Software Demos', 'Try eight simulated trading software demos, including options scanners, order flow charts, watchlists and mobile-friendly dashboards. Request a similar build.'],
  '/about': ['About Our Algo Software Developers', 'See how AlgoMarketplace.in scopes trading software, handles confidential requirements and tests broker integrations before delivery.'],
  '/contact': ['Contact an Algo Trading Developer', 'Request a development consultation by WhatsApp or email. Describe your platform, broker and software needs without sharing credentials.'],
};
for (const [path, page] of Object.entries({ ...guides, ...articles })) {
  pages[path] = [page.name, page.intro];
}
export const demos = Object.fromEntries(projects.map(project => [
  '/demos/' + project.file.slice(0, -5), project
]));

export function metadata(path) {
  const demo = demos[path];
  const guide = guides[path];
  const [name, description] = demo ? [demo.title + ' Demo', 'Simulated data only. ' + demo.description]
    : pages[path] || ['Page not found', 'Find software development services, pricing and demos.'];
  const title = name + ' | ' + brand;
  const url = origin + path;
  const image = origin + (demo ? '/demos/' + demo.image + '.png' : '/og-image.jpg');
  const organization = { ...provider, '@type': 'Organization', name: brand, url: origin + '/',
    logo: origin + '/Website.svg', email: 'dev@algomarketplace.in', telephone: '+919686928568' };
  const page = { '@type': path === '/about' ? 'AboutPage' : path === '/contact' ? 'ContactPage' : 'WebPage',
    '@id': url + '#page', name, description, url, image, publisher: provider };
  const graph = [organization, page];
  if (path === '/') graph.push({ '@type':'WebSite', name:brand, url, publisher:provider });
  if (path !== '/') {
    const crumbs = [['Home','/']];
    if (guide) crumbs.push(['Services','/services']);
    if (demo) crumbs.push(['Portfolio','/portfolio']);
    crumbs.push([name, path]);
    page.breadcrumb = { '@type':'BreadcrumbList', itemListElement: crumbs.map(([label, link], i) =>
      ({ '@type':'ListItem', position:i+1, name:label, item:origin+link })) };
  }
  if (guide || path === '/services' || path === '/pricing') {
    page.mainEntity = { '@type':'Service', name: guide?.name || 'Custom algo trading software development', description, provider, url };
    if (path === '/pricing') page.mainEntity.offers = ['Tradetron Strategy Development','MT5 EA Development'].map(name =>
      ({ '@type':'Offer', name, price:'6000', priceCurrency:'INR', url }));
  }
  if (path === '/portfolio') page.mainEntity = { '@type':'ItemList', itemListElement:
    Object.entries(demos).map(([link, item], i) => ({ '@type':'ListItem', position:i+1, name:item.title, url:origin+link })) };
  if (demo) page.mainEntity = { '@type':'WebApplication', name:demo.title, applicationCategory:'BusinessApplication',
    operatingSystem:'Web browser', description, screenshot:image, url, creator:provider };
  if (path === '/project-brief') page.mainEntity = { '@type':'Article', headline:name, description, author:provider, url };
  return { title, description, url, image, schema: { '@context':'https://schema.org', '@graph':graph } };
}

// All inputs are editorial content. Never use query strings in metadata.
export function head(path) {
  if (!Object.hasOwn(pages,path) && !Object.hasOwn(demos,path)) return '<title>Page not found | AlgoMarketplace.in</title><meta name="robots" content="noindex">';
  const { title, description, url, schema } = metadata(path);
  const image = origin + '/og-image.jpg';
  const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
  const tags = { description, robots:'index,follow,max-image-preview:large',
    'og:title':title, 'og:description':description, 'og:type':'website', 'og:site_name':brand, 'og:url':url, 'og:image':image,
    'og:image:width':'1200', 'og:image:height':'630', 'og:image:alt':brand, 'twitter:image:alt':brand,
    'twitter:card':'summary_large_image', 'twitter:title':title, 'twitter:description':description, 'twitter:image':image };
  return '<title>'+escape(title)+'</title><link rel="canonical" href="'+url+'">' +
    Object.entries(tags).map(([key,value]) => '<meta '+(key.startsWith('og:')?'property':'name')+'="'+key+'" content="'+escape(value)+'">').join('\n') +
    '<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>';
}
