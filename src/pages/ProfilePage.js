import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProfilePage.css';
import '../components/Navbar.css';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import {
  FaUser, FaIdCard, FaClipboardList, FaComments, FaMapMarkerAlt,
  FaBell, FaEdit, FaTrashAlt, FaCamera, FaUserCircle
} from 'react-icons/fa';
import universityImg from '../assets/university.png';
import logoImg from '../assets/logo.png';

// تم إزالة البيانات الثابتة وتجهيزها للـ Backend

function ProfilePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [showHoverCard, setShowHoverCard] = useState(false);

  // حالة بيانات المستخدم (فارغة افتراضياً بانتظار الـ Backend)
  const [userData, setUserData] = useState(null);

  // Location states
  const [location, setLocation] = useState({ lat: null, lng: null });
  const [locationMarkerPos, setLocationMarkerPos] = useState({ x: null, y: null });
  const [locationSaved, setLocationSaved] = useState(false);

  // Form state for profile editing
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    idNumber: '',
    nationality: '',
    birthDate: '',
    gender: '',
    address: ''
  });

  // Backend placeholder state for student card
  const [studentCardData, setStudentCardData] = useState({
    studentName: '',
    studentId: '',
    major: '',
    faculty: '',
    nationality: '',
    birthDate: '',
    expiryDate: '',
    studentImage: '' // URL placeholder for backend integration
  });

  // Backend placeholder state for user requests (empty by default)
  const [userRequests, setUserRequests] = useState([]);

  // الحالة الخاصة بالإشعارات (جديدة أم لا) - مخفية افتراضياً كما طلب المستخدم
  const [hasNotifications, setHasNotifications] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = () => {
    console.log("Saving Profile Data:", formData);
    // You can connect this to an API endpoint later
    alert("تم حفظ التعديلات بنجاح!");
  };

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

  const handleMapClick = (e) => {
    // حساب الإحداثيات بالنسبة لحجم الـ div بدقة
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // محاكاة خط العرض والطول بناءً على الضغطة (يمكن ربطه بـ Google Maps API لاحقاً)
    const dummyLat = (31.9 + (50 - y) * 0.01).toFixed(4);
    const dummyLng = (35.9 + (x - 50) * 0.01).toFixed(4);

    setLocationMarkerPos({ x, y });
    setLocation({ lat: dummyLat, lng: dummyLng });
    setLocationSaved(false);
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude.toFixed(4),
            lng: position.coords.longitude.toFixed(4)
          });
          // وضع الدبوس في المنتصف كدلالة افتراضية للموقع الحقيقي
          setLocationMarkerPos({ x: 50, y: 50 });
          setLocationSaved(false);
        },
        (error) => {
          alert('يرجى التأكد من إعطاء صلاحيات الوصول للموقع في متصفحك.');
        }
      );
    } else {
      alert('عذراً، متصفحك لا يدعم ميزة تحديد الموقع.');
    }
  };

  const saveLocation = () => {
    if (location.lat) {
      console.log('Saving Location:', location);
      setLocationSaved(true);
      setTimeout(() => setLocationSaved(false), 3000);
    }
  };

  return (
    <div className="profile-page-wrapper">
      {/* Same Navbar Hero style as Home/UniversityInfo */}
      <div className="hero-section profile-hero animate-on-scroll" style={{ backgroundImage: `url(${universityImg})` }}>
        <div className="hero-overlay">
          <TopBar />
          <div className="hero-content profile-hero-content">
            <div className="hero-text">
              <h1>لوحة تحكم الطالب</h1>
              <p>إدارة طلباتك، معلوماتك الشخصية، وموقعك الجغرافي في مكان واحد</p>
            </div>
            <div className="hero-logo">
              <img src={logoImg} alt="لوغو جامعة الزيتونة" />
            </div>
          </div>
        </div>
      </div>

      <div className="profile-container animate-on-scroll">

        {/* Header Card */}
        <div className="profile-header-card glass-morphism">
          <div className="profile-main-info">

            <div className="avatar-section">
              <div
                className="profile-avatar-wrapper"
                onMouseEnter={() => setShowHoverCard(true)}
                onMouseLeave={() => setShowHoverCard(false)}
              >
                <div className="profile-avatar-circle">
                  <FaUserCircle />
                </div>
                <button className="camera-btn-floating glass-morphism">
                  <FaCamera />
                </button>

                {/* Hover Card */}
                {showHoverCard && (
                  <div className="hover-info-card glass-morphism animate-fade-in">
                    {userData ? (
                      <>
                        <h4>{userData.name}</h4>
                        <div className="hover-divider"></div>
                        {userData.role === "طالب" && (
                          <>
                            <p><span>نوع الحساب:</span> {userData.role}</p>
                            <p><span>التخصص:</span> {userData.major}</p>
                            <p><span>الدولة:</span> {userData.country}</p>
                          </>
                        )}
                        {userData.role === "مزود خدمة" && (
                          <>
                            <p><span>نوع الحساب:</span> {userData.role}</p>
                            <p><span>نوع الخدمة:</span> {userData.serviceType}</p>
                            <p><span>اسم المزود:</span> {userData.providerName}</p>
                          </>
                        )}
                        {userData.role === "مسؤول" && (
                          <>
                            <p><span>نوع الحساب:</span> {userData.role}</p>
                            <p><span>الصلاحية:</span> {userData.permission}</p>
                          </>
                        )}
                      </>
                    ) : (
                      <div className="empty-hover-state" style={{ textAlign: 'center', padding: '5px 0' }}>
                        <h4 style={{ opacity: 0.9, marginBottom: '10px' }}>اسم المستخدم</h4>
                        <div className="hover-divider"></div>
                        <p style={{ opacity: 0.7, fontSize: '12px', justifyContent: 'center' }}>لم يتم إدخال البيانات بعد</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="user-text-meta">
                <div className="name-row">
                  <h1>{userData ? userData.name : 'اسم المستخدم'}</h1>
                  <div className="notification-badge-circle glass-morphism" onClick={() => navigate('/notifications')}>
                    <FaBell />
                    {hasNotifications && <span className="dot"></span>}
                  </div>
                </div>
                <p className="subtitle">
                  {userData ? `${userData.major} | ${userData.country}` : 'التخصص | الدولة'}
                </p>
              </div>
            </div>

            <div className="profile-tabs-nav">
              <button className={activeTab === 'profile' ? 'active' : ''} onClick={() => setActiveTab('profile')}>
                <FaUser /> ملفي الشخصي
              </button>
              <button className={activeTab === 'card' ? 'active' : ''} onClick={() => setActiveTab('card')}>
                <FaIdCard /> بطاقة الطالب
              </button>
              <button className={activeTab === 'requests' ? 'active' : ''} onClick={() => setActiveTab('requests')}>
                <FaClipboardList /> طلباتي
              </button>
              <button className={activeTab === 'chats' ? 'active' : ''} onClick={() => setActiveTab('chats')}>
                <FaComments /> محادثاتي
              </button>
              <button className={activeTab === 'location' ? 'active' : ''} onClick={() => setActiveTab('location')}>
                <FaMapMarkerAlt /> موقعي
              </button>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="profile-content-area glass-morphism animate-on-scroll">
          {activeTab === 'profile' && (
            <div className="tab-content personal-info animate-fade-in">
              <h2><FaUser /> البيانات الشخصية</h2>
              <div className="info-grid">
                <div className="info-item">
                  <label>الاسم الأول</label>
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="أدخل الاسم الأول" />
                </div>
                <div className="info-item">
                  <label>الاسم الأخير</label>
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="أدخل الاسم الأخير" />
                </div>
                <div className="info-item">
                  <label>البريد الإلكتروني</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="أدخل البريد الإلكتروني" />
                </div>
                <div className="info-item">
                  <label>رقم الهاتف</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="أدخل رقم الهاتف" />
                </div>
                <div className="info-item">
                  <label>رقم الهوية / الجواز</label>
                  <input type="text" name="idNumber" value={formData.idNumber} onChange={handleInputChange} placeholder="أدخل رقم الهوية أو الجواز" />
                </div>
                <div className="info-item">
                  <label>الجنسية</label>
                  <input type="text" name="nationality" value={formData.nationality} onChange={handleInputChange} placeholder="أدخل الجنسية" />
                </div>
                <div className="info-item">
                  <label>تاريخ الميلاد</label>
                  <input type="text" onFocus={(e) => e.target.type = 'date'} onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }} name="birthDate" value={formData.birthDate} onChange={handleInputChange} placeholder="اختر تاريخ الميلاد" />
                </div>
                <div className="info-item">
                  <label>الجنس</label>
                  <input type="text" name="gender" value={formData.gender} onChange={handleInputChange} placeholder="أدخل الجنس" />
                </div>
                <div className="info-item full-width">
                  <label>العنوان</label>
                  <input type="text" name="address" value={formData.address} onChange={handleInputChange} placeholder="أدخل العنوان" />
                </div>
              </div>
              <button className="edit-profile-btn" onClick={handleSaveProfile}><FaEdit /> حفظ التعديلات</button>
            </div>
          )}

          {activeTab === 'card' && (
            <div className="tab-content student-card-tab animate-fade-in">
              <h2><FaIdCard /> بطاقة الطالب الذكية</h2>
              <div className="student-id-card glass-morphism">
                <div className="card-top">
                  <div className="card-logo">جامعة الزيتونة</div>
                  <div className="card-type">بطاقة طالب</div>
                </div>
                <div className="card-body">
                  <div className="card-photo">
                    {studentCardData.studentImage ? (
                      <img
                        src={studentCardData.studentImage}
                        alt="صورة الطالب"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' }}
                      />
                    ) : (
                      <FaUserCircle />
                    )}
                  </div>
                  <div className="card-details">
                    <h3>{studentCardData.studentName || 'اسم الطالب'}</h3>
                    <p className="card-major">
                      {studentCardData.major || 'التخصص'}
                      {studentCardData.faculty ? ` - ${studentCardData.faculty}` : ''}
                    </p>
                    <div className="card-meta">
                      <p><span>ID:</span> {studentCardData.studentId || 'الرقم الجامعي'}</p>
                      <p><span>الجنسية:</span> {studentCardData.nationality || 'الجنسية'}</p>
                      <p><span>تاريخ الميلاد:</span> {studentCardData.birthDate || 'تاريخ الميلاد'}</p>
                    </div>
                  </div>
                </div>
                <div className="card-bottom">
                  <div className="barcode">|| ||| || |||| |||</div>
                  <div className="expiry">{studentCardData.expiryDate || 'تاريخ الانتهاء'}</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'requests' && (
            <div className="tab-content requests-tab animate-fade-in">
              <h2><FaClipboardList /> متابعة الطلبات</h2>
              <div className="requests-list">
                {userRequests.length === 0 ? (
                  <div className="empty-state" style={{ textAlign: 'center', padding: '50px', color: '#888' }}>
                    <FaClipboardList style={{ fontSize: '50px', color: '#ccc', marginBottom: '15px' }} />
                    <h3>لا توجد طلبات حالياً</h3>
                    <p>لم تقم بتقديم أي طلبات بعد، ستظهر طلباتك هنا فور تقديمها.</p>
                  </div>
                ) : (
                  userRequests.map((request, index) => (
                    <div key={index} className="request-card glass-morphism">
                      <div className="request-info">
                        <h4>{request.title}</h4>
                        <span className={`status ${request.status === 'مكتملة' ? 'completed' : 'pending'}`}>
                          {request.status}
                        </span>
                      </div>
                      <div className="request-actions">
                        <button className="btn-edit" onClick={() => console.log('Edit Request', request.id)}>
                          <FaEdit /> {request.status === 'مكتملة' ? 'تحديث' : 'تعديل'}
                        </button>
                        {request.status !== 'مكتملة' && (
                          <button className="btn-delete" onClick={() => console.log('Delete Request', request.id)}>
                            <FaTrashAlt /> حذف
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'chats' && (
            <div className="tab-content chats-tab animate-fade-in">
              <h2><FaComments /> المحادثات</h2>
              <div className="empty-state" style={{ textAlign: 'center', padding: '50px', color: '#888' }}>
                <FaComments style={{ fontSize: '50px', color: '#ccc', marginBottom: '15px' }} />
                <h3>لا توجد محادثات حالياً</h3>
                <p>سيتم عرض رسائلك ومحادثاتك هنا</p>
              </div>
            </div>
          )}

          {activeTab === 'location' && (
            <div className="tab-content location-tab animate-fade-in">
              <h2><FaMapMarkerAlt /> تحديد موقعي</h2>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '20px' }}>
                <p className="instruction-text" style={{ margin: 0, flex: 1, minWidth: '250px' }}>
                  حدد موقعك على الخريطة ليتم استخدامه في اقتراح السكن ووسائل النقل القريبة منك.
                </p>
                <button
                  onClick={handleGetCurrentLocation}
                  className="edit-profile-btn"
                  style={{ padding: '12px 25px', fontSize: '15px', borderRadius: '18px' }}
                >
                  <FaMapMarkerAlt /> استخدام موقعي الحالي
                </button>
              </div>

              <div
                className="map-placeholder glass-morphism"
                onClick={handleMapClick}
                style={{ position: 'relative', cursor: 'crosshair' }}
              >
                <div className="map-grid"></div>
                {location.lat ? (
                  <div
                    className="map-marker animate-pop"
                    style={{
                      left: `${locationMarkerPos.x || 50}%`,
                      top: `${locationMarkerPos.y || 50}%`,
                      position: 'absolute',
                      transform: 'translate(-50%, -100%)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <FaMapMarkerAlt style={{ fontSize: '40px', color: '#ff4d4d', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))' }} />
                  </div>
                ) : (
                  <div className="map-hint">اضغط على الخريطة لتحديد موقعك</div>
                )}
              </div>

              <div className="location-details glass-morphism">
                <div className="coords">
                  <p><span>خط العرض (Latitude):</span> {location.lat || '--'}</p>
                  <p><span>خط الطول (Longitude):</span> {location.lng || '--'}</p>
                </div>
                <button
                  className={`edit-profile-btn save-location-btn ${locationSaved ? 'saved' : ''}`}
                  onClick={saveLocation}
                  disabled={!location.lat}
                  style={{ marginTop: '10px' }}
                >
                  {locationSaved ? 'تم حفظ موقعك بنجاح ✅' : 'حفظ الموقع'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default ProfilePage;
