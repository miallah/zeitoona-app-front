import React, { useState, useEffect } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Features from './components/Features';
import Footer from './components/Footer';
import Login from './pages/Login';
import RegisterStudent from './pages/RegisterStudent';
import RegisterStudentStep2 from './pages/RegisterStudentStep2';
import RegisterStudentStep3 from './pages/RegisterStudentStep3';
import RegisterProvider from './pages/RegisterProvider';
import RegisterProviderStep2 from './pages/RegisterProviderStep2';
import RegisterProviderStep3 from './pages/RegisterProviderStep3';
import HomeHero from './components/HomeHero';
import UniversityInfo from './pages/UniversityInfo';
import OnlineAdmission from './pages/OnlineAdmission';
import HousingAndServices from './pages/HousingAndServices';
import IkeaDetails from './pages/IkeaDetails';
import Icon7Details from './pages/Icon7Details';
import MaroufDetails from './pages/MaroufDetails';
import KhashokaDetails from './pages/KhashokaDetails';
import AlameedDetails from './pages/AlameedDetails';
import PromenadeDetails from './pages/PromenadeDetails';
import PharmacyDetails from './pages/PharmacyDetails';
import SupermarketDetails from './pages/SupermarketDetails';
import PlazaDetails from './pages/PlazaDetails';
import Housing1Details from './pages/Housing1Details';
import Housing2Details from './pages/Housing2Details';
import Housing3Details from './pages/Housing3Details';
import Housing4Details from './pages/Housing4Details';
import Housing5Details from './pages/Housing5Details';
import Housing6Details from './pages/Housing6Details';
import TransportGuide from './pages/TransportGuide';
import AcademicPrograms from './pages/AcademicPrograms';
import ProfilePage from './pages/ProfilePage';
import useScrollAnimation from './useScrollAnimation';
import ChatBot from './components/ChatBot';
import NotificationsPage from './pages/NotificationsPage';

function Home({ toggleTheme, darkMode }) {
  useScrollAnimation();
  return (
    <>
      <div className="animate"><HomeHero toggleTheme={toggleTheme} darkMode={darkMode} /></div>
      <div className="animate"><Features /></div>
      <div className="animate"><Footer /></div>
    </>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register/student" element={<RegisterStudent />} />
        <Route path="/register/student/step2" element={<RegisterStudentStep2 />} />
        <Route path="/register/student/step3" element={<RegisterStudentStep3 />} />
        <Route path="/register/provider" element={<RegisterProvider />} />
        <Route path="/register/provider/step2" element={<RegisterProviderStep2 />} />
        <Route path="/register/provider/step3" element={<RegisterProviderStep3 />} />
        <Route path="/university-info" element={<UniversityInfo toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/online-admission" element={<OnlineAdmission toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/housing-services" element={<HousingAndServices toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/service/ikea" element={<IkeaDetails toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/service/icon7" element={<Icon7Details toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/service/marouf" element={<MaroufDetails toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/service/khashoka" element={<KhashokaDetails toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/service/alameed" element={<AlameedDetails toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/service/promenade" element={<PromenadeDetails toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/service/pharmacy" element={<PharmacyDetails toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/service/supermarket" element={<SupermarketDetails toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/service/plaza" element={<PlazaDetails toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/housing/1" element={<Housing1Details toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/housing/2" element={<Housing2Details toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/housing/3" element={<Housing3Details toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/housing/4" element={<Housing4Details toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/housing/5" element={<Housing5Details toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/housing/6" element={<Housing6Details toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/transport-guide" element={<TransportGuide toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/academic-programs" element={<AcademicPrograms toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/profile" element={<ProfilePage toggleTheme={toggleTheme} darkMode={darkMode} />} />
        <Route path="/notifications" element={<NotificationsPage />} />
      </Routes>
      <ChatBot darkMode={darkMode} />
    </BrowserRouter>
  );
}

export default App;