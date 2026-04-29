package com.rajat.portfolio.controller;

import com.rajat.portfolio.dto.ContactRequest;
import com.rajat.portfolio.service.ContactService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/contact")
@RequiredArgsConstructor
public class ContactController {

    private final ContactService contactService;

    @PostMapping
    public Map<String, Object> submit(@Valid @RequestBody ContactRequest req) {
        var saved = contactService.save(req);
        return Map.of("status", "ok", "id", saved.getId());
    }
}
