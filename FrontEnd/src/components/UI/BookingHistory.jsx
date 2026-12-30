import React,{useState,useEffect,Fragment} from 'react';
import axios from 'axios';
import '../../styles/BookingHistory.css';

const BookingHistory=()=>{
 const [bookings,setBookings]=useState([]); const [loading,setLoading]=useState(true);
 useEffect(()=>{const load=async()=>{try{const token=localStorage.getItem('token');const profile=await axios.get('http://localhost:8080/api/v1/users/customerProfile',{headers:{Authorization:'Bearer '+token}});const r=await axios.get(`http://localhost:8080/api/v1/bookings/customer/${encodeURIComponent(profile.data.emailId)}`);setBookings(r.data);}catch(error){console.error(error);}finally{setLoading(false);}};load();},[]);
 const cancel=async(id)=>{try{const r=await axios.patch(`http://localhost:8080/api/v1/bookings/${id}/status?status=CANCELLED`);setBookings(items=>items.map(b=>b.id===id?r.data:b));}catch(error){alert('Unable to cancel booking');}};
 return <Fragment><br/><hr/><div className='head'><h2>My Bookings</h2></div><hr/><div className='booking-history'>{loading?<p>Loading bookings...</p>:bookings.length>0?<table><thead><tr><th>Booking ID</th><th>Vehicle</th><th>Pickup</th><th>Dropoff</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>{bookings.map(b=><tr key={b.id}><td>{b.id}</td><td>{b.vehicleId}</td><td>{new Date(b.pickupDate).toLocaleString()}</td><td>{new Date(b.dropoffDate).toLocaleString()}</td><td>{b.amount}</td><td>{b.status}</td><td>{['PENDING','CONFIRMED'].includes(b.status)&&<button onClick={()=>cancel(b.id)}>Cancel</button>}</td></tr>)}</tbody></table>:<p>No bookings found.</p>}</div></Fragment>;
};
export default BookingHistory;
