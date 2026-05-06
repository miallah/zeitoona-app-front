import React, { useState } from 'react';
import './TopBar.css';
import { FaBars, FaUserCircle } from 'react-icons/fa';
import { useNavigate, useLocation } from 'react-router-dom';
import SlideMenu from './SlideMenu';

function TopBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // حالة بيانات المستخدم (فارغة افتراضياً لتكون جاهزة للربط مع الـ Backend)
  const [userData, setUserData] = useState(null);

  return (
    <>
      <nav className="topbar-nav">
        {/* يسار - أيقونة القائمة */}
        <div className="navbar-left" onClick={() => setIsMenuOpen(true)}>
          <FaBars className="menu-icon" />
        </div>

      {/* وسط - روابط التنقل */}
      <ul className="topbar-links">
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
          className={(location.pathname === '/housing-services' || location.pathname.startsWith('/service/')) ? 'active' : ''}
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
              {userData ? (
                <>
                  <p className="popup-name">{userData.name}</p>
                  <p className="popup-role">{userData.role}</p>
                </>
              ) : (
                <>
                  <p className="popup-name" style={{ opacity: 0.9 }}>اسم المستخدم</p>
                  <p className="popup-role" style={{ opacity: 0.7, fontSize: '12px' }}>لم يتم إدخال البيانات بعد</p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
      </nav>

      {/* المنيو الجانبي الجديد الذي يظهر فوق كل شيء */}
      <SlideMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}

export default TopBar;
