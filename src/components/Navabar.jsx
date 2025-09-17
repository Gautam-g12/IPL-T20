import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import NavbarSocialMedia from './connectors/NavbarSocialMedia';

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const navbarRef = useRef(null);

  const menuItems = [
    { name: 'Teams', hasDropdown: false, path: '/teams' }, // Added path for Teams
    { name: 'Points table', hasDropdown: false, path: '/PointsTable' },
    { name: 'Schedule', hasDropdown: false, path: '/Schedule' },
    { 
      name: 'Stats', 
      hasDropdown: true,
      dropdownItems: [
        { name: 'Batting Stats', path: '/BatStats' }, 
        { name: 'Bowling Stats', path: '/BowlStats' }, 
        { name: 'Team Stats', path: '/TeamStats' }, 
        { name: 'All-Time Records', path: '/ATR' }
      ]
    },
    { 
      name: 'News', 
      hasDropdown: true,
      dropdownItems: [
        { name: 'Latest News', path: '/LatestNews' }, 
        { name: 'Match Reports', path: '/MatchReport' }, 
        { name: 'Press Releases', path: '/PressRelease' }, 
        
      ]
    },
    { 
      name: 'Moments', 
      hasDropdown: true,
      dropdownItems: [
        { name: 'Photos', path: 'https://www.iplt20.com/photos' }, 
        { name: 'Press Conference', path: 'https://www.iplt20.com/videos/press-conference' }, 
        { name: 'Highlights', path: 'https://www.iplt20.com/videos/highlights' },
        { name: 'Classic Moments', path: 'https://www.iplt20.com/videos/ipl-magic' }
      ]
    },
    { name: 'Tickets', hasDropdown: false, path: '/Tickets' },
    { name: 'Fan Poll', hasDropdown: false, path: '/Poll' },
    { 
      name: 'More', 
      hasDropdown: true,
      dropdownItems: [
        { name: 'Schedule', path: '/Schedule' }, 
        { name: 'Results', path: '/Results' }, 
        { name: 'Auction', path: '/Auction' }, 
        { name: 'Fantasy', path: '/Fantasy' }, 
        { name: 'Shop', path: '/Shop' }, 
        { name: 'FAQs', path: '/FAQs' }
      ]
    }
  ];

  const toggleDropdown = (itemName) => {
    setOpenDropdown(openDropdown === itemName ? null : itemName);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className="ipl-navbar" ref={navbarRef}>
      <div className="navbar-container">
        {/* Logo Section */}
        <div className="navbar-logo">
          <Link to="/">
            <img src="https://www.iplt20.com/assets/images/ipl-logo-new-old.png" alt="IPL Logo" />
          </Link>
        </div>

        {/* Menu Items */}
        <ul className="navbar-menu">
          {menuItems.map((item) => (
            <li 
              key={item.name} 
              className={`nav-item ${item.hasDropdown ? 'dropdown' : ''}`}
              onClick={() => item.hasDropdown && toggleDropdown(item.name)}
            >
              {item.hasDropdown ? (
                <>
                  <button className="nav-link">
                    {item.name}
                    <span className={`dropdown-arrow ${openDropdown === item.name ? 'open' : ''}`}>▼</span>
                  </button>
                  {openDropdown === item.name && (
                    <ul className="dropdown-menu">
                      {item.dropdownItems.map((dropdownItem) => (
                        <li key={dropdownItem.name}>
                          <Link to={dropdownItem.path}>
                            {dropdownItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <Link to={item.path} className="nav-link">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <NavbarSocialMedia />
      </div>
    </nav>
  );
};

export default Navbar;