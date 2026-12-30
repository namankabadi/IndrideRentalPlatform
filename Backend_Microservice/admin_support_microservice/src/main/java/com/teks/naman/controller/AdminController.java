package com.teks.naman.controller;
import java.util.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.web.bind.annotation.*;
import com.teks.naman.model.SupportTicket;
import com.teks.naman.repository.SupportTicketRepository;
@RestController
@RequestMapping("/api/v1/admin")
@CrossOrigin(origins={"http://localhost:3000","http://localhost:3001","http://localhost:3002"})
public class AdminController {
 @Autowired MongoTemplate mongo; @Autowired SupportTicketRepository tickets;
 @Value("${ADMIN_EMAIL:admin@indiride.com}") private String adminEmail;
 @Value("${ADMIN_PASSWORD}") private String adminPassword;
 @PostMapping("/login") public Map<String,Object> login(@RequestBody Map<String,String> input){
  if(adminEmail.equalsIgnoreCase(input.get("emailId")) && adminPassword.equals(input.get("password"))) return Map.of("token","admin-token","role","admin","emailId",adminEmail);
  throw new RuntimeException("Invalid admin credentials");
 }
 @GetMapping("/analytics") public Map<String,Object> analytics(){
  Map<String,Object> r=new LinkedHashMap<>(); r.put("vehicles",count("vehicles")); r.put("bookings",count("Booking")); r.put("payments",count("PaymentDetails")); r.put("supportTickets",count("support_tickets")); r.put("openSupportTickets",tickets.findAll().stream().filter(t->"OPEN".equals(t.getStatus())).count());
  double revenue=0.0; try {for(org.bson.Document d:mongo.findAll(org.bson.Document.class,"PaymentDetails")){Object v=d.get("totalAmountPaid");if(v!=null)revenue+=Double.parseDouble(v.toString());}}catch(Exception ignored){}
  r.put("revenue",revenue); return r;
 }
 @GetMapping("/bookings") public List<org.bson.Document> bookings(){return mongo.findAll(org.bson.Document.class,"Booking");}
 @GetMapping("/vehicles") public List<org.bson.Document> vehicles(){return mongo.findAll(org.bson.Document.class,"vehicles");}
 @GetMapping("/payments") public List<org.bson.Document> payments(){return mongo.findAll(org.bson.Document.class,"PaymentDetails");}
 private long count(String collection){return mongo.count(new Query(),collection);}
 @GetMapping("/tickets") public List<SupportTicket> getTickets(){return tickets.findAll();}
 @PostMapping("/tickets") public SupportTicket createTicket(@RequestBody SupportTicket ticket){ticket.setStatus("OPEN");ticket.setCreatedAt(new Date());ticket.setUpdatedAt(new Date());return tickets.save(ticket);}
 @PatchMapping("/tickets/{id}") public SupportTicket updateTicket(@PathVariable String id,@RequestBody SupportTicket input){SupportTicket ticket=tickets.findById(id).orElseThrow();if(input.getStatus()!=null)ticket.setStatus(input.getStatus());if(input.getAssignedTo()!=null)ticket.setAssignedTo(input.getAssignedTo());if(input.getResponse()!=null)ticket.setResponse(input.getResponse());ticket.setUpdatedAt(new Date());return tickets.save(ticket);}
}
