package org.hairlounge.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class BookingRequest {

    @NotBlank(message = "Vorname ist erforderlich")
    private String vorname;

    @NotBlank(message = "Nachname ist erforderlich")
    private String nachname;

    @NotBlank(message = "E-Mail ist erforderlich")
    @Email(message = "Bitte gib eine gültige E-Mail-Adresse ein")
    private String email;

    @NotBlank(message = "Telefonnummer ist erforderlich")
    @Pattern(regexp = "^[+0-9][0-9 ]{6,19}$", message = "Bitte gib eine gültige Telefonnummer ein")
    private String telefon;

    @NotNull(message = "Service ist erforderlich")
    private Long serviceId;

    @NotNull(message = "Datum ist erforderlich")
    @Future(message = "Das Datum muss in der Zukunft liegen")
    private LocalDate datum;

    @NotNull(message = "Uhrzeit ist erforderlich")
    private LocalTime uhrzeit;

    private String nachricht;
}
