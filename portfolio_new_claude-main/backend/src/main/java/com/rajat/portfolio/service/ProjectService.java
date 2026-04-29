package com.rajat.portfolio.service;

import com.rajat.portfolio.model.Project;
import com.rajat.portfolio.repository.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProjectService {

    private final ProjectRepository repo;

    public List<Project> findAll() { return repo.findAll(); }
    public Optional<Project> findById(Long id) { return repo.findById(id); }
    public Project save(Project p) { return repo.save(p); }
    public void deleteById(Long id) { repo.deleteById(id); }
    public boolean existsById(Long id) { return repo.existsById(id); }
}
