package com.teks.naman.model;
import java.util.Date;
import java.util.UUID;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
@Document(collection="notifications")
public class Notification {
 @Id private String id=UUID.randomUUID().toString();
 private String recipientId; private String recipientRole; private String bookingId; private String type; private String title; private String message; private boolean read=false; private Date createdAt=new Date();
 public String getId(){return id;} public void setId(String id){this.id=id;} public String getRecipientId(){return recipientId;} public void setRecipientId(String v){recipientId=v;} public String getRecipientRole(){return recipientRole;} public void setRecipientRole(String v){recipientRole=v;} public String getBookingId(){return bookingId;} public void setBookingId(String v){bookingId=v;} public String getType(){return type;} public void setType(String v){type=v;} public String getTitle(){return title;} public void setTitle(String v){title=v;} public String getMessage(){return message;} public void setMessage(String v){message=v;} public boolean isRead(){return read;} public void setRead(boolean v){read=v;} public Date getCreatedAt(){return createdAt;} public void setCreatedAt(Date v){createdAt=v;}
}
