import React, { useEffect, useState } from 'react';
import './KhashokaDetails.css';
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

import kh1 from '../assets/KH1.png';
import kh2 from '../assets/KH2.png';
import kh3 from '../assets/KH3.png';
import kh4 from '../assets/KH4.png';
import ikeaMap from '../assets/ikeaMap.png'; // Same regional map
import housingNavImg from '../assets/housing&servicesNav.png';
import logoImg from '../assets/logo.png';

function KhashokaDetails() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = [kh1, kh2, kh3, kh4];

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
    window.open('https://www.google.com/maps/search/?api=1&query=Khashoka+Amman+Airport+Road', '_blank');
  };

  return (
    <div className="khashoka-details-page">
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

      <div className="khashoka-details-container animate-on-scroll">

        <div className="khashoka-header-actions">
          <button className="send-message-btn">Send message</button>
          <div className="khashoka-tags">
            <span className="tag-store">مطعم وكافيه</span>
            <span className="tag-name">KHASHOKA</span>
          </div>
        </div>

        <div className="khashoka-info-board">
          <div className="info-row top-row">
            <div className="info-pill">8AM - 11PM</div>
            <div className="info-status-icon"><LuStore /> <span className="icon-subtext">OPEN</span></div>
            
            <div className="info-pill">11PM - 7AM</div>
            <div className="info-status-icon"><LuStore style={{opacity: 0.7}} /> <span className="icon-subtext">CLOSED</span></div>
            
            <div className="info-pill">0797121211</div>
            <FaPhoneVolume className="row-icon" />
          </div>
          
          <div className="info-divider"></div>
          
          <div className="info-row bottom-row">
            <div className="info-pill">Khashoka Support</div>
            <FaRegUser className="row-icon person-icon" />
            
            <div className="info-pill">1.80 km</div>
            <FaRoute className="row-icon route-icon" />
          </div>
        </div>

        <div className="khashoka-image-section">
          <button className="nav-arrow left" onClick={prevSlide}><FaChevronLeft /></button>
          <div className="khashoka-image-grid">
            <div className="khashoka-main-img-box">
              <img src={images[(currentSlide) % images.length]} alt="Khashoka View 1" />
            </div>
            <div className="khashoka-main-img-box">
              <img src={images[(currentSlide + 1) % images.length]} alt="Khashoka View 2" />
            </div>
            <div className="khashoka-main-img-box">
              <img src={images[(currentSlide + 2) % images.length]} alt="Khashoka View 3" />
            </div>
          </div>
          <button className="nav-arrow right" onClick={nextSlide}><FaChevronRight /></button>
        </div>

        <div className="khashoka-bottom-action">
          <button className="khashoka-store-btn">خاشوقة - طعم الأصالة</button>
        </div>

        <div className="location-section">
          <div className="location-card animate-on-scroll" onClick={openMaps}>
            <h2>موقع خاشوقة</h2>
            <p>طريق مطار الملكة علياء، عمان</p>
            <div className="map-wrapper">
               <img src={ikeaMap} alt="Khashoka Map" className="uni-map-img" />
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

export default KhashokaDetails;
