import React, { useState, useEffect } from 'react';
import './TransportGuide.css';
import TopBar from '../components/TopBar';
import { FaBusAlt, FaPhoneAlt, FaMapMarkerAlt, FaExternalLinkAlt } from 'react-icons/fa';
import housingNavImg from '../assets/housing&servicesNav.png';
import logoImg from '../assets/logo.png';
import uniMap from '../assets/uni_map.png'; // Using University map
import Footer from '../components/Footer';

function TransportGuide() {
  const [activeTab, setActiveTab] = useState('universityBus');
  const [showTrackingPopup, setShowTrackingPopup] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState('');

  const gpsTrackingUrl = "https://gpsrb.telecomcube.com/mobile/index.php";
  const credentials = {
    user: "zuj@buses.un",
    pass: "z@123456"
  };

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

  const handleTrackingClick = () => {
    setShowTrackingPopup(true);
  };

  const handleCopy = (text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedMessage('تم النسخ');
        setTimeout(() => setCopiedMessage(''), 2000);
      }).catch(err => console.error('Copy failed', err));
    }
  };

  const openTrackingSystem = () => {
    window.open(gpsTrackingUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="transport-page">
      <div className="hero-section animate-on-scroll" style={{ backgroundImage: `url(${housingNavImg})` }}>
        <div className="hero-overlay">
          <TopBar />

          <div className="hero-content">
            <div className="hero-text">
              <h1>دليل النقل</h1>
              <p>منصة كاملة لدعم الطلاب الدوليين <br /> و استقرارهم بالجامعات الأردنية</p>

              <div style={{ display: 'flex', gap: '15px', alignItems: 'center', direction: 'rtl', marginTop: '80px' }}>
                <button
                  className={`btn-login-global ${activeTab === 'universityBus' ? 'active-tab-glow' : 'inactive-tab'}`}
                  onClick={() => setActiveTab('universityBus')}
                  style={{ width: 'auto', minWidth: '160px' }}
                >
                  <FaBusAlt style={{ fontSize: '18px' }} />
                  الباص الجامعي
                </button>
                
                <button
                  className={`btn-start-global ${activeTab === 'publicTransport' ? 'active-tab-glow' : 'inactive-tab'}`}
                  onClick={() => setActiveTab('publicTransport')}
                  style={{ width: 'auto', minWidth: '160px' }}
                >
                  <FaBusAlt style={{ fontSize: '18px' }} />
                  النقل العام
                </button>
              </div>
            </div>

            <div className="hero-logo">
              <img src={logoImg} alt="لوغو جامعة الزيتونة" />
            </div>
          </div>
        </div>
      </div>

      <div className="transport-container">

        {activeTab === 'universityBus' ? (
          <>
            {/* Top Card: Timetable */}
            <div className="transport-card animate-on-scroll">
              <div className="table-title" style={{ backgroundColor: '#6a6851' }}>
                <span>الجولات من وإلى مدينة عمان (خلال الفصول الدراسية)</span>
                <FaBusAlt style={{ fontSize: '24px' }} />
              </div>

              <div style={{ padding: '30px' }}>
                <div className="timetable-grid">

                  {/* Right Column: Arriving Tours */}
                  <div className="timetable-column" style={{ textAlign: 'right' }}>
                    <div className="timetable-column-title">الجولات القادمة</div>
                    <ul className="time-list">
                      <li className="time-item">
                        <span className="time-main">6:45 صباحا</span>
                        <span className="time-note">-جميع المناطق</span>
                      </li>
                      <li className="time-item">
                        <span className="time-main">8:00 صباحا</span>
                        <span className="time-note">-باستثناء ضاحية الامير علي - زيزيا</span>
                      </li>
                      <li className="time-item">
                        <span className="time-main">9:30 صباحا</span>
                        <span className="time-note">-باستثناء ضاحية الامير علي</span>
                      </li>
                      <li className="time-item">
                        <span className="time-main">11:00 صباحا</span>
                        <span className="time-note">-باستثناء (الدوار الثاني ، السلط ، البقعة ، أبو<br />نصير ، ضاحية الرشيد ، زيزيا ، ضاحية الامير<br />علي)</span>
                      </li>
                      <li className="time-item">
                        <span className="time-main">3:00 مساء</span>
                        <span className="time-note">-(لطلاب الفترة المسائية)</span>
                      </li>
                    </ul>
                  </div>

                  {/* Left Column: Departing Tours */}
                  <div className="timetable-column" style={{ textAlign: 'right' }}>
                    <div className="timetable-column-title">الجولات المغادرة</div>
                    <ul className="time-list">
                      <li className="time-item">
                        <span className="time-main">11:30 صباحا</span>
                        <span className="time-note">-تحدد من قبل دائرة الحركة</span>
                      </li>
                      <li className="time-item">
                        <span className="time-main">12:30 مساء</span>
                        <span className="time-note">-باستثناء أبو نصير ، ضاحية الرشيد</span>
                      </li>
                      <li className="time-item">
                        <span className="time-main">2:00 مساء</span>
                        <span className="time-note">-جميع المناطق</span>
                      </li>
                      <li className="time-item">
                        <span className="time-main">4:00 مساء</span>
                        <span className="time-note">-جميع المناطق</span>
                      </li>
                      <li className="time-item">
                        <span className="time-main">5:30 مساء</span>
                        <span className="time-note">-(لطلاب الفترة المسائية)</span>
                      </li>
                      <li className="time-item">
                        <span className="time-main">7:15 مساء</span>
                        <span className="time-note">-(لطلاب الفترة المسائية)</span>
                      </li>
                      <li className="time-item">
                        <span className="time-main">8:30 مساء</span>
                        <span className="time-note">-(لطلاب الفترة المسائية)</span>
                      </li>
                    </ul>
                  </div>

                </div>
              </div>
            </div>

            {/* Bottom Card: Contacts */}
            <div className="transport-card animate-on-scroll" style={{ transitionDelay: '0.2s' }}>
              <div className="table-title" style={{ backgroundColor: '#7b4c9e' }}>
                <span>أرقام الاتصال</span>
                <FaPhoneAlt style={{ fontSize: '24px' }} />
              </div>
              <div style={{ padding: '30px' }}>
                <ul className="contact-list">
                  <li>دائرة حركة جامعة الزيتونة الاردنية 1151 924 (06)</li>
                  <li>ابراهيم لافي [أبو زيد] - مدير الحركة 1723 6127 7 962+</li>
                  <li>البريد الالكتروني zuj@buses.un</li>
                  <li>التواصل الاجتماعي صفحة الفيسبوك للنقليات facebook.com/zujtransport</li>
                  <li>موقع الباصات ونقاط التجمع https://student.zuj.edu.jo/Transportation/</li>
                </ul>
              </div>
            </div>

            {/* Tracking Map Section */}
            <div className="tracking-section animate-on-scroll" style={{ transitionDelay: '0.3s', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
              <div className="tracking-header">
                <h2>تتبع باصات الجامعة</h2>
                <p>اضغط على الخريطة لفتح نظام تتبع باصات جامعة الزيتونة مباشرة.</p>
                <span className="note">قد يتطلب نظام التتبع تسجيل الدخول ببيانات معتمدة من الجامعة.</span>
              </div>

              <div className="location-card tracking-map-card" onClick={handleTrackingClick} style={{ maxWidth: '600px', margin: '0 auto 25px', position: 'relative' }}>
                <div className="map-wrapper">
                  <img src={uniMap} alt="Bus Tracking Map" className="uni-map-img" />
                  <div className="map-overlay">
                    <div className="overlay-content">
                      <FaExternalLinkAlt className="overlay-icon" />
                      <span>اضغط لتتبع باصات الجامعة مباشرة</span>
                    </div>
                  </div>
                </div>
                <div className="tracking-pin">
                  <FaMapMarkerAlt className="pin-icon" />
                  <span>نظام تتبع باصات جامعة الزيتونة</span>
                </div>

                {/* Login Credentials Popup */}
                {showTrackingPopup && (
                  <div className="tracking-login-popup animate-popup" onClick={(e) => e.stopPropagation()}>
                    <button className="popup-close-btn" onClick={() => setShowTrackingPopup(false)}>×</button>
                    <h3>بيانات الدخول</h3>

                    <div className="credential-row">
                      <div className="credential-box">
                        <span className="label">اسم المستخدم:</span>
                        <div className="value-box">
                          <span>{credentials.user}</span>
                          <button className="copy-btn" onClick={() => handleCopy(credentials.user)}>نسخ</button>
                        </div>
                      </div>
                    </div>

                    <div className="credential-row">
                      <div className="credential-box">
                        <span className="label">كلمة المرور:</span>
                        <div className="value-box">
                          <span>{credentials.pass}</span>
                          <button className="copy-btn" onClick={() => handleCopy(credentials.pass)}>نسخ</button>
                        </div>
                      </div>
                    </div>

                    {copiedMessage && <div className="copied-toast">{copiedMessage}</div>}

                    <button className="open-system-btn" onClick={openTrackingSystem}>
                      فتح نظام التتبع
                    </button>
                  </div>
                )}
              </div>

              <div className="info-row bottom-row tracking-info-card glass-morphism animate-on-scroll" style={{ width: '100%', maxWidth: '600px' }}>
                <div className="info-item">
                  <span className="label">الخدمة:</span>
                  <span className="value">تتبع مباشر للباصات</span>
                </div>
                <div className="info-item">
                  <span className="label">الجهة:</span>
                  <span className="value">نظام GPS المعتمد</span>
                </div>
                <div className="info-item">
                  <span className="label">الحالة:</span>
                  <span className="value">يتطلب تسجيل الدخول</span>
                </div>
                <div className="info-item">
                  <span className="label">طريقة الاستخدام:</span>
                  <span className="value">اضغط على الخريطة ثم سجّل الدخول</span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="public-transport-section animate-on-scroll">

            <div className="table-wrapper">
              <div className="table-title">
                <span>جدول المناطق القريبة من شارع المطار والمواصلات للجامعة</span>
                <FaBusAlt style={{ fontSize: '24px' }} />
              </div>
              <table className="public-transport-table">
                <thead>
                  <tr>
                    <th>نقطة الوصول</th>
                    <th>المسار الرئيسي</th>
                    <th>رقم الباص</th>
                    <th>المنطقة</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>الجامعة الأردنية</td>
                    <td>الجامعة الأردنية ↔ مرج الحمام</td>
                    <td>34</td>
                    <td>مرج الحمام</td>
                  </tr>
                  <tr>
                    <td>وسط البلد / تبديل BRT</td>
                    <td>سقف السيل ↔ مرج الحمام</td>
                    <td>45</td>
                    <td>مرج الحمام</td>
                  </tr>
                  <tr>
                    <td>محطة متحف الأردن BRT</td>
                    <td>متحف الأردن ↔ اليادودة</td>
                    <td>46</td>
                    <td>اليادودة</td>
                  </tr>
                  <tr>
                    <td>وسط البلد</td>
                    <td>المحطة ↔ عبدون</td>
                    <td>36</td>
                    <td>عبدون</td>
                  </tr>
                  <tr>
                    <td>قريب من طريق المطار</td>
                    <td>عبدون ↔ الدوار الثامن</td>
                    <td>36 / 50</td>
                    <td>دير غبار</td>
                  </tr>
                  <tr>
                    <td>محطة المدينة الرياضية BRT</td>
                    <td>المدينة الرياضية ↔ الدوار الثامن</td>
                    <td>53</td>
                    <td>الصويفية</td>
                  </tr>
                  <tr>
                    <td>قريب من الجامعة الأردنية</td>
                    <td>دوار الصحافة ↔ الرشيد</td>
                    <td>41</td>
                    <td>الرابية</td>
                  </tr>
                  <tr>
                    <td>محطة المدينة الرياضية</td>
                    <td>المدينة الرياضية ↔ بزنس بارك</td>
                    <td>52</td>
                    <td>تلاع العلي</td>
                  </tr>
                  <tr>
                    <td>قريب من الجامعة الأردنية</td>
                    <td>مسجد الجامعة ↔ شفا بدران</td>
                    <td>40</td>
                    <td>الجبيهة</td>
                  </tr>
                  <tr>
                    <td>محطة BRT الرئيسية</td>
                    <td>صويلح ↔ متحف الأردن / المحطة</td>
                    <td>98 / 99 / 100</td>
                    <td>صويلح</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="table-wrapper">
              <div className="table-title" style={{ backgroundColor: '#de5d4e' }}>
                <span>محطات الباص السريع</span>
                <FaBusAlt style={{ fontSize: '24px' }} />
              </div>
              <table className="public-transport-table">
                <thead>
                  <tr>
                    <th>الموقع</th>
                    <th>الخطوط</th>
                    <th>محطة الباص السريع</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>شمال عمان</td>
                    <td>98 / 99 / 100</td>
                    <td>صويلح</td>
                  </tr>
                  <tr>
                    <td>قرب شارع الملكة رانيا</td>
                    <td>100</td>
                    <td>المدينة الرياضية</td>
                  </tr>
                  <tr>
                    <td>وسط البلد</td>
                    <td>99</td>
                    <td>متحف الأردن</td>
                  </tr>
                  <tr>
                    <td>محطة النقل الرئيسية</td>
                    <td>100</td>
                    <td>المحطة</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="public-transport-footer">
              <span>مركز خدمة العملاء 5635555 (06) •</span>
              <span>رابط التطبيق <a href="https://play.google.com/store/apps/details?id=com.kentkart.ammanbus" target="_blank" rel="noreferrer">https://play.google.com/store/apps/details?id=com.kentkart.ammanbus</a></span>
            </div>

          </div>
        )}

      </div>
      <div className="animate-on-scroll">
        <Footer />
      </div>
    </div>
  );
}

export default TransportGuide;
