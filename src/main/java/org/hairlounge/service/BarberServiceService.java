package org.hairlounge.service;

import lombok.RequiredArgsConstructor;
import org.hairlounge.model.BarberService;
import org.hairlounge.repository.BarberServiceRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class BarberServiceService {

    private final BarberServiceRepository repository;

    public List<BarberService> findAll() {
        return repository.findAll();
    }

    public Optional<BarberService> findById(Long id) {
        return repository.findById(id);
    }

    public BarberService save(BarberService service) {
        return repository.save(service);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}
