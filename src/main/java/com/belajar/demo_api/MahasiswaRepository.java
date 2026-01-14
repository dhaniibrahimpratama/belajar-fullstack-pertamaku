package com.belajar.demo_api;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MahasiswaRepository extends JpaRepository<Mahasiswa, Long> {
    // KOSONG AJA!
    // Spring Boot sudah otomatis bikinin fungsi:
    // .findAll() -> SELECT * FROM mahasiswa
    // .save()    -> INSERT INTO mahasiswa
}