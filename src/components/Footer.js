import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Footer.css';
import { FaMapPin } from 'react-icons/fa';
import { FaPhoneVolume, FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { ImTelegram } from 'react-icons/im';
import { RiWhatsappFill } from 'react-icons/ri';

function Footer() {
  const navigate = useNavigate();
  return (
    <footer className="footer">

      {/* الكونتينر الداخلي - أفتح وشفاف */}
      <div className="footer-inner">
        <div className="footer-container">

          {/* العمود الأول - روابط سريعة */}
          <div className="footer-col">
            <h4>روابط سريعة</h4>
            <ul>
              <li>معلومات الجامعه</li>
              <li>التقديم للجامعه</li>
              <li>السكن و الاقامة</li>
              <li style={{ cursor: 'pointer' }} onClick={() => navigate('/transport-guide')}>دليل النقل</li>
            </ul>
          </div>

          {/* العمود الثاني - جهات الاتصال */}
          <div className="footer-col">
            <h4>جهات الاتصال</h4>
            <ul className="contact-list">
              <li>
                <FaMapPin className="contact-icon" />
                <span>عمان , الاردن</span>
              </li>
              <li>
                <FaPhoneVolume className="contact-icon" />
                <span>+967 878 6574</span>
              </li>
              <li>
                <MdEmail className="contact-icon" />
                <span>ALZytoonah@email.com</span>
              </li>
            </ul>
          </div>

          {/* العمود الثالث - النشرة الاخبارية */}
          <div className="footer-col">
            <h4>النشرة الاخبارية</h4>
            <p>اشترك حتى تحصل على اخر الاخبار</p>
            <div className="newsletter">
              <button className="newsletter-btn">
                <ImTelegram />
              </button>
              <input type="text" placeholder="" />
            </div>
          </div>

        </div>
      </div>

      {/* الجزء السفلي - حقوق + سوشيال */}
      <div className="footer-bottom">
        <p>© جميع الحقوق محفوظة</p>
        <div className="social-icons">
          <FaFacebook className="social-icon" />
          <FaTwitter className="social-icon" />
          <FaLinkedin className="social-icon" />
          <RiWhatsappFill className="social-icon" />
        </div>
      </div>

    </footer>
  );
}

export default Footer;