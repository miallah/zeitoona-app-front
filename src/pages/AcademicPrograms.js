import React, { useEffect } from 'react';
import './AcademicPrograms.css';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import housingNavImg from '../assets/housing&servicesNav.png';
import logoImg from '../assets/logo.png';
import { 
  FaPills, 
  FaStethoscope, 
  FaLaptopCode, 
  FaHardHat, 
  FaDraftingCompass, 
  FaBriefcase, 
  FaBookOpen, 
  FaGavel 
} from 'react-icons/fa';

const faculties = [
  {
    name: 'كلية الصيدلة',
    icon: <FaPills />,
    color: '#7a8c62',
    programs: [
      { name: 'الصيدلة', hours: 160, fees: 155, rate: '80%' }
    ]
  },
  {
    name: 'كلية التمريض',
    icon: <FaStethoscope />,
    color: '#8b7c5e',
    programs: [
      { name: 'التمريض', hours: 132, fees: 92, rate: '70%' }
    ]
  },
  {
    name: 'كلية العلوم وتكنولوجيا المعلومات',
    icon: <FaLaptopCode />,
    color: '#3972b9',
    programs: [
      { name: 'الرياضيات', hours: 133, fees: 85, rate: '60%' },
      { name: 'علم حاسوب', hours: 133, fees: 92, rate: '60%' },
      { name: 'هندسة البرمجيات', hours: 133, fees: 106, rate: '60%' },
      { name: 'الذكاء الاصطناعي', hours: 133, fees: 106, rate: '60%' },
      { name: 'الأمن السيبراني', hours: 133, fees: 106, rate: '60%' },
    ]
  },
  {
    name: 'كلية الهندسة والتكنولوجيا',
    icon: <FaHardHat />,
    color: '#de5d4e',
    programs: [
      { name: 'هندسة القوى والآلات والتحكم', hours: 160, fees: 141, rate: '80%' },
      { name: 'هندسة الميكاترونكس', hours: 160, fees: 141, rate: '80%' },
      { name: 'الهندسة المدنية', hours: 160, fees: 141, rate: '80%' },
      { name: 'هندسة العمارة', hours: 160, fees: 141, rate: '80%' },
    ]
  },
  {
    name: 'كلية العمارة والتصميم',
    icon: <FaDraftingCompass />,
    color: '#7b4c9e',
    programs: [
      { name: 'التصميم الجرافيكي', hours: 132, fees: 106, rate: '60%' },
      { name: 'الملتيميديا', hours: 132, fees: 106, rate: '60%' },
      { name: 'تصميم الأزياء', hours: 132, fees: 106, rate: '60%' },
    ]
  },
  {
    name: 'كلية الأعمال',
    icon: <FaBriefcase />,
    color: '#eda135',
    programs: [
      { name: 'إدارة الأعمال', hours: 132, fees: 100, rate: '60%' },
      { name: 'المحاسبة', hours: 132, fees: 92, rate: '60%' },
      { name: 'التسويق', hours: 132, fees: 92, rate: '60%' },
    ]
  },
  {
    name: 'كلية الآداب',
    icon: <FaBookOpen />,
    color: '#d94a8c',
    programs: [
      { name: 'اللغة العربية وآدابها', hours: 132, fees: 60, rate: '60%' },
      { name: 'اللغة الإنجليزية', hours: 132, fees: 70, rate: '60%' },
      { name: 'معلم صف', hours: 132, fees: 106, rate: '60%' },
    ]
  },
  {
    name: 'كلية الحقوق',
    icon: <FaGavel />,
    color: '#3565a5',
    programs: [
      { name: 'الحقوق', hours: 141, fees: 78, rate: '65%' },
    ]
  }
];

function AcademicPrograms() {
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

  return (
    <div className="academic-programs-page">
      <div className="hero-section animate-on-scroll" style={{ backgroundImage: `url(${housingNavImg})` }}>
        <div className="hero-overlay">
          <TopBar />

          <div className="hero-content" style={{ paddingBottom: '60px' }}>
            <div className="hero-text">
              <h1>البرامج الأكاديمية</h1>
              <p>تعرف على كليات وتخصصات جامعة الزيتونة<br /> ومتطلبات القبول والرسوم الدراسية</p>
            </div>

            <div className="hero-logo">
              <img src={logoImg} alt="لوغو جامعة الزيتونة" />
            </div>
          </div>
        </div>
      </div>

      <div className="programs-container">
        <div className="programs-grid">
          {faculties.map((faculty, index) => (
            <div 
              key={index} 
              className="faculty-program-card animate-on-scroll"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="faculty-header" style={{ backgroundColor: faculty.color }}>
                <h2>{faculty.name}</h2>
                <div className="faculty-icon-wrapper">
                  {faculty.icon}
                </div>
              </div>
              
              <table className="specializations-table">
                <thead>
                  <tr>
                    <th>التخصص</th>
                    <th>ساعات الدراسة</th>
                    <th>الرسوم (دينار)</th>
                    <th>معدل القبول</th>
                  </tr>
                </thead>
                <tbody>
                  {faculty.programs.map((program, idx) => (
                    <tr key={idx}>
                      <td className="specialization-name">{program.name}</td>
                      <td>{program.hours}</td>
                      <td>{program.fees}</td>
                      <td>{program.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </div>

      <div className="animate-on-scroll">
        <Footer />
      </div>
    </div>
  );
}

export default AcademicPrograms;
