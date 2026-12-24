package com.skyward.service;

import java.math.BigDecimal;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("services")
public record ServiceOffering(
        @Id String id,
        String title,
        String category,
        String description,
        BigDecimal priceFrom,
        String duration,
        String iconKey,
        boolean featured,
        boolean active
) {}
