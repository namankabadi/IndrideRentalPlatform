import React,{useEffect,useState} from 'react';
import axios from 'axios';
import '../../styles/ownerstyle/OwnerBookingHistory.css';

const OwnerBookingHistory=()=>{
 const [bookings,setBookings]=useState([]); const [ownerEmail,setOwnerEmail]=useState('');
 useEffect(()=>{const load=async()=>{try{const token=localStorage.getItem('token');const owner=await axios.get('http://localhost:8080/api/v2/users/ownerProfile',{headers:{Authorization:'Bearer '+token}});setOwnerEmail(owner.data.emailId);const r=await axios.get('http://localhost:8080/api/v1/bookings');setBookings(r.data.filter(b=>b.ownerId===owner.data.emailId));}catch(error){console.error(error)}};load();},[]);
 const changeStatus=async(id,status)=>{try{const r=await axios.patch(`http://localhost:8080/api/v1/bookings/${id}/status?status=${status}`);setBookings(items=>items.map(b=>b.id===id?r.data:b));}catch(error){alert(error.response?.data?.message||'Unable to update booking');}};
 return <div className='booking-history'><h2>Owner Booking Requests</h2><p>{ownerEmail}</p><table><thead><tr><th>Booking</th><th>Customer</th><th>Vehicle</th><th>Pickup</th><th>Dropoff</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead><tbody>{bookings.map(b=><tr key={b.id}><td>{b.id}</td><td>{b.userId}</td><td>{b.vehicleId}</td><td>{new Date(b.pickupDate).toLocaleString()}</td><td>{new Date(b.dropoffDate).toLocaleString()}</td><td>{b.amount}</td><td>{b.status}</td><td>{b.status==='PENDING'&&<><button onClick={()=>changeStatus(b.id,'CONFIRMED')}>Accept</button> <button onClick={()=>changeStatus(b.id,'REJECTED')}>Reject</button></>}{b.status==='CONFIRMED'&&<button onClick={()=>changeStatus(b.id,'ACTIVE')}>Start rental</button>}{b.status==='ACTIVE'&&<button onClick={()=>changeStatus(b.id,'COMPLETED')}>Complete</button>}{['PENDING','CONFIRMED'].includes(b.status)&&<button onClick={()=>changeStatus(b.id,'CANCELLED')}>Cancel</button>}</td></tr>)}</tbody></table>{bookings.length===0&&<p>No booking requests found.</p>}</div>;
};
export default OwnerBookingHistory;
