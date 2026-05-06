import React, { useEffect, useState } from 'react';
import './HousingDetails.css';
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

import mainImg from '../assets/housing3.png';
import ikeaMap from '../assets/ikeaMap.png'; // Regional map placeholder
import housingNavImg from '../assets/housing&servicesNav.png';
import logoImg from '../assets/logo.png';

function Housing3Details() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = [mainImg, mainImg, mainImg];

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
    window.open('https://www.google.com/maps/search/?api=1&query=Amman+Rjm+Omaish', '_blank');
  };

  return (
    <div className="housing-details-page">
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
                   <option value="plaza">المجمعات التجارية</option>
                   <option value="restaurants">المطاعم والخدمات</option>
                   <option value="housing" selected>السكنات</option>
                </select>
              </div>

              <div className="filter-bar-item has-icon">
                <MdExpandMore />
                <select defaultValue="">
                  <option value="" disabled hidden>السكن أو المنطقة</option>
                  <option value="amman" selected>عمان</option>
                  <option value="irbid">إربد</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="housing-details-container animate-on-scroll">

        <div className="housing-header-actions">
          <button className="send-message-btn">Send message</button>
          <div className="housing-tags">
            <span className="tag-store">سكن طلابي</span>
            <span className="tag-name">فلل متلاصق-رجم عميش-</span>
          </div>
        </div>

        <div className="housing-info-board">
          <div className="info-row top-row">
            <div className="info-pill">Available</div>
            <div className="info-status-icon"><LuStore /> <span className="icon-subtext">STATUS</span></div>
            
            <div className="info-pill">Monthly/Yearly</div>
            <div className="info-status-icon"><LuStore /> <span className="icon-subtext">RENT</span></div>
            
            <div className="info-pill">0790000000</div>
            <FaPhoneVolume className="row-icon" />
          </div>
          
          <div className="info-divider"></div>
          
          <div className="info-row bottom-row">
            <div className="info-pill">Housing Management</div>
            <FaRegUser className="row-icon person-icon" />
            
            <div className="info-pill">Amman</div>
            <FaRoute className="row-icon route-icon" />
          </div>
        </div>

        <div className="housing-image-section">
          <button className="nav-arrow left" onClick={prevSlide}><FaChevronLeft /></button>
          <div className="housing-image-grid">
            <div className="housing-main-img-box">
              <img src={images[(currentSlide) % images.length]} alt="Housing View 1" style={{ objectFit: 'cover' }} />
            </div>
            <div className="housing-main-img-box">
              <img src={images[(currentSlide + 1) % images.length]} alt="Housing View 2" style={{ objectFit: 'cover' }} />
            </div>
            <div className="housing-main-img-box">
              <img src={images[(currentSlide + 2) % images.length]} alt="Housing View 3" style={{ objectFit: 'cover' }} />
            </div>
          </div>
          <button className="nav-arrow right" onClick={nextSlide}><FaChevronRight /></button>
        </div>

        <div className="housing-bottom-action">
          <button className="housing-store-btn">650JD / Month</button>
        </div>

        <div className="location-section">
          <div className="location-card animate-on-scroll" onClick={openMaps}>
            <h2>الموقع</h2>
            <p>عمان - رجم عميش</p>
            <div className="map-wrapper">
               <img src={ikeaMap} alt="Housing Map" className="uni-map-img" />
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

export default Housing3Details;
