import React, { useEffect } from 'react';
import './Features.css';
// استيراد الأيقونات
import { FaBusAlt, FaGraduationCap, FaMapMarkedAlt } from 'react-icons/fa';
import { FaHouseChimney } from 'react-icons/fa6';
import { BsFillInfoCircleFill } from 'react-icons/bs';
import { MdMapsHomeWork } from 'react-icons/md';
import { RiRobot3Fill } from 'react-icons/ri';

function Features() {

  // انميشن الكروت - تطلع شوي شوي
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('card-visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    // راقب كل الكروت
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="features-section" className="features-section">

      {/* الصف الأول - 3 كروت */}
      <div className="features-row">

        {/* كارت 1 - نقص المعلومات */}
        <div className="feature-card card-animate">
          <div className="feature-icon-wrapper">
            <BsFillInfoCircleFill className="feature-icon" />
          </div>
          <h3>نقص المعلومات</h3>
          <p>نقص المعلومات حول برامج الجامعات و اجراءات التسجيل</p>
        </div>

        {/* كارت 2 - إيجاد سكن مناسب */}
        <div className="feature-card card-animate">
          <div className="feature-icon-wrapper">
            <FaHouseChimney className="feature-icon" />
          </div>
          <h3>إيجاد سكن مناسب</h3>
          <p>صعوبة إيجاد سكن مواقع قريب من الجامعة و مناسب</p>
        </div>

        {/* كارت 3 - وسائل النقل */}
        <div className="feature-card card-animate">
          <div className="feature-icon-wrapper">
            <FaBusAlt className="feature-icon" />
          </div>
          <h3>وسائل النقل</h3>
          <p>فهم وسائل النقل و الخدمات القريبة من الجامعة</p>
        </div>

      </div>

      {/* الصف الثاني - 4 كروت */}
      <div className="features-row">

        {/* كارت 4 - معلومات الجامعة */}
        <div className="feature-card card-animate">
          <div className="feature-icon-wrapper">
            <FaGraduationCap className="feature-icon" />
          </div>
          <h3>معلومات الجامعة</h3>
          <p>بوابة مركزية لمعلومات الجامعة و القبول</p>
        </div>

        {/* كارت 5 - إيجاد سكن */}
        <div className="feature-card card-animate">
          <div className="feature-icon-wrapper">
            <MdMapsHomeWork className="feature-icon" />
          </div>
          <h3>إيجاد سكن</h3>
          <p>المساعدة في إيجاد سكن و شركاء السكن</p>
        </div>

        {/* كارت 6 - دليل نقل */}
        <div className="feature-card card-animate">
          <div className="feature-icon-wrapper">
            <FaMapMarkedAlt className="feature-icon" />
          </div>
          <h3>دليل نقل</h3>
          <p>دليل شامل عن وسائل النقل و المطاعم و الخدمات</p>
        </div>

        {/* كارت 7 - مساعد ذكي */}
        <div className="feature-card card-animate">
          <div className="feature-icon-wrapper">
            <RiRobot3Fill className="feature-icon" />
          </div>
          <h3>مساعد ذكي</h3>
          <p>توصيات ذكية ومساعد شخصي للطالب</p>
        </div>

      </div>


    </section>
  );
}

export default Features;