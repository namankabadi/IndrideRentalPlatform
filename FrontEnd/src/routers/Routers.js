import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import CarListing from "../pages/CarListing";
import CarDetails from "../pages/CarDetails";
import Blog from "../pages/Blog";
import BlogDetails from "../pages/BlogDetails";
import NotFound from "../pages/NotFound";
import Contact from "../pages/Contact";
import MatchedVehiclesPage from "../components/UI/MatchedVehiclesPage";
import VehicleDetailsPage from "../pages/VehicleDetailsPage";
import BookingPage from "../components/UI/BookingPage";
import PaymentPage from "../components/UI/PaymentPage";
import WalletComponent from "../components/UI/WalletComponent";
import ViewBookingPage from "../components/UI/ViewBookingPage";
import BookingHistory from "../components/UI/BookingHistory";
import Login from "../components/UI/Login"
import SignupCustomer from "../components/UI/SignupCustomer";
import LoginOwner from "../components/UI/LoginOwner";
import SignupOwner from "../components/UI/SignupOwner";
import CustomerDashboard from "../components/UI/CustomerDashboard";
import MyProfile from "../components/UI/MyProfile";
import OwnerHome from "../pages/ownerpages/OwnerHome";
import OwnerVehicle from "../pages/ownerpages/OwnerVehicle";
import OwnerBookingHistory from "../pages/ownerpages/OwnerBookingHistory";
import NotificationCenter from "../components/UI/NotificationCenter";
import AdminLogin from "../pages/AdminLogin";
import AdminDashboard from "../pages/AdminDashboard";
import SupportPage from "../pages/SupportPage";
const Routers = () => {
  const role = localStorage.getItem('role');
  return (

    <Routes>
      <Route path="/" element={<Navigate to="/home" />} />
      <Route path="/home" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/cars" element={<CarListing />} />
      <Route path="/cars/:slug" element={<CarDetails />} />
      <Route path="/blogs" element={<Blog />} />
      <Route path="/blogs/:slug" element={<BlogDetails />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
      <Route path="/matched-vehicles" element={<MatchedVehiclesPage/>} />
      <Route path="/booking" element={<BookingPage/>} />
      <Route path="/payment" element={<PaymentPage/>} />
      <Route path="/wallet" element={<WalletComponent/>} />
      <Route path="/view-booking" element={<ViewBookingPage/>} />
      <Route path="/booking-history" element={<BookingHistory/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/signup" element={<SignupCustomer/>} />
      <Route path="/signupowner" element={<SignupOwner/>} />
      <Route path="/loginowner" element={<LoginOwner/>} />
      <Route path="/customerdashboard" element={<CustomerDashboard/>} />
      <Route path="/updatemyprofile" element={<MyProfile/>}/>
      <Route path="/details/:vehicleId" element={<VehicleDetailsPage/>} />

      <Route path="/ownerhome" element={<OwnerHome/>} />
      <Route path="/ownervehicles" element={<OwnerVehicle/>}/>
      <Route path="/owner-bookings" element={<OwnerBookingHistory/>}/>
      <Route path="/notifications" element={<NotificationCenter/>}/>
      <Route path="/support" element={<SupportPage/>}/>
      <Route path="/admin-login" element={<AdminLogin/>}/>
      <Route path="/admin" element={<AdminDashboard/>}/>

      {role === 'owner' && <Route path="/ownerhome" element={<OwnerHome />} />}
      {role === 'customer' && <Route path="/customerdashboard" element={<CustomerDashboard />} />}

    </Routes>
  );
};

export default Routers;
