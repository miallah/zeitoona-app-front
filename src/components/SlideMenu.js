import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaTimes, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { menuData } from './menuData';
import './SlideMenu.css';

function SlideMenu({ isOpen, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [openSubmenus, setOpenSubmenus] = useState({});

  // منع التمرير (Scrolling) عندما يكون المنيو مفتوح
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const toggleSubmenu = (title, e) => {
    e.stopPropagation();
    setOpenSubmenus(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  const handleNavigate = (path) => {
    navigate(path);
    onClose();
  };

  const renderMenuItems = (items, isSubmenu = false) => {
    return (
      <ul className={isSubmenu ? "submenu-links" : "slide-menu-links"}>
        {items.map((item, index) => {
          const hasChildren = item.children && item.children.length > 0;
          const isExpanded = openSubmenus[item.title];
          const isActive = location.pathname === item.path || (hasChildren && location.pathname.startsWith(item.path));

          return (
            <li key={index} className={`menu-item-container ${isActive && !isSubmenu ? 'active' : ''}`}>
              <div 
                className="menu-item-header" 
                onClick={() => {
                  if (hasChildren) {
                    toggleSubmenu(item.title, { stopPropagation: () => {} });
                  } else {
                    handleNavigate(item.path);
                  }
                }}
              >
                <span 
                  className="menu-item-title"
                  onClick={(e) => {
                    // إذا كان العنصر الرئيسي قابل للنقر
                    if (item.path) {
                      e.stopPropagation();
                      handleNavigate(item.path);
                    }
                  }}
                >
                  {item.title}
                </span>
                
                {hasChildren && (
                  <span 
                    className="submenu-toggle" 
                    onClick={(e) => toggleSubmenu(item.title, e)}
                  >
                    {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
                  </span>
                )}
              </div>
              
              {/* القائمة الفرعية (Accordion) */}
              {hasChildren && (
                <div className={`submenu-container ${isExpanded ? 'open' : ''}`}>
                  {renderMenuItems(item.children, true)}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    );
  };

  const drawerContent = (
    <div className="global-drawer-wrapper" style={{ direction: 'rtl' }}>
      {/* الطبقة الشفافة التي تغطي الشاشة (Overlay) */}
      <div 
        className={`global-slide-overlay ${isOpen ? 'open' : ''}`} 
        onClick={onClose}
      ></div>
      
      {/* القائمة الجانبية (Drawer) */}
      <div className={`global-slide-menu ${isOpen ? 'open' : ''}`}>
        <div className="slide-menu-header">
          <FaTimes className="close-icon" onClick={onClose} />
        </div>
        
        <div className="slide-menu-content">
          {renderMenuItems(menuData)}
        </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(drawerContent, document.body);
}

export default SlideMenu;
