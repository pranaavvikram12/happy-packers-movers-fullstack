import React, {useEffect} from 'react';
import parse, {domToReact, Element} from 'html-react-parser';
import {Link, useLocation} from 'react-router-dom';

const routes = {'index.html':'/','about.html':'/about','services.html':'/services','contact.html':'/contact'};

// Text left behind when HTML comments (<!-- Top Bar -->) lost their <!-- --> wrappers
const LEAKED_LABELS = new Set([
  'Top Bar','Enquiry Modal','Navbar','Hero','Services Overview','Why Choose Us',
  'CTA Banner','CTA','Footer','WhatsApp FAB','Our Story','Values','Team',
  'Visiting Card Style Contact Section','House Shifting','Office Shifting',
  'Car & Bike Transport','Packing & Unpacking','A-Z Removings & Fittings'
]);

export default function LegacyPage({markup}) {
 const {pathname}=useLocation();
 useEffect(()=>{
  const onScroll=()=>{const nav=document.querySelector('.navbar');const top=document.querySelector('.top-bar');if(nav){nav.style.top=Math.max((top?.offsetHeight||0)-window.scrollY,0)+'px';nav.classList.toggle('scrolled',window.scrollY>50)}};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  const observer=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting){item.target.classList.add('visible');observer.unobserve(item.target)}}),{threshold:.08});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  return ()=>{window.removeEventListener('scroll',onScroll);observer.disconnect()};
 },[pathname]);

 const options={replace(node){
  // Remove leaked comment labels (text wrapped in newlines, matching a known label)
  // (handles several labels merged into one text node, e.g. "Enquiry Modal \n\n Navbar")
  if (node.type === 'text' && /^\s*\n/.test(node.data) && /\n\s*$/.test(node.data)) {
    const lines = node.data.split('\n').map(l => l.trim()).filter(Boolean);
    if (lines.length && lines.every(l => LEAKED_LABELS.has(l))) return <></>;
  }

  if(!(node instanceof Element))return;
  const a=node.attribs||{};
  if(node.name==='a' && a.href){const [file,hash]=a.href.split('#');if(routes[file])return <Link to={routes[file]+(hash?'#'+hash:'')} className={a.class||''}>{domToReact(node.children,options)}</Link>;
  if(a.href==='#')return <span className={a.class||''}>{domToReact(node.children,options)}</span>;
  }
  if(a.class?.includes('nav-toggle'))return <button type="button" className={a.class} aria-label="Toggle navigation" onClick={()=>document.querySelector('.nav-links')?.classList.toggle('open')}>{domToReact(node.children,options)}</button>;
  if(a.src?.startsWith('assets/'))return React.createElement(node.name,{...a,src:'/'+a.src,className:a.class});
 }};

 return <>{parse(markup,options)}</>;
}