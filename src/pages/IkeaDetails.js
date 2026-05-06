import React, { useEffect, useState } from 'react';
import './IkeaDetails.css';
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
import { MdOutlineStorefront, MdOutlineLocationOn, MdSearch, MdExpandMore } from 'react-icons/md';
import { RiRobot3Fill } from 'react-icons/ri';
import { HiOutlineShoppingBag } from 'react-icons/hi';
import { LuStore } from "react-icons/lu";

import ikea1 from '../assets/Ikea1.jpg';
import ikea2 from '../assets/Ikea2.jpg';
import ikea3 from '../assets/Ikea3.jpg';
import ikeaMap from '../assets/ikeaMap.png';
import housingNavImg from '../assets/housing&servicesNav.png';
import logoImg from '../assets/logo.png';

function IkeaDetails() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = [ikea1, ikea2, ikea3];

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
    window.open('https://www.google.com/maps/dir/?api=1&destination=IKEA+Amman', '_blank');
  };

  return (
    <div className="ikea-details-page">
      {/* Exact replica of the Housing & Services Hero Section */}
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

          {/* Replicating the Filter Bar for exact matching layout */}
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

      <div className="ikea-details-container animate-on-scroll">

        {/* Header Tags Section */}
        <div className="ikea-header-actions">
          <button className="send-message-btn">Send message</button>
          <div className="ikea-tags">
            <span className="tag-store">متجر</span>
            <span className="tag-name">ikea</span>
          </div>
        </div>

        {/* Main Info Board */}
        <div className="ikea-info-board">
          <div className="info-row top-row">
            <div className="info-pill">10:30am- 10pm</div>
            <div className="info-status-icon"><LuStore /> <span className="icon-subtext">OPEN</span></div>
            
            <div className="info-pill">friday</div>
            <div className="info-status-icon"><LuStore style={{opacity: 0.7}} /> <span className="icon-subtext">CLOSED</span></div>
            
            <div className="info-pill">064001000</div>
            <FaPhoneVolume className="row-icon" />
          </div>
          
          <div className="info-divider"></div>
          
          <div className="info-row bottom-row">
            <div className="info-pill">Ali Mohammed</div>
            <FaRegUser className="row-icon person-icon" />
            
            <div className="info-pill">2.0 km</div>
            <FaRoute className="row-icon route-icon" />
          </div>
        </div>

        {/* Image Mosaic / Carousel */}
        <div className="ikea-image-section">
          <button className="nav-arrow left" onClick={prevSlide}><FaChevronLeft /></button>
          <div className="ikea-image-grid">
            <div className="ikea-main-img-box">
              <img src={images[(currentSlide) % images.length]} alt="IKEA Showroom 1" />
            </div>
            <div className="ikea-main-img-box">
              <img src={images[(currentSlide + 1) % images.length]} alt="IKEA Showroom 2" />
            </div>
            <div className="ikea-main-img-box">
              <img src={images[(currentSlide + 2) % images.length]} alt="IKEA Showroom 3" />
            </div>
          </div>
          <button className="nav-arrow right" onClick={nextSlide}><FaChevronRight /></button>
        </div>

        {/* Bottom Button */}
        <div className="ikea-bottom-action">
          <button className="ikea-store-btn">ايكيا متجر للتسوق</button>
        </div>

        {/* Map Section - Matching University Info Style */}
        <div className="location-section">
          <div className="location-card animate-on-scroll" onClick={openMaps}>
            <h2>موقع إيكيا</h2>
            <p>طريق مطار الملكة علياء، عمان</p>
            <div className="map-wrapper">
               <img src={ikeaMap} alt="IKEA Map" className="uni-map-img" />
            </div>
          </div>
        </div>

      </div>

      {/* Standard Chatbot Icon matching other pages */}

      <Footer />
    </div>
  );
}

export default IkeaDetails;
