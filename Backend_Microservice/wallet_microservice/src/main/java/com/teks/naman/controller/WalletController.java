package com.teks.naman.controller;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.teks.naman.model.Wallet;
import com.teks.naman.repository.WalletRepository;
@RestController
@RequestMapping("/wallets")
@CrossOrigin(origins={"http://localhost:3000","http://localhost:3001","http://localhost:3002"})
public class WalletController {
 @Autowired WalletRepository repository;
 @PostMapping public Wallet create(@RequestBody Wallet wallet){wallet.setId(java.util.UUID.randomUUID().toString());return repository.save(wallet);}
 @GetMapping("/{id}") public ResponseEntity<Wallet> get(@PathVariable String id){return repository.findById(id).map(ResponseEntity::ok).orElseGet(()->ResponseEntity.notFound().build());}
 @PutMapping("/{id}/{operation}") public ResponseEntity<?> update(@PathVariable String id,@PathVariable String operation,@RequestBody Map<String,Object> body){
  return repository.findById(id).map(wallet->{double amount=Double.parseDouble(body.get("balance").toString()); if("deduct".equalsIgnoreCase(operation)){if(wallet.getBalance()<amount)return ResponseEntity.badRequest().body("Insufficient balance");wallet.setBalance(wallet.getBalance()-amount);}else if("add".equalsIgnoreCase(operation)){wallet.setBalance(wallet.getBalance()+amount);}else{return ResponseEntity.badRequest().body("Invalid operation");}return ResponseEntity.ok(repository.save(wallet));}).orElseGet(()->ResponseEntity.notFound().build());
 }
}
