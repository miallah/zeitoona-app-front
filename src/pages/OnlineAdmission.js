import React, { useState, useEffect } from 'react';
import './OnlineAdmission.css';
import '../components/Navbar.css';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import { FaCloudUploadAlt, FaCheckCircle, FaUser, FaGraduationCap } from 'react-icons/fa';
import logoImg from '../assets/logo.png';
import financeImg from '../assets/finance_building.png';

function OnlineAdmission() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    nationality: '',
    residence: '',
    degree: '',
    phone: '',
    passport: '',
    academicProgram: '',
    specialization: '',
    notes: ''
  });
  const [errors, setErrors] = useState({});
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [successMessage, setSuccessMessage] = useState('');

  // States for custom dropdowns
  const [openDropdown, setOpenDropdown] = useState(null); // 'degree', 'program', 'specialization'


  const degreeOptions = [
    { value: 'بكالوريوس', label: 'بكالوريوس' },
    { value: 'ماجستير', label: 'ماجستير' },
    { value: 'دبلوم', label: 'دبلوم' }
  ];

  const specializationOptions = [
    { value: 'هندسة البرمجيات', label: 'هندسة البرمجيات' },
    { value: 'علم الحاسوب', label: 'علم الحاسوب' },
    { value: 'الذكاء الاصطناعي', label: 'الذكاء الاصطناعي' },
    { value: 'الأمن السيبراني', label: 'الأمن السيبراني' },
    { value: 'إدارة الأعمال', label: 'إدارة الأعمال' },
    { value: 'المحاسبة', label: 'المحاسبة' },
    { value: 'الصيدلة', label: 'الصيدلة' },
    { value: 'التمريض', label: 'التمريض' },
    { value: 'الحقوق', label: 'الحقوق' },
    { value: 'التصميم الجرافيكي', label: 'التصميم الجرافيكي' }
  ];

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCustomSelect = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    setOpenDropdown(null);
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.custom-select-container')) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);


  const handleFileChange = (e) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setSelectedFiles(prev => [...prev, ...files]);
    }
  };

  const validateStepOne = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'يرجى إدخال الاسم كامل';
    if (!formData.email.trim()) {
      newErrors.email = 'يرجى إدخال البريد الإلكتروني';
    } else if (!formData.email.includes('@')) {
      newErrors.email = 'يرجى إدخال بريد إلكتروني صحيح';
    }
    if (!formData.nationality.trim()) newErrors.nationality = 'يرجى إدخال الجنسية';
    if (!formData.residence.trim()) newErrors.residence = 'يرجى إدخال مكان الإقامة';
    if (!formData.degree) newErrors.degree = 'يرجى اختيار الدرجة العلمية';
    if (!formData.phone.trim()) {
      newErrors.phone = 'يرجى إدخال رقم الهاتف';
    } else if (formData.phone.replace(/\D/g, '').length < 9) {
      newErrors.phone = 'رقم الهاتف يجب أن لا يقل عن 9 أرقام';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStepTwo = () => {
    const newErrors = {};
    if (!formData.passport.trim()) newErrors.passport = 'يرجى إدخال رقم الجواز أو الهوية';
    if (!formData.academicProgram) newErrors.academicProgram = 'يرجى اختيار البرنامج الأكاديمي';
    if (!formData.specialization) newErrors.specialization = 'يرجى اختيار التخصص';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStepOne()) {
      setCurrentStep(2);
      window.scrollTo(0, 300);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStepTwo()) {
      const applicationData = {
        personalInfo: {
          fullName: formData.fullName,
          email: formData.email,
          nationality: formData.nationality,
          residence: formData.residence,
          degree: formData.degree,
          phone: formData.phone
        },
        academicInfo: {
          passport: formData.passport,
          academicProgram: formData.academicProgram,
          specialization: formData.specialization,
          notes: formData.notes
        },
        files: selectedFiles.map(f => f.name),
        submissionDate: new Date().toLocaleString('ar-JO'),
        status: 'قيد الدراسة'
      };

      // Save to localStorage
      localStorage.setItem('studentApplication', JSON.stringify(applicationData));
      
      setSuccessMessage('تم إرسال طلبك بنجاح، يمكنك متابعة حالة الطلب من صفحة طلباتي.');
    }
  };

  if (successMessage) {
    return (
      <div className="admission-page">
        <div className="hero-section" style={{ backgroundImage: `url(${financeImg})` }}>
          <div className="hero-overlay"><TopBar /></div>
        </div>
        <div className="admission-content-section">
          <div className="admission-form-container success-container">
            <FaCheckCircle className="success-icon" />
            <h2>إرسال الطلب</h2>
            <p>{successMessage}</p>
            <button className="btn-primary" style={{ marginTop: '30px' }} onClick={() => window.location.href = '/'}>العودة للرئيسية</button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="admission-page">
      {/* Hero Section */}
      <div className="hero-section animate-on-scroll" style={{ backgroundImage: `url(${financeImg})` }}>
        <div className="hero-overlay">
          <TopBar />
          <div className="hero-content">
            <div className="hero-text">
              <h1>التقديم الإلكتروني</h1>
              <p>بوابة القبول والتسجيل للطلاب الوافدين بجامعة الزيتونة الأردنية</p>
            </div>
            <div className="hero-logo">
              <img src={logoImg} alt="لوغو جامعة الزيتونة" />
            </div>
          </div>
        </div>
      </div>

      <div className="admission-content-section">
        <div className="admission-form-container animate-on-scroll">
          
          <div className="form-header">
            <h2>استمارة التقديم الإلكتروني</h2>
            <p>يرجى تعبئة البيانات المطلوبة بدقة لإرسال طلبك بنجاح</p>
          </div>

          {/* Step Indicator */}
          <div className="step-indicator">
            <div className={`step-pill ${currentStep === 1 ? 'active' : 'completed'}`}>
              <FaUser /> <span>البيانات الشخصية</span>
            </div>
            <div className="step-line"></div>
            <div className={`step-pill ${currentStep === 2 ? 'active' : ''}`}>
              <FaGraduationCap /> <span>المعلومات الأكاديمية</span>
            </div>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="admission-form">
            
            {currentStep === 1 && (
              <div className="form-grid animate-fade-in">
                <div className="form-group">
                  <label>الاسم كامل <span>*</span></label>
                  <input 
                    type="text" 
                    name="fullName" 
                    placeholder="مثال: أحمد محمد علي" 
                    className={errors.fullName ? 'error-input' : ''}
                    value={formData.fullName} 
                    onChange={handleChange} 
                  />
                  {errors.fullName && <span className="error-message">{errors.fullName}</span>}
                </div>

                <div className="form-group">
                  <label>البريد الإلكتروني <span>*</span></label>
                  <input 
                    type="email" 
                    name="email" 
                    placeholder="example@domain.com" 
                    className={errors.email ? 'error-input' : ''}
                    value={formData.email} 
                    onChange={handleChange} 
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label>الجنسية <span>*</span></label>
                  <input 
                    type="text" 
                    name="nationality" 
                    placeholder="أدخل جنسيتك" 
                    className={errors.nationality ? 'error-input' : ''}
                    value={formData.nationality} 
                    onChange={handleChange} 
                  />
                  {errors.nationality && <span className="error-message">{errors.nationality}</span>}
                </div>

                <div className="form-group">
                  <label>مكان الإقامة <span>*</span></label>
                  <input 
                    type="text" 
                    name="residence" 
                    placeholder="المدينة / الدولة" 
                    className={errors.residence ? 'error-input' : ''}
                    value={formData.residence} 
                    onChange={handleChange} 
                  />
                  {errors.residence && <span className="error-message">{errors.residence}</span>}
                </div>

                <div className="form-group">
                  <label>الدرجة العلمية <span>*</span></label>
                  <div className={`custom-select-container ${openDropdown === 'degree' ? 'active' : ''} ${errors.degree ? 'error-input' : ''}`}>
                    <div 
                      className="custom-select-trigger" 
                      onClick={() => setOpenDropdown(openDropdown === 'degree' ? null : 'degree')}
                    >
                      <span>{formData.degree || 'اختر الدرجة العلمية'}</span>
                      <div className="dropdown-arrow"></div>
                    </div>
                    {openDropdown === 'degree' && (
                      <div className="custom-select-options animate-fade-in">
                        {degreeOptions.map(opt => (
                          <div 
                            key={opt.value} 
                            className={`custom-option ${formData.degree === opt.value ? 'selected' : ''}`}
                            onClick={() => handleCustomSelect('degree', opt.value)}
                          >
                            {opt.label}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  {errors.degree && <span className="error-message">{errors.degree}</span>}
                </div>

                <div className="form-group">
                  <label>رقم الهاتف <span>*</span></label>
                  <input 
                    type="tel" 
                    name="phone" 
                    placeholder="مثال: 079XXXXXXXX" 
                    className={errors.phone ? 'error-input' : ''}
                    value={formData.phone} 
                    onChange={handleChange} 
                  />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="form-grid animate-fade-in">
                <div className="form-group">
                  <label>رقم الجواز أو الهوية <span>*</span></label>
                  <input 
                    type="text" 
                    name="passport" 
                    placeholder="رقم الوثيقة الرسمية" 
                    className={errors.passport ? 'error-input' : ''}
                    value={formData.passport} 
                    onChange={handleChange} 
                  />
                  {errors.passport && <span className="error-message">{errors.passport}</span>}
                </div>

                <div className="form-group">
                  <label>البرنامج الأكاديمي <span>*</span></label>
                  <div className={`custom-select-container ${openDropdown === 'program' ? 'active' : ''} ${errors.academicProgram ? 'error-input' : ''}`}>
                    <div 
                      className="custom-select-trigger" 
                      onClick={() => setOpenDropdown(openDropdown === 'program' ? null : 'program')}
                    >
                      <span>{formData.academicProgram || 'اختر البرنامج'}</span>
                      <div className="dropdown-arrow"></div>
                    </div>
                    {openDropdown === 'program' && (
                      <div className="custom-select-options animate-fade-in">
                        {degreeOptions.map(opt => (
                          <div 
                            key={opt.value} 
                            className={`custom-option ${formData.academicProgram === opt.value ? 'selected' : ''}`}
                            onClick={() => handleCustomSelect('academicProgram', opt.value)}
                          >
                            {opt.label}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  {errors.academicProgram && <span className="error-message">{errors.academicProgram}</span>}
                </div>

                <div className="form-group">
                  <label>التخصص المطلوبة <span>*</span></label>
                  <div className={`custom-select-container ${openDropdown === 'specialization' ? 'active' : ''} ${errors.specialization ? 'error-input' : ''}`}>
                    <div 
                      className="custom-select-trigger" 
                      onClick={() => setOpenDropdown(openDropdown === 'specialization' ? null : 'specialization')}
                    >
                      <span>{formData.specialization || 'اختر التخصص'}</span>
                      <div className="dropdown-arrow"></div>
                    </div>
                    {openDropdown === 'specialization' && (
                      <div className="custom-select-options animate-fade-in">
                        {specializationOptions.map(opt => (
                          <div 
                            key={opt.value} 
                            className={`custom-option ${formData.specialization === opt.value ? 'selected' : ''}`}
                            onClick={() => handleCustomSelect('specialization', opt.value)}
                          >
                            {opt.label}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  {errors.specialization && <span className="error-message">{errors.specialization}</span>}
                </div>

                <div className="form-group">
                  <label>المستندات المطلوبة</label>
                  <label className="upload-area">
                    <input type="file" multiple onChange={handleFileChange} style={{ display: 'none' }} />
                    <FaCloudUploadAlt className="upload-icon" />
                    <p>اسحب الملفات هنا أو اضغط للرفع</p>
                  </label>
                  {selectedFiles.length > 0 && (
                    <div className="file-list">
                      {selectedFiles.map((f, i) => (
                        <div key={i} className="file-chip">{f.name}</div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label>ملاحظات إضافية</label>
                  <textarea 
                    name="notes" 
                    rows="4" 
                    placeholder="أدخل أي ملاحظات ترغب في إضافتها"
                    value={formData.notes} 
                    onChange={handleChange}
                  ></textarea>
                </div>
              </div>
            )}

            <div className="form-actions">
              {currentStep === 2 ? (
                <>
                  <button type="button" className="btn-secondary" onClick={handlePrevious}>السابق</button>
                  <button type="button" className="btn-primary" onClick={handleSubmit}>تقديم الطلب الإلكتروني</button>
                </>
              ) : (
                <button type="button" className="btn-primary" style={{ marginRight: 'auto' }} onClick={handleNext}>التالي</button>
              )}
            </div>

          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default OnlineAdmission;
