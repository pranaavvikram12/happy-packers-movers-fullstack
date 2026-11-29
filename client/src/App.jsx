
import React,{useState,useEffect} from 'react';
import {Routes,Route,useLocation} from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import LogisticsPage from './pages/LogisticsPage';

import EnquiryModal from './components/EnquiryModal';
import './styles.css';
import './modal-trigger.css';
import './components/EnquiryModal.css';

const meta = {
  "/": {
    "title": "Happy Packers & Movers and Logistics — Best Packers and Movers in Coimbatore | All Over India",
    "description": "Happy Packers & Movers and Logistics — Coimbatore's trusted packers and movers. House, Office, Local Shifting, Car & Bike Transport, Packing & Unpacking. All Over India Service Available."
  },
  "/about": {
    "title": "About Us — Happy Packers & Movers and Logistics | Coimbatore",
    "description": "Happy Packers & Movers and Logistics — Coimbatore's most trusted packers and movers with a strong Pan-India network. House, Office, Vehicle Shifting & more."
  },
  "/services": {
    "title": "Our Services — Happy Packers & Movers and Logistics | Coimbatore",
    "description": "Complete range of relocation services by Happy Packers & Movers — House, Office & Local Shifting, Car & Bike Transport, Packing & Unpacking, A-Z Removings & Fittings. All Over India."
  },
  "/contact": {
    "title": "Contact Us — Happy Packers & Movers and Logistics | Coimbatore",
    "description": "Contact Happy Packers & Movers and Logistics, Coimbatore. Call +91 9894525335 or +91 9789397878. House, Office, Local Shifting, Car & Bike Transport. All Over India Service."
  },
  "/logistics": {
    "title": "Logistics Services — Happy Packers & Movers and Logistics | Coimbatore",
    "description": "Professional logistics services by Happy Packers & Movers and Logistics. Reliable goods transportation, cargo handling and delivery services across India."
  }
};

export default function App(){
  const [open,setOpen]=useState(false);
  const {pathname,hash}=useLocation();

  useEffect(()=>{
    const m=meta[pathname]||meta['/'];
    document.title=m.title;

    let d=document.querySelector('meta[name="description"]');
    if(!d){
      d=document.createElement('meta');
      d.name='description';
      document.head.appendChild(d);
    }
    d.content=m.description;

    if(hash)
      setTimeout(()=>document.getElementById(hash.slice(1))?.scrollIntoView(),100);
    else
      window.scrollTo(0,0);

  },[pathname,hash]);

  useEffect(()=>{
    if(sessionStorage.getItem('enquiryModalShown'))return;
    const t=setTimeout(()=>{
      setOpen(true);
      sessionStorage.setItem('enquiryModalShown','true');
    },2000);
    return ()=>clearTimeout(t);
  },[]);

  return <>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/about" element={<AboutPage/>}/>
      <Route path="/services" element={<ServicesPage/>}/>
      <Route path="/contact" element={<ContactPage/>}/>
      <Route path="/logistics" element={<LogisticsPage/>}/>
      <Route path="*" element={<HomePage/>}/>
    </Routes>

    <button
      type="button"
      className="enquiry-fab"
      onClick={()=>setOpen(true)}
    >
      📦 Quick Enquiry
    </button>

    <EnquiryModal
      isOpen={open}
      onClose={()=>setOpen(false)}
    />
  </>;
}
