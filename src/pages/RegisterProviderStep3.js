import React, { useState } from 'react';
import './RegisterStudentStep3.css';
import { FaArrowLeft, FaGoogle, FaApple, FaXTwitter, FaRegImage } from 'react-icons/fa6';
import { FaUserCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import universityImg from '../assets/university.png';
import logoImg from '../assets/logo.png';

function RegisterProviderStep3() {
  const navigate = useNavigate();
  const [termsAccepted, setTermsAccepted] = useState(false);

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
          <div className="back-btn" onClick={() => navigate('/register/provider/step2')}>
            <FaArrowLeft className="back-icon" />
          </div>
        </nav>

        <div className="rs-container">
          <div className="rs-form rs-step1">
            <h2 className="box-title">انشاء حساب</h2>

            <div className="form-group" style={{ width: '100%', marginBottom: '10px' }}>
              <label style={{ textAlign: 'center', width: '100%', display: 'block', fontSize: '13px' }}>الصورة الشخصية (اختيارية)</label>
              <div className="upload-area" style={{ height: '140px' }}>
                <FaRegImage className="upload-icon" style={{ fontSize: '40px' }} />
              </div>
            </div>

            <div className="terms-checkbox">
              <input
                type="checkbox"
                id="terms"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
              />
              <label htmlFor="terms">اوافق على الشروط و الاحكام</label>
            </div>

            <div className="login-buttons" style={{ width: '100%' }}>
              <button className="btn-register" onClick={() => navigate('/')}>انشاء الحساب</button>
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

export default RegisterProviderStep3;
