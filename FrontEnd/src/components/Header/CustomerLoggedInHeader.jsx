import React, { useRef } from 'react';
import { Container, Row, Col } from 'reactstrap';
import { Link, NavLink } from 'react-router-dom';
import '../../styles/header.css';

const navLinks = [
  {
    path: '/home',
    display: 'Home',
  },
  {
    path: '/about',
    display: 'About',
  },
  // {
  //   path: '/cars',
  //   display: 'Vehicles',
  // },
  {
    path: '/contact',
    display: 'Contact',
  },
  {
    path: '/booking-history',
    display: 'My Bookings',
  },
  {
    path: '/notifications',
    display: 'Notifications',
  },
  {
    path: '/support',
    display: 'Support',
  },
];

const CustomerLoggedInHeader = () => {
  const menuRef = useRef(null);
  const toggleMenu = () => menuRef.current.classList.toggle('menu__active');

  const handleLogout = () => {
    // Implement logout functionality here
    localStorage.removeItem('token'); // Clear token from local storage
    window.location.href = '/login'; // Redirect to login page
  };

  return (
    <header className="header">
      {/* header top */}
      <div className="header__top">
        <Container>
          <Row>
            <Col lg="6" md="6" sm="6">
              <div className="header__top__left">
                <span>Need Help?</span>
                <span className="header__top__help">
                  <i className="ri-customer-service-fill"></i> +91 9358804203
                </span>
              </div>
            </Col>

            <Col lg="6" md="6" sm="6">
              <div className="header__top__right d-flex align-item-center justify-content-end gap-3">
                <Link to="/updatemyprofile" className="profile-button">
                  <i className="ri-user-line"></i> My Profile
                </Link>
                <button onClick={handleLogout} className="logout-button">
                  <i className="ri-logout-box-line"></i> Logout
                </button>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* =============== header middle =========== */}
      <div className="header__middle">
        <Container>
          <Row className="d-flex justify-content-between">
            <Col lg="4" md="4" sm="4">
              <div className="logo">
                <h1>
                  <Link to="/home" className="d-flex align-items-center gap-2">
                    <i className="ri-car-line"></i>
                    <span style={{ marginTop: '0' }}>
                      Indiride <br />
                      <span style={{ fontSize: '0.9rem', marginTop: '0' }}>Enjoy the Ride</span>
                    </span>
                  </Link>
                </h1>
              </div>
            </Col>

            <Col lg="8" md="8" sm="8" className="d-flex justify-content-end">
              <div className="d-flex align-items-center gap-5">
                <div className="header__location d-flex align-items-center gap-2">
                  <span>
                    <i className="ri-earth-line"></i>
                  </span>
                  <div className="header__location-content">
                    <h4>India</h4>
                    <h6>Bangalore City, India</h6>
                  </div>
                </div>

                <div className="header__location d-flex align-items-center gap-2">
                  <span>
                    <i className="ri-time-line"></i>
                  </span>
                  <div className="header__location-content">
                    <h4>Sunday to Friday</h4>
                    <h6>10am - 7pm</h6>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* ========== main navigation =========== */}

      <div className="main__navbar">
        <Container>
          <div className="navigation__wrapper d-flex align-items-center justify-content-between">
            <span className="mobile__menu">
              <i className="ri-menu-line" onClick={toggleMenu}></i>
            </span>

            <div className="navigation" ref={menuRef} onClick={toggleMenu}>
              <div className="menu">
                {navLinks.map((item, index) => (
                  <NavLink
                    to={item.path}
                    className={(navClass) =>
                      navClass.isActive ? 'nav__active nav__item' : 'nav__item'
                    }
                    key={index}
                  >
                    {item.display}
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="nav__right">
              <div className="become__owner">
                {/* <Link to="/loginowner" className="owner__button">
                  Become Owner
                </Link> */}
                <Link to="/booking-history" className="owner__button">
                  Booking History
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
};

export default CustomerLoggedInHeader;
