import React, { useState } from 'react';
import './Login.css';
import { FaArrowLeft, FaMapMarkerAlt } from 'react-icons/fa';
import { FaUserCircle } from 'react-icons/fa';
import { PiStudentFill } from 'react-icons/pi';
import { FaBuildingUser, FaGoogle, FaApple, FaXTwitter, FaRegImage } from 'react-icons/fa6';
import { FaUserCog } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import logoImg from '../assets/logo.png';
import universityImg from '../assets/university.png';

function Login() {
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [isStudentForm, setIsStudentForm] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [studentData, setStudentData] = useState({
    firstName: '', lastName: '', email: '',
    password: '', confirmPassword: '',
  });

  const handleStudentChange = (e) => {
    setStudentData({ ...studentData, [e.target.name]: e.target.value });
  };

  const [studentStep, setStudentStep] = useState(0);

  // Step 2 State
  const [gender, setGender] = useState('');
  const [nationality, setNationality] = useState('أردني/ة');
  const [language, setLanguage] = useState('العربية');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [genderOpen, setGenderOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const genderOptions = ['Female / أنثى', 'Male / ذكر'];
  const langOptions = ['العربية', 'English'];

  // Step 3 State
  const [personality, setPersonality] = useState('متوازن');
  const [hobby, setHobby] = useState('');
  const [location, setLocation] = useState('عمان');
  const [persOpen, setPersOpen] = useState(false);
  const [locOpen, setLocOpen] = useState(false);
  const persOptions = ['متوازن', 'اجتماعي', 'انطوائي', 'قيادي'];
  const locOptions = ['عمان', 'اربد', 'الزرقاء', 'المفرق', 'جرش', 'عجلون', 'البلقاء', 'مادبا', 'الكرك', 'الطفيلة', 'معان', 'العقبة'];

  // Step 4 State
  const [termsAccepted, setTermsAccepted] = useState(false);



  const handleNextRole = () => {
    if (selectedRole === 'student') {
      setIsStudentForm(true);
      setStudentStep(1);
    } else if (selectedRole === 'housing' || selectedRole === 'services') {
      navigate('/register/provider');
    }
  };

  const roles = [
    { id: 'student', label: 'طالب', icon: <PiStudentFill size={36} /> },
    { id: 'housing', label: 'مزوّد سكن', icon: <FaBuildingUser size={36} /> },
    { id: 'services', label: 'مزوّد خدمات قريبة', icon: <FaUserCog size={36} /> },
  ];

  return (
    <div className="login-page" style={{ backgroundImage: `url(${universityImg})` }}>
      <div className="login-overlay">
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
          <div className="back-btn" onClick={() => {
            if (studentStep === 4) setStudentStep(3);
            else if (studentStep === 3) setStudentStep(2);
            else if (studentStep === 2) setStudentStep(1);
            else if (studentStep === 1) { setStudentStep(0); setIsStudentForm(false); setIsRegister(true); }
            else if (isRegister) setIsRegister(false);
            else navigate('/');
          }}>
            <FaArrowLeft className="back-icon" />
          </div>
        </nav>

        <div className={`auth-container 
          ${isRegister || isStudentForm ? 'active' : ''} 
          ${isStudentForm ? 'student-active' : ''} 
          ${isStudentForm ? `student-step-${studentStep}` : ''} 
        `}>

          {/* تسجيل الدخول */}
          <div className="form-container sign-in">
            <h2 className="box-title">تسجيل الدخول</h2>
            <div className="form-group">
              <label>البريد الالكتروني</label>
              <input type="email" placeholder="ادخل بريدك الالكتروني" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="form-group">
              <label>كلمة السر</label>
              <input type="password" placeholder="ادخل كلمة السر" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div className="remember-me">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              <label>تذكرني</label>
            </div>
            <div className="login-buttons">
              <button className="btn-login-submit">تسجيل الدخول</button>
              <button className="btn-register" onClick={() => { setIsRegister(true); setSelectedRole(null); }}>انشاء حساب</button>
            </div>
            <p className="forgot-password">
              نسيت كلمة السر؟
              <span className="forgot-arrow">←</span>
            </p>
          </div>

          {/* انشاء حساب - اختيار الدور */}
          <div className="form-container sign-up" style={{ pointerEvents: isRegister ? 'auto' : 'none' }}>
            <h2 className="box-title">انشاء حساب</h2>
            <p className="role-label">الدخول كـ :</p>
            <div className="roles-grid">
              {roles.map((role) => (
                <div
                  key={role.id}
                  className={`role-card ${selectedRole === role.id ? 'role-selected' : ''}`}
                  onClick={() => setSelectedRole(role.id)}
                >
                  {role.icon}
                  <span>{role.label}</span>
                </div>
              ))}
            </div>
            <div className="login-buttons">
              <button className="btn-login-submit" onClick={() => setIsRegister(false)}>تسجيل الدخول</button>
              <button className="btn-register" onClick={handleNextRole}>التالي</button>
            </div>
            <div className="social-icons">
              <FaGoogle size={20} /><FaApple size={20} /><FaXTwitter size={20} />
            </div>
          </div>

          {/* فورم الطالب - خطوة 1 */}
          <div className="form-container student-form-container">
            <h2 className="box-title">انشاء حساب</h2>
            <div className="form-row">
              <div className="form-group">
                <label>الاسم الاول</label>
                <input type="text" name="firstName" placeholder="ادخل الاسم" value={studentData.firstName} onChange={handleStudentChange} />
              </div>
              <div className="form-group">
                <label>الاسم الاخير</label>
                <input type="text" name="lastName" placeholder="ادخل الاسم" value={studentData.lastName} onChange={handleStudentChange} />
              </div>
            </div>
            <div className="form-group" style={{ width: '100%' }}>
              <label>البريد الالكتروني</label>
              <input type="email" name="email" placeholder="ادخل البريد الالكتروني" value={studentData.email} onChange={handleStudentChange} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>كلمة السر</label>
                <input type={showPassword ? 'text' : 'password'} name="password" placeholder="ادخل كلمة السر" value={studentData.password} onChange={handleStudentChange} />
              </div>
              <div className="form-group">
                <label>تأكيد كلمة السر</label>
                <input type={showPassword ? 'text' : 'password'} name="confirmPassword" placeholder="ادخل كلمة السر" value={studentData.confirmPassword} onChange={handleStudentChange} />
              </div>
            </div>
            <div className="remember-me" style={{ width: '100%' }}>
              <input type="checkbox" checked={showPassword} onChange={(e) => setShowPassword(e.target.checked)} />
              <label>اظهار كلمة السر</label>
            </div>
            <div className="login-buttons" style={{ width: '100%' }}>
              <button className="btn-login-submit" onClick={() => { setIsStudentForm(false); setIsRegister(false); setStudentStep(0); }}>
                تسجيل الدخول
              </button>
              <button className="btn-register" onClick={() => setStudentStep(2)}>
                التالي
              </button>
            </div>
            <div className="social-icons">
              <FaGoogle size={20} /><FaApple size={20} /><FaXTwitter size={20} />
            </div>
          </div>

          {/* فورم الطالب - خطوة 2 */}
          <div className="form-container student-step2-container">
            <h2 className="box-title">انشاء حساب</h2>
            <div className="form-row">
              <div className="form-group">
                <label>الجنسية</label>
                <input type="text" value={nationality} onChange={(e) => setNationality(e.target.value)} dir="rtl" />
              </div>
              <div className="form-group">
                <label>الجنس</label>
                <div className="custom-select">
                  <button className="custom-select-btn" onClick={(e) => { e.preventDefault(); setGenderOpen(!genderOpen); setLangOpen(false); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M6 9l6 6 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>{gender || 'Female / Male'}</span>
                  </button>
                  {genderOpen && (
                    <ul className="custom-dropdown">
                      {genderOptions.map((opt) => (
                        <li key={opt} onClick={() => { setGender(opt); setGenderOpen(false); }}>{opt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>رقم الهاتف</label>
                <input type="tel" placeholder="ادخل رقم الهاتف" value={phone} onChange={(e) => setPhone(e.target.value)} dir="rtl" />
              </div>
              <div className="form-group">
                <label>اللغة</label>
                <div className="custom-select">
                  <button className="custom-select-btn" onClick={(e) => { e.preventDefault(); setLangOpen(!langOpen); setGenderOpen(false); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M6 9l6 6 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>{language}</span>
                  </button>
                  {langOpen && (
                    <ul className="custom-dropdown">
                      {langOptions.map((opt) => (
                        <li key={opt} onClick={() => { setLanguage(opt); setLangOpen(false); }}>{opt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
            <div className="form-group" style={{ width: '100%' }}>
              <label>تاريخ الميلاد</label>
              <div className="date-input-wrapper">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="4" width="18" height="18" rx="3" stroke="rgba(255,255,255,0.7)" strokeWidth="1.6" />
                  <path d="M3 9h18" stroke="rgba(255,255,255,0.7)" strokeWidth="1.6" />
                  <path d="M8 2v4M16 2v4" stroke="rgba(255,255,255,0.7)" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                <input type="text" placeholder="mm/dd/yyyy" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} style={{ textAlign: 'center' }} />
              </div>
            </div>
            <div className="login-buttons" style={{ width: '100%' }}>
              <button className="btn-login-submit" onClick={() => { setIsStudentForm(false); setIsRegister(false); setStudentStep(0); }}>
                تسجيل الدخول
              </button>
              <button className="btn-register" onClick={() => setStudentStep(3)}>
                التالي
              </button>
            </div>
            <div className="social-icons">
              <FaGoogle size={20} /><FaApple size={20} /><FaXTwitter size={20} />
            </div>
          </div>

          {/* فورم الطالب - خطوة 3 */}
          <div className="form-container student-step3-container">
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
              <button className="btn-login-submit" onClick={() => { setIsStudentForm(false); setIsRegister(false); setStudentStep(0); }}>
                تسجيل الدخول
              </button>
              <button className="btn-register" onClick={() => setStudentStep(4)}>
                التالي
              </button>
            </div>
            <div className="social-icons">
              <FaGoogle size={20} /><FaApple size={20} /><FaXTwitter size={20} />
            </div>
          </div>

          {/* فورم الطالب - خطوة 4 */}
          <div className="form-container student-step4-container">
            <h2 className="box-title">انشاء حساب</h2>

            <div className="form-group" style={{ width: '100%' }}>
              <label>الموقع على الخريطة (اختيارية)</label>
              <div className="upload-area">
                <FaMapMarkerAlt className="upload-icon" style={{ color: '#ff4d4d' }} />
              </div>
            </div>

            <div className="form-group" style={{ width: '100%' }}>
              <label>الصورة الشخصية (اختيارية)</label>
              <div className="upload-area">
                <FaRegImage className="upload-icon" />
              </div>
            </div>

            <div className="terms-checkbox">
              <input type="checkbox" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} />
              <label>اوافق على الشروط والاحكام</label>
            </div>

            <div className="login-buttons" style={{ width: '100%' }}>
              <button className="btn-login-submit" onClick={() => { setIsStudentForm(false); setIsRegister(false); setStudentStep(0); }}>
                تسجيل الدخول
              </button>
              <button className="btn-register" onClick={() => navigate('/')}>
                انشاء الحساب
              </button>
            </div>
            <div className="social-icons">
              <FaGoogle size={20} /><FaApple size={20} /><FaXTwitter size={20} />
            </div>
          </div>



          {/* الشعار */}
          <div className="toggle-container">
            <div className="toggle">
              <div className="toggle-panel toggle-left">
                <img src={logoImg} alt="لوغو" className="toggle-logo" />
              </div>
              <div className="toggle-panel toggle-right">
                <img src={logoImg} alt="لوغو" className="toggle-logo" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;