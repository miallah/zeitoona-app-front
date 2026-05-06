import React, { useState } from 'react';
import './Navbar.css';
// استيراد الأيقونات
import { FaBars, FaUserCircle } from 'react-icons/fa';
// استيراد React Router للتنقل بين الصفحات
import { useNavigate, useLocation } from 'react-router-dom';
// استيراد صورة الجامعة كخلفية
import universityImg from '../assets/university.png';
// استيراد لوغو الجامعة
import logoImg from '../assets/logo.png';
// استيراد المنيو الجانبي الجديد
import SlideMenu from './SlideMenu';

function Navbar() {
  // هوك التنقل بين الصفحات
  const navigate = useNavigate();
  const location = useLocation();
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // بيانات المستخدم الوهمية
  const user = {
    name: 'عبدالرحمن محمد',
    role: 'طالب' // يمكن أن يكون: طالب، مزود خدمة، مزود سكن
  };

  return (
    // القسم الكامل - صورة الجامعة + المنيو
    <div className="hero-section" style={{ backgroundImage: `url(${universityImg})` }}>

      {/* طبقة شفافة داكنة فوق الصورة */}
      <div className="hero-overlay">

        {/* شريط المنيو */}
        <nav className="navbar">

          {/* يسار - أيقونة القائمة */}
          <div className="navbar-left" onClick={() => setIsMenuOpen(true)}>
            <FaBars className="menu-icon" />
          </div>

          {/* وسط - روابط التنقل */}
          <ul className="navbar-links">
            <li
              className={location.pathname === '/' ? 'active' : ''}
              onClick={() => navigate('/')}
            >
              الرئيسية
            </li>
            <li
              className={location.pathname === '/university-info' ? 'active' : ''}
              onClick={() => navigate('/university-info')}
            >
              معلومات الجامعه
            </li>
            <li
              className={location.pathname === '/online-admission' ? 'active' : ''}
              onClick={() => navigate('/online-admission')}
            >
              التقديم الالكتروني
            </li>
            <li
              className={location.pathname === '/housing-services' ? 'active' : ''}
              onClick={() => navigate('/housing-services')}
            >
              السكن و الخدمات
            </li>
            <li
              className={location.pathname === '/transport-guide' ? 'active' : ''}
              onClick={() => navigate('/transport-guide')}
            >
              دليل النقل
            </li>
            <li
              className={location.pathname === '/academic-programs' ? 'active' : ''}
              onClick={() => navigate('/academic-programs')}
            >
              البرامج الاكاديمية
            </li>
          </ul>

          {/* يمين - أيقونة البروفايل مع البوب اب */}
          <div
            className="navbar-right"
            onMouseEnter={() => setShowProfilePopup(true)}
            onMouseLeave={() => setShowProfilePopup(false)}
          >
            <div className="profile-wrapper" onClick={() => navigate('/profile')} style={{ cursor: 'pointer' }}>
              <FaUserCircle className="profile-icon" />
              {showProfilePopup && (
                <div className="profile-popup">
                  <div className="popup-arrow"></div>
                  <p className="popup-name">{user.name}</p>
                  <p className="popup-role">{user.role}</p>
                </div>
              )}
            </div>
          </div>

        </nav>

        {/* محتوى الهيرو - النص يمين، اللوغو يسار */}
        <div className="hero-content">

          {/* النص والأزرار - يمين */}
          <div className="hero-text">
            <h1>منصة ذكية للطلاب الوافدين في جامعة الزيتونة الأردنية</h1>
            <p>منصة كاملة لدعم الطلاب الدوليين <br /> و استقرارهم بالجامعات الأردنية</p>
            {/* خط أبيض تحت الفقرة */}
            <div className="p-line"></div>
            <div className="hero-buttons">
              {/* زر تسجيل الدخول - ينقل لصفحة Login */}
              <button className="btn-login" onClick={() => navigate('/login')}>
                تسجيل الدخول
              </button>
              {/* زر ابدأ رحلتك - يمرر للأسفل للكروت */}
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

          {/* لوغو الجامعة - يسار */}
          <div className="hero-logo">
            <img src={logoImg} alt="لوغو جامعة الزيتونة" />
          </div>

        </div>
      </div>

      {/* المنيو الجانبي الجديد الذي يظهر فوق كل شيء */}
      <SlideMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

    </div>
  );
}

export default Navbar;
