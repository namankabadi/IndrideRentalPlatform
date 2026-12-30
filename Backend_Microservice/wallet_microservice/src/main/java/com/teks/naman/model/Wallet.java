package com.teks.naman.model;
import java.util.UUID;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
@Document(collection="wallets")
public class Wallet {
 @Id private String id=UUID.randomUUID().toString(); private String name=""; private double balance;
 public Wallet(){} public String getId(){return id;} public void setId(String v){id=v;} public String getName(){return name;} public void setName(String v){name=v;} public double getBalance(){return balance;} public void setBalance(double v){balance=v;}
}
