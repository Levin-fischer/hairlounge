package org.hairlounge.dto;

import lombok.Builder;
import lombok.Data;
import org.hairlounge.model.BookingStatus;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Data
@Builder
public class BookingResponse {
    private Long id;
    private String vorname;
    private String nachname;
    private String email;
    private String telefon;
    private String serviceName;
    private double servicePreis;
    private LocalDate datum;
    private LocalTime uhrzeit;
    private String nachricht;
    private BookingStatus status;
    private LocalDateTime erstelltAm;
}
