import React, { useState } from 'react';
import './NotificationsPage.css';
import '../components/Navbar.css';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import { FaBell, FaInfoCircle } from 'react-icons/fa';
import universityImg from '../assets/university.png';
import logoImg from '../assets/logo.png';

function NotificationsPage() {
  // بيانات الإشعارات (فارغة حالياً لتجهيزها للربط مع الـ Backend)
  const [notifications, setNotifications] = useState([]);

  return (
    <div className="notifications-page-wrapper">
      {/* قسم الهيرو العلوي مطابق لتصميم الموقع */}
      <div className="hero-section profile-hero animate-on-scroll" style={{ backgroundImage: `url(${universityImg})` }}>
        <div className="hero-overlay">
          <TopBar />
          <div className="hero-content profile-hero-content">
            <div className="hero-text">
              <h1>الإشعارات</h1>
              <p>تابع أحدث التنبيهات والتحديثات الخاصة بحسابك هنا</p>
            </div>
            <div className="hero-logo">
              <img src={logoImg} alt="لوغو جامعة الزيتونة" />
            </div>
          </div>
        </div>
      </div>

      <div className="notifications-container animate-on-scroll">
        <div className="notifications-card glass-morphism">
          <h2><FaBell /> أحدث الإشعارات</h2>
          
          <div className="notifications-list">
            {notifications.length === 0 ? (
              // Empty State
              <div className="empty-state">
                <FaInfoCircle className="empty-icon" />
                <h3>لا توجد إشعارات حالياً</h3>
                <p>سيتم عرض الإشعارات هنا فور توفرها أو عند إرسالها من النظام</p>
              </div>
            ) : (
              // Dynamic Notification List
              notifications.map((notif, index) => (
                <div key={index} className="notification-item glass-morphism">
                  <div className="notification-icon"><FaBell /></div>
                  <div className="notification-text">
                    <p>{notif.message}</p>
                    <span className="time">{notif.time}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

export default NotificationsPage;
