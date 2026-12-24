package com.skyward.booking;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record CreateBookingRequest(
        @NotBlank String serviceId,
        @NotBlank @Size(max = 100) String clientName,
        @NotBlank @Email @Size(max = 254) String email,
        @NotBlank @Size(max = 250) String location,
        @NotNull @FutureOrPresent LocalDate scheduledDate,
        @Size(max = 2000) String details
) {}
