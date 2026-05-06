import React, { useState } from 'react';
import './RegisterStudentStep2.css';
import { FaArrowLeft, FaGoogle, FaApple, FaXTwitter } from 'react-icons/fa6';
import { FaUserCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import universityImg from '../assets/university.png';
import logoImg from '../assets/logo.png';

function RegisterProviderStep2() {
  const navigate = useNavigate();
  const [showGenderDropdown, setShowGenderDropdown] = useState(false);
  const [gender, setGender] = useState('');

  return (
    <div className="reg-page" style={{ backgroundImage: `url(${universityImg})` }}>
      <div className="reg-overlay">
        <nav className="login-navbar">
          <div className="login-profile">
            <FaUserCircle className="profile-icon" />
          </div>
          <ul className="login-nav-links">
            <li>الرئيسية</li>
            <li>معلومات الجامعه</li>
            <li>التقديم الالكتروني</li>
            <li>السكن و الخدمات</li>
            <li>دليل النقل</li>
            <li>البرامج الاكاديمية</li>
          </ul>
          <div className="back-btn" onClick={() => navigate('/register/provider')}>
            <FaArrowLeft className="back-icon" />
          </div>
        </nav>

        <div className="rs-container">
          <div className="rs-form">
            <h2 className="box-title">انشاء حساب</h2>

            <div className="form-group" style={{ width: '100%' }}>
              <label>تاريخ الميلاد</label>
              <div className="date-input-wrapper">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="4" width="18" height="18" rx="3" stroke="rgba(255,255,255,0.7)" strokeWidth="1.6" />
                  <path d="M3 9h18" stroke="rgba(255,255,255,0.7)" strokeWidth="1.6" />
                  <path d="M8 2v4M16 2v4" stroke="rgba(255,255,255,0.7)" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                <input type="text" placeholder="mm/dd/yyyy" style={{ textAlign: 'center' }} />
              </div>
            </div>

            <div className="form-group" style={{ width: '100%' }}>
              <label>الجنس</label>
              <div className="custom-select">
                <div className="custom-select-btn" onClick={() => setShowGenderDropdown(!showGenderDropdown)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M6 9l6 6 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{gender || 'Female / Male'}</span>
                </div>
                {showGenderDropdown && (
                  <ul className="custom-dropdown">
                    <li onClick={() => { setGender('ذكر'); setShowGenderDropdown(false); }}>ذكر</li>
                    <li onClick={() => { setGender('أنثى'); setShowGenderDropdown(false); }}>أنثى</li>
                  </ul>
                )}
              </div>
            </div>

            <div className="form-group" style={{ width: '100%' }}>
              <label>رقم الهاتف</label>
              <input type="tel" placeholder="ادخل رقم الهاتف" dir="rtl" />
            </div>

            <div className="login-buttons" style={{ width: '100%', marginTop: '20px' }}>
              <button className="btn-register" onClick={() => navigate('/register/provider/step3')}>التالي</button>
              <button className="btn-login-submit" onClick={() => navigate('/login')}>تسجيل الدخول</button>
            </div>

            <div className="social-icons">
              <FaGoogle size={20} /><FaApple size={20} /><FaXTwitter size={20} />
            </div>
          </div>

          <div className="rs-logo">
            <div className="rs-logo-inner">
              <div className="rs-logo-panel">
                <img src={logoImg} alt="لوغو" className="rs-logo-img" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterProviderStep2;
