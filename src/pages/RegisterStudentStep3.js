import React, { useState } from 'react';
import './RegisterStudent.css';
import { FaArrowLeft } from 'react-icons/fa6';
import { FaUserCircle } from 'react-icons/fa';
import { FaGoogle, FaApple, FaXTwitter } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
import universityImg from '../assets/university.png';
import logoImg from '../assets/logo.png';

function RegisterStudentStep3() {
  const navigate = useNavigate();

  const [personality, setPersonality] = useState('متوازن');
  const [hobby, setHobby] = useState('');
  const [location, setLocation] = useState('عمان');

  const [persOpen, setPersOpen] = useState(false);
  const [locOpen, setLocOpen] = useState(false);

  const persOptions = ['متوازن', 'اجتماعي', 'انطوائي', 'قيادي'];
  const locOptions = ['عمان', 'اربد', 'الزرقاء', 'المفرق', 'جرش', 'عجلون', 'البلقاء', 'مادبا', 'الكرك', 'الطفيلة', 'معان', 'العقبة'];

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
          <div className="back-btn" onClick={() => navigate('/register/student/step2')}>
            <FaArrowLeft className="back-icon" />
          </div>
        </nav>

        <div className="rs-container">

          <div className="rs-form rs-step1">
            <h2 className="box-title">انشاء حساب</h2>
            
            <div className="form-group" style={{ width: '100%' }}>
              <label>نوع الشخصية</label>
              <div className="custom-select">
                <button className="custom-select-btn" onClick={(e) => { e.preventDefault(); setPersOpen(!persOpen); setLocOpen(false); }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M6 9l6 6 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{personality}</span>
                </button>
                {persOpen && (
                  <ul className="custom-dropdown">
                    {persOptions.map((opt) => (
                      <li key={opt} onClick={() => { setPersonality(opt); setPersOpen(false); }}>{opt}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="form-group" style={{ width: '100%' }}>
              <label>الهوايات</label>
              <input type="text" placeholder="ادخل هوايتك المفضلة" value={hobby} onChange={(e) => setHobby(e.target.value)} dir="rtl" />
            </div>

            <div className="form-group" style={{ width: '100%' }}>
              <label>الموقع</label>
              <div className="custom-select">
                <button className="custom-select-btn" onClick={(e) => { e.preventDefault(); setLocOpen(!locOpen); setPersOpen(false); }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M6 9l6 6 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{location}</span>
                </button>
                {locOpen && (
                  <ul className="custom-dropdown">
                    {locOptions.map((opt) => (
                      <li key={opt} onClick={() => { setLocation(opt); setLocOpen(false); }}>{opt}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="login-buttons" style={{ width: '100%', marginTop: '10px' }}>
              <button className="btn-register" onClick={(e) => { e.preventDefault(); /* submit action */ navigate('/'); }}>التالي</button>
              <button className="btn-login-submit" onClick={(e) => { e.preventDefault(); navigate('/login'); }}>تسجيل الدخول</button>
            </div>
            
            <div className="social-icons">
              <FaGoogle size={20} /><FaApple size={20} /><FaXTwitter size={20} />
            </div>
          </div>

          <div className="rs-logo">
            <div className="rs-logo-inner">
              <div className="rs-logo-panel rs-logo-right">
                <img src={logoImg} alt="لوغو" className="rs-logo-img" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default RegisterStudentStep3;
