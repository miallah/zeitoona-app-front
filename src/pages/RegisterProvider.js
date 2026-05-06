import React, { useState } from 'react';
import './RegisterStudent.css';
import { FaArrowLeft, FaGoogle, FaApple, FaXTwitter } from 'react-icons/fa6';
import { FaUserCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import universityImg from '../assets/university.png';
import logoImg from '../assets/logo.png';

function RegisterProvider() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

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
          <div className="back-btn" onClick={() => navigate('/login')}>
            <FaArrowLeft className="back-icon" />
          </div>
        </nav>

        <div className="rs-container">
          <div className="rs-form rs-step1">
            <h2 className="box-title">انشاء حساب</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label>الاسم الاول</label>
                <input type="text" placeholder="ادخل الاسم" />
              </div>
              <div className="form-group">
                <label>الاسم الاخير</label>
                <input type="text" placeholder="ادخل الاسم" />
              </div>
            </div>

            <div className="form-group" style={{ width: '100%' }}>
              <label>البريد الالكتروني</label>
              <input type="email" placeholder="ادخل البريد الالكتروني" />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>كلمة السر</label>
                <input type={showPassword ? 'text' : 'password'} placeholder="ادخل كلمة السر" />
              </div>
              <div className="form-group">
                <label>تأكيد كلمة السر</label>
                <input type={showPassword ? 'text' : 'password'} placeholder="ادخل كلمة السر" />
              </div>
            </div>

            <div className="remember-me" style={{ width: '100%' }}>
              <input type="checkbox" checked={showPassword} onChange={(e) => setShowPassword(e.target.checked)} />
              <label>اظهار كلمة السر</label>
            </div>

            <div className="login-buttons" style={{ width: '100%' }}>
              <button className="btn-register" onClick={() => navigate('/register/provider/step2')}>التالي</button>
              <button className="btn-login-submit" onClick={() => navigate('/login')}>تسجيل الدخول</button>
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

export default RegisterProvider;