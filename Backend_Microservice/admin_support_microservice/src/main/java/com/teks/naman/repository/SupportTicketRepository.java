package com.teks.naman.repository;
import org.springframework.data.mongodb.repository.MongoRepository;
import com.teks.naman.model.SupportTicket;
public interface SupportTicketRepository extends MongoRepository<SupportTicket,String>{}
