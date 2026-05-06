import React, { useEffect, useState } from 'react';
import './PromenadeDetails.css';
import '../components/Navbar.css';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import { 
  FaPhoneVolume, 
  FaRegUser, 
  FaRoute, 
  FaChevronLeft, 
  FaChevronRight
} from 'react-icons/fa';
import { MdSearch, MdExpandMore } from 'react-icons/md';
import { RiRobot3Fill } from 'react-icons/ri';
import { LuStore } from "react-icons/lu";

import p1 from '../assets/p1.png';
import p2 from '../assets/p2.png';
import p3 from '../assets/p3.png';
import ikeaMap from '../assets/ikeaMap.png'; 
import housingNavImg from '../assets/housing&servicesNav.png';
import logoImg from '../assets/logo.png';

function PromenadeDetails() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = [p1, p2, p3];

  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);

  const openMaps = () => {
    window.open('https://www.google.com/maps/search/?api=1&query=The+Promenade+Amman+Airport+Road', '_blank');
  };

  return (
    <div className="promenade-details-page">
      <div className="hero-section animate-on-scroll" style={{ backgroundImage: `url(${housingNavImg})` }}>
        <div className="hero-overlay">
          <TopBar />

          <div className="hero-content">
            <div className="hero-text">
              <h1>السكن والخدمات</h1>
              <p>منصة كاملة لدعم الطلاب الدوليين <br /> و استقرارهم بالجامعات الأردنية</p>
            </div>

            <div className="hero-logo">
              <img src={logoImg} alt="لوغو جامعة الزيتونة" />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', width: '100%', marginBottom: '60px', marginTop: '-10px' }}>
            <div className="filter-bar-container">
              <div className="filter-bar-item" style={{ flex: 1.5 }}>
                <div className="search-wrapper">
                  <MdSearch className="search-icon" />
                  <input type="text" className="filter-search-input" placeholder="بحث" />
                </div>
              </div>

              <div className="filter-bar-item has-icon">
                <MdExpandMore />
                <select defaultValue="">
                  <option value="" disabled hidden>نقطة مرجعية (الجامعة)</option>
                  <option value="znu">جامعة الزيتونة</option>
                  <option value="other">نقطة أخرى</option>
                </select>
              </div>

              <div className="filter-bar-item has-icon">
                <MdExpandMore />
                <select defaultValue="">
                  <option value="" disabled hidden>الخدمات</option>
                  <option value="restaurants">المطاعم والخدمات</option>
                  <option value="housing">السكنات</option>
                </select>
              </div>

              <div className="filter-bar-item has-icon">
                <MdExpandMore />
                <select defaultValue="">
                  <option value="" disabled hidden>السكن أو المنطقة</option>
                  <option value="amman">عمان</option>
                  <option value="irbid">إربد</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="promenade-details-container animate-on-scroll">

        <div className="promenade-header-actions">
          <button className="send-message-btn">Send message</button>
          <div className="promenade-tags">
            <span className="tag-store">تجمع تجاري</span>
            <span className="tag-name">THE PROMENADE</span>
          </div>
        </div>

        <div className="promenade-info-board">
          <div className="info-row top-row">
            <div className="info-pill">1PM - 12AM</div>
            <div className="info-status-icon"><LuStore /> <span className="icon-subtext">OPEN</span></div>
            
            <div className="info-pill">1AM - 12PM</div>
            <div className="info-status-icon"><LuStore style={{opacity: 0.7}} /> <span className="icon-subtext">CLOSED</span></div>
            
            <div className="info-pill">065828838</div>
            <FaPhoneVolume className="row-icon" />
          </div>
          
          <div className="info-divider"></div>
          
          <div className="info-row bottom-row">
            <div className="info-pill">Promenade Support</div>
            <FaRegUser className="row-icon person-icon" />
            
            <div className="info-pill">1.20 km</div>
            <FaRoute className="row-icon route-icon" />
          </div>
        </div>

        <div className="promenade-image-section">
          <button className="nav-arrow left" onClick={prevSlide}><FaChevronLeft /></button>
          <div className="promenade-image-grid">
            <div className="promenade-main-img-box">
              <img src={images[(currentSlide) % images.length]} alt="The Promenade View 1" />
            </div>
            <div className="promenade-main-img-box">
              <img src={images[(currentSlide + 1) % images.length]} alt="The Promenade View 2" />
            </div>
            <div className="promenade-main-img-box">
              <img src={images[(currentSlide + 2) % images.length]} alt="The Promenade View 3" />
            </div>
          </div>
          <button className="nav-arrow right" onClick={nextSlide}><FaChevronRight /></button>
        </div>

        <div className="promenade-bottom-action">
          <button className="promenade-store-btn">The Promenade - وجهتك الأولى</button>
        </div>

        <div className="location-section">
          <div className="location-card animate-on-scroll" onClick={openMaps}>
            <h2>موقع مجمع بروميناد</h2>
            <p>طريق مطار الملكة علياء، عمان</p>
            <div className="map-wrapper">
               <img src={ikeaMap} alt="The Promenade Map" className="uni-map-img" />
            </div>
          </div>
        </div>

      </div>

      <div className="ai-robot">
        <RiRobot3Fill className="robot-icon" />
      </div>

      <Footer />
    </div>
  );
}

export default PromenadeDetails;
