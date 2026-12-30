package com.teks.naman.controller;
import java.util.Map;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.teks.naman.model.Notification;
import com.teks.naman.repository.NotificationRepository;
@RestController
@RequestMapping("/api/v1/notifications")
@CrossOrigin(origins={"http://localhost:3000","http://localhost:3001","http://localhost:3002"})
public class NotificationController {
 @Autowired NotificationRepository repository;
 @GetMapping("/{role}/{recipientId}") public List<Notification> get(@PathVariable String role,@PathVariable String recipientId){return repository.findByRecipientIdAndRecipientRoleOrderByCreatedAtDesc(recipientId,role);}
 @GetMapping("/count/{role}/{recipientId}") public Map<String,Long> count(@PathVariable String role,@PathVariable String recipientId){return Map.of("count",repository.countByRecipientIdAndRecipientRoleAndReadFalse(recipientId,role));}
 @PostMapping public Notification create(@RequestBody Notification notification){return repository.save(notification);}
 @PatchMapping("/{id}/read") public Notification read(@PathVariable String id){Notification n=repository.findById(id).orElseThrow();n.setRead(true);return repository.save(n);}
}
