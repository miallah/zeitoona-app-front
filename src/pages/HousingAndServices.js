import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HousingAndServices.css';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import { FaChevronLeft } from 'react-icons/fa';
import { MdSearch, MdExpandMore } from 'react-icons/md';

// Assets
import housingNavImg from '../assets/housing&servicesNav.png';
import logoImg from '../assets/logo.png';
import financeImg from '../assets/finance_building.png';
import icon7logo from '../assets/Icon7logo.png';
import maroufLogo from '../assets/maroufLogo.png';
import promenadeImg from '../assets/thepromenadeLogo.png';
import alameedImg from '../assets/Alameed Logo.png';
import khashokaImg from '../assets/khoshoka.png';
import pharmacyImg from '../assets/pharmacyLogo.png';
import marketImg from '../assets/SupermarketSuLogo.png';
import plazaImg from '../assets/jamousPlazaLogo.png';
import ikeaLogo from '../assets/ikeaLogo.png';
import housing1 from '../assets/housing1.png';
import housing2 from '../assets/housing2.png';
import housing3 from '../assets/housing3.png';
import housing4 from '../assets/housing4.png';
import housing5 from '../assets/housing5.png';
import housing6 from '../assets/housing6.png';


const servicesData = [
  {
    id: 1,
    name: 'ICON 7',
    img: icon7logo,
    darkBg: false,
    btnColor: '#7ce32b66',
    imgStyle: {
      filter: 'saturate(160%) brightness(115%) contrast(110%)'
    }
  },
  {
    id: 2,
    name: 'IKEA',
    img: ikeaLogo,
    darkBg: false,
    fit: 'cover',
    btnColor: '#0058abb3'
  },
  {
    id: 3,
    name: 'بن معروف',
    img: maroufLogo,
    darkBg: true,
    bgColor: '#121212',
    btnColor: '#000000b3'
  },
  {
    id: 4,
    name: 'KHASHOKA',
    img: khashokaImg,
    darkBg: true,
    btnColor: '#ac8e57b3',
    imgStyle: {
      filter: 'invert(1) hue-rotate(180deg) saturate(1.5) brightness(1.2)'
    }
  },
  {
    id: 5,
    name: 'بن العميد',
    img: alameedImg,
    darkBg: false,
    btnColor: '#d31212b3',
    fit: 'cover',
    imgStyle: {
      transform: 'scale(1.08) translateY(4px)',
      filter: 'saturate(140%) contrast(110%)'
    }
  },
  {
    id: 6,
    name: 'the promenade',
    img: promenadeImg,
    darkBg: false,
    bgColor: '#090914',
    fit: 'cover',
    btnColor: '#121235b3',
    imgStyle: {
      transform: 'scale(0.85)',
      WebkitMaskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, black 70%, transparent 100%)',
      maskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, black 70%, transparent 100%)',
      filter: 'contrast(120%) brightness(105%)'
    }
  },
  {
    id: 7,
    name: 'صيدلية البداية',
    img: pharmacyImg,
    darkBg: false,
    fit: 'cover',
    btnColor: '#005a8db3'
  },
  {
    id: 8,
    name: 'أسواق بن سلمان',
    img: marketImg,
    darkBg: false,
    fit: 'cover',
    btnColor: '#c1434cb3'
  },
  {
    id: 9,
    name: 'جاموس بلازا',
    img: plazaImg,
    darkBg: false,
    fit: 'cover',
    btnColor: '#8b7355b3'
  },
  {
    id: 10,
    name: 'شقه مفروشه للايجار -عمان دير غبار-',
    img: housing1,
    darkBg: false,
    fit: 'cover',
    btnColor: '#5c5a45b3',
    price: '300JD',
    status: 'Available'
  },
  {
    id: 11,
    name: 'شقه مفروشه في كمباوند للايجار -طريق المطار-',
    img: housing2,
    darkBg: false,
    fit: 'cover',
    btnColor: '#5c5a45b3',
    price: '850 JD',
    status: 'Available'
  },
  {
    id: 12,
    name: 'فلل متلاصق-رجم عميش-',
    img: housing3,
    darkBg: false,
    fit: 'cover',
    btnColor: '#5c5a45b3',
    price: '650JD',
    status: 'Available'
  },
  {
    id: 13,
    name: 'شقة',
    img: housing4,
    darkBg: false,
    fit: 'cover',
    btnColor: '#5c5a45b3',
    price: '300',
    status: 'Availabili'
  },
  {
    id: 14,
    name: 'فيلا طلابية',
    img: housing5,
    darkBg: false,
    fit: 'cover',
    btnColor: '#5c5a45b3',
    price: '750',
    status: 'Availabili'
  },
  {
    id: 15,
    name: 'سكن طلابي',
    img: housing6,
    darkBg: false,
    fit: 'cover',
    btnColor: '#5c5a45b3',
    price: '200',
    status: 'Availabili'
  }
];

