package com.skyward.service;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/services")
public class ServiceController {
    private final ServiceOfferingRepository services;

    public ServiceController(ServiceOfferingRepository services) {
        this.services = services;
    }

    @GetMapping
    public List<ServiceOffering> getActiveServices() {
        return services.findAllByActiveTrueOrderByTitleAsc();
    }
}
