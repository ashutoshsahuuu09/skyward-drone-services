package com.skyward.booking;

import java.time.Instant;
import java.time.LocalDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("bookings")
public record Booking(
        @Id String id,
        String serviceId,
        String serviceName,
        String clientName,
        String email,
        String location,
        LocalDate scheduledDate,
        String details,
        BookingStatus status,
        Instant createdAt
) {}
