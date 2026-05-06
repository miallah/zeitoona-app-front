import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './UniversityInfo.css';
import '../components/Navbar.css';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import { FaChevronLeft, FaChevronRight, FaLaptopCode, FaUserNurse, FaGears, FaPalette, FaGavel, FaCapsules, FaBriefcase, FaBookOpen, FaStethoscope } from 'react-icons/fa6';
import universityImg from '../assets/university.png';
import logoImg from '../assets/logo.png';
import uniMap from '../assets/uni_map.png';


function UniversityInfo() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const faculties = [
    { 
      title: "كلية العلوم وتكنولوجيا المعلومات", 
      icon: <FaLaptopCode />,
      desc: "تعرف على تخصصات البرمجة، الذكاء الاصطناعي، الأمن السيبراني ونظم المعلومات."
    },
    { 
      title: "كلية التمريض", 
      icon: <FaUserNurse />,
      desc: "تعرف على البرامج التمريضية والتدريب السريري وفرص العمل."
    },
    { 
      title: "كلية الهندسة والتكنولوجيا", 
      icon: <FaGears />,
      desc: "اكتشف تخصصات الهندسة، الخطط الدراسية، ومجالات العمل المستقبلية."
    },
    { 
      title: "كلية العمارة والتصميم", 
      icon: <FaPalette />,
      desc: "تعرف على تخصصات العمارة، التصميم الداخلي، والتصميم الجرافيكي."
    },
    { 
      title: "كلية الحقوق", 
      icon: <FaGavel />,
      desc: "تعرف على تخصصات القانون، التدريب العملي، ومجالات العمل القانونية."
    },
    { 
      title: "كلية الصيدلة", 
      icon: <FaCapsules />,
      desc: "اكتشف البرامج الصيدلانية والتدريب العملي وفرص العمل."
    },
    { 
      title: "كلية الأعمال", 
      icon: <FaBriefcase />,
      desc: "تعرف على تخصصات الإدارة، المحاسبة، التمويل، والتسويق."
    },
    { 
      title: "كلية الآداب", 
      icon: <FaBookOpen />,
      desc: "اكتشف تخصصات اللغات، العلوم الإنسانية، ومجالات العمل."
    },
    { 
      title: "كلية العلوم الطبية التطبيقية", 
      icon: <FaStethoscope />,
      desc: "اكتشف التخصصات الطبية التطبيقية، التدريب العملي، وفرص العمل."
    },
  ];

  // Animation on scroll logic matching Home page
  useEffect(() => {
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

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const slides = [
    {
      title: "نبذة عن جامعه الزيتونة :",
      type: "text",
      content: "جامعة الزيتونة الأردنية جامعة خاصة تقع في العاصمة عمان على طريق مطار الملكة علياء الدولي، تأسست عام 1993، وحصلت على الترخيص والاعتماد في تاريخ 6 سبتمبر 1993، بموجب قرار مجلس التعليم العالي رقم (848) وهي تسعى منذ تأسيسها لإعداد الطالب إعداداً علمياً وخلقياً ليكون قادراً بالنهوض بمسؤوليته في خدمة وطنه وأمته."
    },
    {
      title: "اجراءات التسجيل والوثائق المطلوبة",
      type: "list",
      content: [
        "مراجعة الموقع الإلكتروني للجامعة أو دائرة القبول والتسجيل للتعرف على شروط وأسس القبول.",
        "تسليم الوثائق المطلوبة وتعبئة طلب القبول والحصول على رقم جامعي من مكتب الطلبة الجدد.",
        "مراجعة الدائرة المالية.",
        "إصدار الهوية الجامعية.",
        "التقدم لامتحانات المستوى (اللغة العربية، واللغة الإنجليزية، والحاسوب).",
        "تعبئة نموذج تسجيل المواد والتأكد من رقم المادة والشعبة.",
        "توقيع النموذج من الطالب والمرشد الأكاديمي.",
        "تقديم النموذج إلى المسجل المختص لإتمام عملية التسجيل في النظام المحوسب.",
        "الحصول على رقم المستخدم وكلمة السر للطالب من دائرة القبول والتسجيل للدخول إلى البوابة الإلكترونية الخاصة بالطالب.",
        "مراجعة الموقع الإلكتروني الخاص بالجامعة: للتعرف على الجدول الدراسي والمواد المطروحة للفصل معين، والإعلانات الخاصة بدائرة القبول والتسجيل، مثل السحب والإضافة والتسجيل، وبرنامج الامتحانات النهائية، والتقويم الجامعي، وأية أمور تتعلق بالطالب، ويعد الموقع الإلكتروني مصدراً رسمياً للتواصل وتبليغ ونقل المعلومات إلى الطلبة."
      ]
    },
    {
      title: "اسس القبول وشروطه",
      type: "mixed",
      intro: "يتم قبول الطالب في الجامعة وفقا للأسس الآتية : أن يكون الطالب حاصلاً على شهادة الثانوية العامة أو ما يعادلها، وأن تنطبق عليه أسس القبول المقررة من مجلس التعليم العالي الأردني، وهي :",
      content: [
        "معدل (80%) لتخصصي الصيدلة والهندسة.",
        "معدل (70%) لتخصصي التمريض والعلاج الطبيعي.",
        "معدل (65%) لتخصص الحقوق.",
        "معدل (60%) لباقي التخصصات."
      ]
    },
    {
      title: "اسس القبول وشروطه",
      type: "list",
      content: [
        "وتحدد الكليات أو التخصصات التي يسمح لطلبة الفروع المهنية التقدم لها على النحو الآتي :",
        "الفرع الصناعي : كلية الهندسة والتكنولوجيا وكلية العلوم وتكنولوجيا المعلومات وكلية العمارة والتصميم .",
        "الفرع التجاري والفرع الفندقي : كلية الآداب وكلية الأعمال وتخصص تكنولوجيا الوسائط المتعددة / الملتميديا وتخصص التصميم الجرافيكي وتخصص تصميم الأزياء وتخصص التصميم الصناعي .",
        "الفرع الزراعي : كلية العلوم وتكنولوجيا المعلومات وتخصص معلم صف وتخصص التصميم الجرافيكي وتخصص تكنولوجيا الوسائط المتعددة / الملتميديا وتخصص التصميم الجرافيكي وتخصص تصميم الأزياء وتخصص التصميم الصناعي .",
        "فرع الاقتصاد المنزلي : كلية الآداب وتخصص تكنولوجيا الوسائط المتعددة / الملتميديا وتخصص التصميم الجرافيكي وتخصص تصميم الأزياء وتخصص التصميم الصناعي .",
        "* الطلبة غير الأردنيين يمكن قبولهم استثناءً من شرط المعدل بحد أعلى 15 علامة أقل من الحد المسموح به من معدلات القبول، شريطة التقيد بفرع الثانوية العامة .",
        "* لا يجوز منح أي طالب أردني يحمل جنسية أخرى استثناءً من شرط المعدل للتسجيل في التخصصات المطروحة في الجامعة."
      ]
    }
  ];

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const openMaps = () => {
    window.open('https://www.google.com/maps/search/?api=1&query=Al-Zaytoonah+University+of+Jordan', '_blank');
  };

  return (
    <div className="uni-info-page">
      <div className="hero-section animate-on-scroll" style={{ backgroundImage: `url(${universityImg})` }}>
        <div className="hero-overlay">
          <TopBar />
          
          <div className="hero-content">
            <div className="hero-text">
              <h1>منصة ذكية للطلاب الوافدين في جامعة الزيتونة الأردنية</h1>
              <p>منصة كاملة لدعم الطلاب الدوليين <br/> و استقرارهم بالجامعات الأردنية</p>
            </div>

            <div className="hero-logo">
              <img src={logoImg} alt="لوغو جامعة الزيتونة" />
            </div>
          </div>
        </div>
      </div>

      <div className="faculties-section">
        <div className="faculties-grid">
          {faculties.map((fac, idx) => (
            <div 
              key={idx} 
              className="faculty-card animate-on-scroll"
              style={{ transitionDelay: `${idx * 0.15}s` }}
            >
              <div className="faculty-card-inner">
                {/* الوجه الأمامي */}
                <div className="faculty-card-front">
                  <div className="faculty-icon">{fac.icon}</div>
                  <h3>{fac.title}</h3>
                </div>

                {/* الوجه الخلفي */}
                <div className="faculty-card-back">
                  <h4 className="back-title">{fac.title}</h4>
                  <p className="back-desc">{fac.desc}</p>
                  
                  <button 
                    className="back-btn-details"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('/academic-programs');
                    }}
                  >
                    عرض التخصصات
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="about-section">
        <div className="carousel-container animate-on-scroll">
          <button className="carousel-btn prev" onClick={handlePrev}>
            <FaChevronLeft />
          </button>
          
          <div key={currentSlide} className="about-card animate-fade">
            <h2>{slides[currentSlide].title}</h2>
            {slides[currentSlide].type === "text" && (
              <p>{slides[currentSlide].content}</p>
            )}
            {slides[currentSlide].type === "list" && (
              <ul className="procedures-list">
                {slides[currentSlide].content.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            )}
            {slides[currentSlide].type === "mixed" && (
              <>
                <p className="slide-intro">{slides[currentSlide].intro}</p>
                <ul className="procedures-list">
                  {slides[currentSlide].content.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <button className="carousel-btn next" onClick={handleNext}>
            <FaChevronRight />
          </button>
        </div>
      </div>

      <div className="location-section">
        <div className="location-card animate-on-scroll" onClick={openMaps}>
          <h2>موقع الجامعة</h2>
          <p>طريق مطار الملكة علياء، ST 594</p>
          <div className="map-wrapper">
             <img src={uniMap} alt="University Map" className="uni-map-img" />
          </div>
        </div>
      </div>

      <div className="animate-on-scroll">
        <Footer />
      </div>
    </div>
  );
}

export default UniversityInfo;



