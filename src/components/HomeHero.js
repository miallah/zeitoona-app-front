import React from 'react';
import './Navbar.css'; // Reusing Navbar.css for hero styles
import TopBar from './TopBar';
import { useNavigate } from 'react-router-dom';
import universityImg from '../assets/university.png';
import logoImg from '../assets/logo.png';

function HomeHero() {
  const navigate = useNavigate();

  return (
    <div className="hero-section" style={{ backgroundImage: `url(${universityImg})` }}>
      <div className="hero-overlay">
        <TopBar />

        <div className="hero-content">
          <div className="hero-text">
            <h1>منصة ذكية للطلاب الوافدين في جامعة الزيتونة الأردنية</h1>
            <p>منصة كاملة لدعم الطلاب الدوليين <br /> و استقرارهم بالجامعات الأردنية</p>
            <div className="hero-buttons">
              <button className="btn-login" onClick={() => navigate('/login')}>
                تسجيل الدخول
              </button>
              <button
                className="btn-start"
                onClick={() => {
                  const el = document.getElementById('features-section');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                ◀ ابدأ رحلتك الان
              </button>
            </div>
          </div>

          <div className="hero-logo">
            <img src={logoImg} alt="لوغو جامعة الزيتونة" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeHero;
