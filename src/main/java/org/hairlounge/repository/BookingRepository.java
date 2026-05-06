package org.hairlounge.repository;

import org.hairlounge.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByDatum(LocalDate datum);

    boolean existsByDatumAndUhrzeit(LocalDate datum, LocalTime uhrzeit);

    List<Booking> findByDatumOrderByUhrzeit(LocalDate datum);

    List<Booking> findAllByOrderByDatumAscUhrzeitAsc();
}
