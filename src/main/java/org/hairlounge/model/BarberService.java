package org.hairlounge.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "barber_services")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BarberService {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(length = 500)
    private String beschreibung;

    @Column(nullable = false)
    private double preis;

    @Column(nullable = false)
    private int dauerInMinuten;

    private String bildUrl;
}
