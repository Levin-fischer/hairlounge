package org.hairlounge.controller;

import lombok.RequiredArgsConstructor;
import org.hairlounge.model.BarberService;
import org.hairlounge.service.BarberServiceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
@RequiredArgsConstructor
public class ServiceController {

    private final BarberServiceService service;

    @GetMapping
    public List<BarberService> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<BarberService> getById(@PathVariable Long id) {
        return service.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<BarberService> create(@RequestBody BarberService barberService) {
        return ResponseEntity.ok(service.save(barberService));
    }

    @PutMapping("/{id}")
    public ResponseEntity<BarberService> update(@PathVariable Long id,
                                                 @RequestBody BarberService updated) {
        return service.findById(id).map(existing -> {
            updated.setId(id);
            return ResponseEntity.ok(service.save(updated));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
