package org.hairlounge.service;

import lombok.RequiredArgsConstructor;
import org.hairlounge.dto.BookingRequest;
import org.hairlounge.dto.BookingResponse;
import org.hairlounge.model.Booking;
import org.hairlounge.model.BookingStatus;
import org.hairlounge.model.BarberService;
import org.hairlounge.repository.BarberServiceRepository;
import org.hairlounge.repository.BookingRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final BarberServiceRepository serviceRepository;
    private final EmailService emailService;

    private static final Map<DayOfWeek, LocalTime[]> OPENING_HOURS = Map.of(
            DayOfWeek.TUESDAY,   new LocalTime[]{LocalTime.of(9, 0), LocalTime.of(18, 0)},
            DayOfWeek.WEDNESDAY, new LocalTime[]{LocalTime.of(9, 0), LocalTime.of(18, 0)},
            DayOfWeek.THURSDAY,  new LocalTime[]{LocalTime.of(9, 0), LocalTime.of(20, 0)},
            DayOfWeek.FRIDAY,    new LocalTime[]{LocalTime.of(9, 0), LocalTime.of(20, 0)},
            DayOfWeek.SATURDAY,  new LocalTime[]{LocalTime.of(9, 0), LocalTime.of(16, 0)}
    );

    public List<LocalTime> getAvailableTimes(LocalDate date) {
        DayOfWeek day = date.getDayOfWeek();

        if (!OPENING_HOURS.containsKey(day)) {
            return List.of();
        }

        LocalTime[] hours = OPENING_HOURS.get(day);
        LocalTime open = hours[0];
        LocalTime close = hours[1];

        List<LocalTime> bookedTimes = bookingRepository.findByDatum(date)
                .stream()
                .map(Booking::getUhrzeit)
                .toList();

        List<LocalTime> available = new ArrayList<>();
        LocalTime slot = open;
        while (slot.isBefore(close)) {
            if (!bookedTimes.contains(slot)) {
                available.add(slot);
            }
            slot = slot.plusMinutes(30);
        }

        return available;
    }

    public BookingResponse createBooking(BookingRequest request) {
        LocalDate today = LocalDate.now();
        if (!request.getDatum().isAfter(today)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Das Datum muss in der Zukunft liegen");
        }

        DayOfWeek day = request.getDatum().getDayOfWeek();
        if (!OPENING_HOURS.containsKey(day)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "An diesem Tag ist der Barber nicht geöffnet");
        }

        LocalTime[] hours = OPENING_HOURS.get(day);
        if (request.getUhrzeit().isBefore(hours[0]) || !request.getUhrzeit().isBefore(hours[1])) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Die gewählte Uhrzeit liegt ausserhalb der Öffnungszeiten");
        }

        if (bookingRepository.existsByDatumAndUhrzeit(request.getDatum(), request.getUhrzeit())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Diese Uhrzeit ist leider bereits gebucht. Bitte wähle eine andere Zeit.");
        }

        BarberService service = serviceRepository.findById(request.getServiceId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                        "Service nicht gefunden"));

        Booking booking = Booking.builder()
                .vorname(request.getVorname())
                .nachname(request.getNachname())
                .email(request.getEmail())
                .telefon(request.getTelefon())
                .service(service)
                .datum(request.getDatum())
                .uhrzeit(request.getUhrzeit())
                .nachricht(request.getNachricht())
                .status(BookingStatus.ANGEFRAGT)
                .build();

        Booking saved = bookingRepository.save(booking);
        emailService.sendBookingConfirmation(saved);
        emailService.sendAdminNotification(saved);
        return toResponse(saved);
    }

    public List<BookingResponse> getAllBookings() {
        return bookingRepository.findAllByOrderByDatumAscUhrzeitAsc()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public BookingResponse updateStatus(Long id, BookingStatus status) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                        "Buchung nicht gefunden"));
        booking.setStatus(status);
        return toResponse(bookingRepository.save(booking));
    }

    public void deleteBooking(Long id) {
        if (!bookingRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Buchung nicht gefunden");
        }
        bookingRepository.deleteById(id);
    }

    private BookingResponse toResponse(Booking b) {
        return BookingResponse.builder()
                .id(b.getId())
                .vorname(b.getVorname())
                .nachname(b.getNachname())
                .email(b.getEmail())
                .telefon(b.getTelefon())
                .serviceName(b.getService().getName())
                .servicePreis(b.getService().getPreis())
                .datum(b.getDatum())
                .uhrzeit(b.getUhrzeit())
                .nachricht(b.getNachricht())
                .status(b.getStatus())
                .erstelltAm(b.getErstelltAm())
                .build();
    }
}
