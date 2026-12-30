package com.teks.naman.model;
import java.util.Date;
import java.util.UUID;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
@Document(collection="support_tickets")
public class SupportTicket {
 @Id private String id=UUID.randomUUID().toString(); private String customerId; private String subject; private String description; private String category="GENERAL"; private String status="OPEN"; private String assignedTo; private String response; private Date createdAt=new Date(); private Date updatedAt=new Date();
 public String getId(){return id;} public void setId(String v){id=v;} public String getCustomerId(){return customerId;} public void setCustomerId(String v){customerId=v;} public String getSubject(){return subject;} public void setSubject(String v){subject=v;} public String getDescription(){return description;} public void setDescription(String v){description=v;} public String getCategory(){return category;} public void setCategory(String v){category=v;} public String getStatus(){return status;} public void setStatus(String v){status=v;} public String getAssignedTo(){return assignedTo;} public void setAssignedTo(String v){assignedTo=v;} public String getResponse(){return response;} public void setResponse(String v){response=v;} public Date getCreatedAt(){return createdAt;} public void setCreatedAt(Date v){createdAt=v;} public Date getUpdatedAt(){return updatedAt;} public void setUpdatedAt(Date v){updatedAt=v;}
}
