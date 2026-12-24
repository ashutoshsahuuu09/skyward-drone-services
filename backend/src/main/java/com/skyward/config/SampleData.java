package com.skyward.config;

import com.skyward.service.ServiceOffering;
import com.skyward.service.ServiceOfferingRepository;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SampleData {
    @Bean
    CommandLineRunner seedServices(ServiceOfferingRepository services) {
        return args -> {
            if (services.count() == 0) {
                services.saveAll(List.of(
                        new ServiceOffering("aerial-photography", "Aerial photography", "CREATIVE",
                                "A fresh perspective for places, people, and big ideas.",
                                new BigDecimal("249"), "From 2 hours", "camera", true, true),
                        new ServiceOffering("land-survey", "Land & site survey", "MAPPING",
                                "Detailed aerial mapping for planning your next move.",
                                new BigDecimal("390"), "From half a day", "map", false, true),
                        new ServiceOffering("property-inspection", "Property inspection", "INSPECTION",
                                "See roofs and structures up close, without the climb.",
                                new BigDecimal("180"), "From 90 minutes", "home", false, true)
                ));
            }
        };
    }
}
