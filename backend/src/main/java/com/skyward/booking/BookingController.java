package com.skyward.booking;

import com.skyward.service.ServiceOffering;
import com.skyward.service.ServiceOfferingRepository;
import jakarta.validation.Valid;
import java.time.Instant;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {
    private final BookingRepository bookings;
    private final ServiceOfferingRepository services;

    public BookingController(BookingRepository bookings, ServiceOfferingRepository services) {
        this.bookings = bookings;
        this.services = services;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Booking createBooking(@Valid @RequestBody CreateBookingRequest request) {
        ServiceOffering service = services.findById(request.serviceId())
                .filter(ServiceOffering::active)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Service not found"));

        Booking booking = new Booking(
                null,
                service.id(),
                service.title(),
                request.clientName().trim(),
                request.email().trim().toLowerCase(),
                request.location().trim(),
                request.scheduledDate(),
                request.details() == null ? "" : request.details().trim(),
                BookingStatus.REQUESTED,
                Instant.now()
        );
        return bookings.save(booking);
    }

    @GetMapping("/{id}")
    public Booking getBooking(@PathVariable String id) {
        return bookings.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found"));
    }
}
