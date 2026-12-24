package com.skyward.service;

import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ServiceOfferingRepository extends MongoRepository<ServiceOffering, String> {
    List<ServiceOffering> findAllByActiveTrueOrderByTitleAsc();
}
