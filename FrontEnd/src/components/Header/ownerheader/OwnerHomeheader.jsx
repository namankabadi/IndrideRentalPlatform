import React, { useRef } from 'react';
import { Container, Row, Col } from 'reactstrap';
import { Link, NavLink } from 'react-router-dom';
import '../../../styles/ownerstyle/Homeheader.css';

const navLinks = [
  {
    path: "/ownerhome",
    display: "Home",
  },
  {
    path: "/owner-bookings",
    display: "Booking Requests",
  },
  {
    path: "/ownervehicles",
    display: "Vehicles",
  },
  {
    path: "/notifications",
    display: "Notifications",
  },
  // {
  //   path: "/blogs",
  //   display: "Bookings",
  // },
  // {
  //   path: "/contact",
  //   display: "Contact",
  // },
];

const OwnerHomeheader = () => {
  const menuRef = useRef(null);
  const toggleMenu = () => menuRef.current.classList.toggle("menu__active");

  const handleLogout = () => {
    // Add any necessary logout logic here (e.g., clearing tokens)
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    window.location.href = '/loginowner';
  };

  return (
    <header className='header1'>
      {/* header top */}
      <div className='header__top1'>
        <Container>
          <Row>
            <Col lg='6' md='6' sm='6'>
              <div className="header__top__left1">
                <span>Contact Us?</span>
                <span className='header__top__help1'>
                  <i className="ri-customer-service-fill"></i> +91 9358804203
                </span>
              </div>
            </Col>

            <Col lg='6' md='6' sm='6'>
              <div className="header__top__right1 d-flex align-items-center justify-content-end gap-3">
                {/* <button className="btn btn-primary" onClick={() => navigate('/profile')}>My Profile</button> */}
                <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>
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
                      navClass.isActive ? "nav__active nav__item" : "nav__item"
                    }
                    key={index}
                  >
                    {item.display}
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="nav__right">
              {/* Add any other right-side content here */}
            </div>
          </div>
        </Container>
      </div>
    </header>
  )
}

export default OwnerHomeheader;