function HousingAndServices() {
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(null); // 'uni', 'service', 'area'
  const [filters, setFilters] = useState({
    uni: '',
    service: '',
    area: ''
  });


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

    // Close dropdown when clicking outside
    const handleClickOutside = (event) => {
      if (!event.target.closest('.custom-filter-select')) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('click', handleClickOutside);

    return () => {
      observer.disconnect();
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const handleFilterSelect = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
    setOpenDropdown(null);
  };


  return (
    <div className="services-page">
      <div className="hero-section animate-on-scroll" style={{ backgroundImage: `url(${housingNavImg})` }}>
        <div className="hero-overlay">
          <TopBar />

          <div className="hero-content">
            <div className="hero-text">
              <h1>السكن والخدمات</h1>
              <p>منصة كاملة لدعم الطلاب الدوليين <br /> و استقرارهم بالجامعات الأردنية</p>
            </div>

            <div className="hero-logo">
              <img src={logoImg} alt="لوغو جامعة الزيتونة" />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', width: '100%', marginBottom: '60px', marginTop: '-10px' }}>
            <div className="filter-bar-container">
              <div className="filter-bar-item" style={{ flex: 1.5 }}>
                <div className="search-wrapper">
                  <MdSearch className="search-icon" />
                  <input type="text" className="filter-search-input" placeholder="بحث" />
                </div>
              </div>

              <div className="filter-bar-item has-icon custom-filter-select">
                <div 
                  className="filter-trigger" 
                  onClick={() => setOpenDropdown(openDropdown === 'uni' ? null : 'uni')}
                >
                  <span>{filters.uni || 'نقطة مرجعية (الجامعة)'}</span>
                  <MdExpandMore className={`arrow-icon ${openDropdown === 'uni' ? 'rotated' : ''}`} />
                </div>
                {openDropdown === 'uni' && (
                  <div className="filter-options-list animate-fade-in">
                    <div 
                      className={`filter-option ${filters.uni === 'جامعة الزيتونة' ? 'selected' : ''}`} 
                      onClick={() => handleFilterSelect('uni', 'جامعة الزيتونة')}
                    >
                      جامعة الزيتونة
                    </div>
                    <div 
                      className={`filter-option ${filters.uni === 'نقطة أخرى' ? 'selected' : ''}`} 
                      onClick={() => handleFilterSelect('uni', 'نقطة أخرى')}
                    >
                      نقطة أخرى
                    </div>
                  </div>
                )}
              </div>

              <div className="filter-bar-item has-icon custom-filter-select">
                <div 
                  className="filter-trigger" 
                  onClick={() => setOpenDropdown(openDropdown === 'service' ? null : 'service')}
                >
                  <span>{filters.service || 'الخدمات'}</span>
                  <MdExpandMore className={`arrow-icon ${openDropdown === 'service' ? 'rotated' : ''}`} />
                </div>
                {openDropdown === 'service' && (
                  <div className="filter-options-list animate-fade-in">
                    <div 
                      className={`filter-option ${filters.service === 'المطاعم والخدمات' ? 'selected' : ''}`} 
                      onClick={() => handleFilterSelect('service', 'المطاعم والخدمات')}
                    >
                      المطاعم والخدمات
                    </div>
                    <div 
                      className={`filter-option ${filters.service === 'السكنات' ? 'selected' : ''}`} 
                      onClick={() => handleFilterSelect('service', 'السكنات')}
                    >
                      السكنات
                    </div>
                  </div>
                )}
              </div>

              <div className="filter-bar-item has-icon custom-filter-select">
                <div 
                  className="filter-trigger" 
                  onClick={() => setOpenDropdown(openDropdown === 'area' ? null : 'area')}
                >
                  <span>{filters.area || 'السكن أو المنطقة'}</span>
                  <MdExpandMore className={`arrow-icon ${openDropdown === 'area' ? 'rotated' : ''}`} />
                </div>
                {openDropdown === 'area' && (
                  <div className="filter-options-list animate-fade-in">
                    <div 
                      className={`filter-option ${filters.area === 'عمان' ? 'selected' : ''}`} 
                      onClick={() => handleFilterSelect('area', 'عمان')}
                    >
                      عمان
                    </div>
                    <div 
                      className={`filter-option ${filters.area === 'إربد' ? 'selected' : ''}`} 
                      onClick={() => handleFilterSelect('area', 'إربد')}
                    >
                      إربد
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="services-content-wrapper animate-on-scroll">
        <div className="services-grid">
          {servicesData.map((service) => (
            <div key={service.id} className="service-card animate-on-scroll">
              <div
                className={`service-card-image ${service.darkBg ? 'dark-bg' : ''}`}
                style={service.bgColor ? { backgroundColor: service.bgColor } : {}}
              >
                <img
                  src={service.img ? service.img : financeImg}
                  alt={service.name}
                  style={{
                    objectFit: service.fit || 'contain',
                    padding: service.fit === 'cover' ? '0' : '15px',
                    ...service.imgStyle
                  }}
                  onError={(e) => { e.target.onerror = null; e.target.src = financeImg; }}
                />
              </div>

              <div className="service-card-info" style={{ alignItems: 'flex-start' }}>
                <div className="left-actions" style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
                  <button
                    className="more-btn"
                    style={{ backgroundColor: service.btnColor }}
                    onClick={() => {
                      const name = service.name.toLowerCase();
                      if (name === 'icon 7') navigate('/service/icon7');
                      else if (name === 'ikea') navigate('/service/ikea');
                      else if (name === 'بن معروف') navigate('/service/marouf');
                      else if (name === 'khashoka') navigate('/service/khashoka');
                      else if (name === 'بن العميد') navigate('/service/alameed');
                      else if (name === 'the promenade') navigate('/service/promenade');
                      else if (name === 'صيدلية البداية') navigate('/service/pharmacy');
                      else if (name === 'أسواق بن سلمان') navigate('/service/supermarket');
                      else if (name === 'جاموس بلازا') navigate('/service/plaza');
                      else if (name === 'شقه مفروشه للايجار -عمان دير غبار-') navigate('/housing/1');
                      else if (name === 'شقه مفروشه في كمباوند للايجار -طريق المطار-') navigate('/housing/2');
                      else if (name === 'فلل متلاصق-رجم عميش-') navigate('/housing/3');
                      else if (name === 'شقة') navigate('/housing/4');
                      else if (name === 'فيلا طلابية') navigate('/housing/5');
                      else if (name === 'سكن طلابي') navigate('/housing/6');
                    }}
                  >
                    <FaChevronLeft className="btn-icon" />
                    <span>المزيد</span>
                  </button>
                  {service.status && (
                    <span style={{ backgroundColor: '#77a256', color: 'white', padding: '2px 10px', borderRadius: '12px', fontSize: '10px', fontWeight: 'bold' }}>
                      {service.status}
                    </span>
                  )}
                </div>

                <div className="right-info" style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-end', flex: 1 }}>
                  <h3 style={{ lineHeight: '1.4' }}>{service.name}</h3>
                  {service.price && (
                    <span style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{service.price}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default HousingAndServices;
