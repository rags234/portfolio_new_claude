package com.rajat.portfolio.controller;

import com.rajat.portfolio.model.Project;
import com.rajat.portfolio.service.ProjectService;
import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/projects")
@RequiredArgsConstructor
public class ProjectController {

    private final ProjectService service;

    @GetMapping
    public List<Project> getAll() {
        return service.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Project create(@Valid @RequestBody Project project) {
        project.setId(null);
        return service.save(project);
    }

    @PutMapping("/{id}")
    public Project update(@PathVariable Long id, @Valid @RequestBody Project updated) {
        Project existing = service.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Project not found: " + id));
        existing.setName(updated.getName());
        existing.setTech(updated.getTech());
        existing.setDescription(updated.getDescription());
        existing.setGithubUrl(updated.getGithubUrl());
        existing.setLiveUrl(updated.getLiveUrl());
        return service.save(existing);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        if (!service.existsById(id)) throw new EntityNotFoundException("Project not found: " + id);
        service.deleteById(id);
    }
}
