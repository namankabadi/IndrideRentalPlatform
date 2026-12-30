package com.teks.naman.repository;
import org.springframework.data.mongodb.repository.MongoRepository;
import com.teks.naman.model.Wallet;
public interface WalletRepository extends MongoRepository<Wallet,String>{}
