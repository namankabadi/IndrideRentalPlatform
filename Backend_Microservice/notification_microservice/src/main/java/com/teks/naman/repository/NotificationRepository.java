package com.teks.naman.repository;
import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;
import com.teks.naman.model.Notification;
public interface NotificationRepository extends MongoRepository<Notification,String> {
 List<Notification> findByRecipientIdAndRecipientRoleOrderByCreatedAtDesc(String recipientId,String recipientRole);
 long countByRecipientIdAndRecipientRoleAndReadFalse(String recipientId,String recipientRole);
}
