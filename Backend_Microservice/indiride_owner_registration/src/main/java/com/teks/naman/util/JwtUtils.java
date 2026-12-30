package com.teks.naman.util;

import java.time.Instant;
import java.util.Date;
import java.util.LinkedHashMap;
import java.util.Map;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

public class JwtUtils {

//	    @Value("${jwt.secretKey}")
	private static final String signingKey = System.getenv().getOrDefault(
			"JWT_SECRET_KEY", "local-development-secret-change-me");

	private JwtUtils() {
	}

	public static Map<String, String> generateToken(String username) {
		Date tokenCreationDate = new Date();

		Date expiration = Date.from(Instant.now().plusSeconds(500));

		String token = Jwts.builder().setSubject(username) // claims
				.setIssuedAt(tokenCreationDate)
//	                .issuedAt(tokenCreationDate)
				.setExpiration(expiration).signWith(SignatureAlgorithm.HS256, signingKey)
//	                .signWith(getSecretKey(), SignatureAlgorithm.HS256)
				.compact();

		Map<String, String> tokenwithMessage = new LinkedHashMap<>();

		tokenwithMessage.put("token", token);

		tokenwithMessage.put("message", "User has been successfully logged in...");

		return tokenwithMessage;
	}

//	    private static Key  getSecretKey()
//	    {
//	        byte [] array= Decoders.BASE64.decode(secretKey);
//	        return Keys.hmacShaKeyFor(array);
	//
//	    }
	public static String extractUsername(String token) {
        Claims claims = Jwts.parser().setSigningKey(signingKey).parseClaimsJws(token).getBody();
        return claims.getSubject();
    }

}
