package com.rajat.portfolio.service;

import com.rajat.portfolio.dto.ContactRequest;
import com.rajat.portfolio.model.ContactMessage;
import com.rajat.portfolio.repository.ContactMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
@RequiredArgsConstructor
public class ContactService {

    private final ContactMessageRepository repo;

    public ContactMessage save(ContactRequest req) {
        return repo.save(ContactMessage.builder()
                .name(req.name())
                .email(req.email())
                .message(req.message())
                .createdAt(Instant.now())
                .build());
    }
}
