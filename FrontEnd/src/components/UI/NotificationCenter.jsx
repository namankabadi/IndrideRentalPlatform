import React, { useEffect, useState } from 'react';
import axios from 'axios';

const NotificationCenter = () => {
  const [notifications,setNotifications]=useState([]);
  const role=localStorage.getItem('role') || 'customer';

  useEffect(()=>{
    const load=async()=>{
      const token=localStorage.getItem('token');
      if(!token)return;
      try{
        const profileUrl=role==='owner'?'http://localhost:8080/api/v2/users/ownerProfile':'http://localhost:8080/api/v1/users/customerProfile';
        const profile=await axios.get(profileUrl,{headers:{Authorization:'Bearer '+token}});
        const id=profile.data.emailId;
        const response=await axios.get(`http://localhost:8080/api/v1/notifications/${role}/${encodeURIComponent(id)}`);
        setNotifications(response.data);
      }catch(error){setNotifications([]);}
    }; load();
  },[role]);

  const markRead=async(id)=>{await axios.patch(`http://localhost:8080/api/v1/notifications/${id}/read`);setNotifications(items=>items.map(n=>n.id===id?{...n,read:true}:n));};

  return <div style={{maxWidth:800,margin:'30px auto',padding:20}}><h2>Notifications</h2>{notifications.length===0?<p>No notifications yet.</p>:notifications.map(n=><div key={n.id} style={{border:'1px solid #ddd',borderRadius:8,padding:12,marginBottom:10,background:n.read?'#fff':'#eef7ff'}}><strong>{n.title}</strong><p>{n.message}</p><small>{n.createdAt?new Date(n.createdAt).toLocaleString():''}</small>{!n.read&&<button style={{float:'right'}} onClick={()=>markRead(n.id)}>Mark read</button>}</div>)}</div>;
};
export default NotificationCenter;
