import React, { useEffect, useState } from 'react';
import './AlameedDetails.css';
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
import { LuStore } from "react-icons/lu";

import a1 from '../assets/Alameed1.png';
import a2 from '../assets/Alameed2.png';
import a3 from '../assets/ALameed3.jpg';
import ikeaMap from '../assets/ikeaMap.png'; // Regional map
import housingNavImg from '../assets/housing&servicesNav.png';
import logoImg from '../assets/logo.png';

function AlameedDetails() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = [a1, a2, a3];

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
    window.open('https://www.google.com/maps/search/?api=1&query=Alameed+Coffee+Amman+Airport+Road', '_blank');
  };

  return (
    <div className="alameed-details-page">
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

      <div className="alameed-details-container animate-on-scroll">

        <div className="alameed-header-actions">
          <button className="send-message-btn">Send message</button>
          <div className="alameed-tags">
            <span className="tag-store">قهوة ومحامص</span>
            <span className="tag-name">بن العميد</span>
          </div>
        </div>

        <div className="alameed-info-board">
          <div className="info-row top-row">
            <div className="info-pill">24/7</div>
            <div className="info-status-icon"><LuStore /> <span className="icon-subtext">OPEN</span></div>
            
            <div className="info-pill">-</div>
            <div className="info-status-icon"><LuStore /> <span className="icon-subtext">OPEN</span></div>
            
            <div className="info-pill">060034185</div>
            <FaPhoneVolume className="row-icon" />
          </div>
          
          <div className="info-divider"></div>
          
          <div className="info-row bottom-row">
            <div className="info-pill">Alameed Support</div>
            <FaRegUser className="row-icon person-icon" />
            
            <div className="info-pill">12km</div>
            <FaRoute className="row-icon route-icon" />
          </div>
        </div>

        <div className="alameed-image-section">
          <button className="nav-arrow left" onClick={prevSlide}><FaChevronLeft /></button>
          <div className="alameed-image-grid">
            <div className="alameed-main-img-box">
              <img src={images[(currentSlide) % images.length]} alt="Alameed Coffee 1" />
            </div>
            <div className="alameed-main-img-box">
              <img src={images[(currentSlide + 1) % images.length]} alt="Alameed Coffee 2" />
            </div>
            <div className="alameed-main-img-box">
              <img src={images[(currentSlide + 2) % images.length]} alt="Alameed Coffee 3" />
            </div>
          </div>
          <button className="nav-arrow right" onClick={nextSlide}><FaChevronRight /></button>
        </div>

        <div className="alameed-bottom-action">
          <button className="alameed-store-btn">بن العميد - محامص وكافيه</button>
        </div>

        <div className="location-section">
          <div className="location-card animate-on-scroll" onClick={openMaps}>
            <h2>موقع بن العميد</h2>
            <p>طريق مطار الملكة علياء، عمان</p>
            <div className="map-wrapper">
               <img src={ikeaMap} alt="Alameed Map" className="uni-map-img" />
            </div>
          </div>
        </div>

      </div>


      <Footer />
    </div>
  );
}

export default AlameedDetails;
