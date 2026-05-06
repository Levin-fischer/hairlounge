package org.hairlounge.config;

import lombok.RequiredArgsConstructor;
import org.hairlounge.model.BarberService;
import org.hairlounge.repository.BarberServiceRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final BarberServiceRepository serviceRepository;

    @Bean
    CommandLineRunner initData() {
        return args -> {
            if (serviceRepository.count() > 0) return;

            serviceRepository.save(BarberService.builder()
                    .name("Haircut")
                    .beschreibung("Klassischer Haarschnitt mit Styling und Finish")
                    .preis(35.0)
                    .dauerInMinuten(30)
                    .build());

            serviceRepository.save(BarberService.builder()
                    .name("Skin Fade")
                    .beschreibung("Moderner Fade mit sauberem Übergang und Styling")
                    .preis(40.0)
                    .dauerInMinuten(45)
                    .build());

            serviceRepository.save(BarberService.builder()
                    .name("Beard Trim")
                    .beschreibung("Bart trimmen, formen und pflegen")
                    .preis(25.0)
                    .dauerInMinuten(20)
                    .build());

            serviceRepository.save(BarberService.builder()
                    .name("Haircut + Beard")
                    .beschreibung("Haarschnitt und Bartpflege kombiniert – der komplette Look")
                    .preis(55.0)
                    .dauerInMinuten(60)
                    .build());

            serviceRepository.save(BarberService.builder()
                    .name("Kids Cut")
                    .beschreibung("Haarschnitt für Kinder bis 12 Jahre")
                    .preis(25.0)
                    .dauerInMinuten(25)
                    .build());
        };
    }
}
