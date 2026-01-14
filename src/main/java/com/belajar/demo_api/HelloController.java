package com.belajar.demo_api;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class HelloController {

    // 1. Panggil Tukang SQL tadi
    @Autowired
    private MahasiswaRepository repository;

    // GET: Ambil data dari Database MySQL
    @GetMapping("/api/data")
    public List<Mahasiswa> ambilData() {
        return repository.findAll(); // Otomatis "SELECT * FROM mahasiswa"
    }

    // POST: Simpan ke Database MySQL
    @PostMapping("/api/data")
    public Mahasiswa tambahData(@RequestBody Mahasiswa mhsBaru) {
        return repository.save(mhsBaru); // Otomatis "INSERT INTO mahasiswa..."
    }

    // DELETE: Hapus data berdasarkan ID
    // URL-nya nanti: http://localhost:8080/api/data/{id}
    @DeleteMapping("/api/data/{id}")
    public void hapusData(@PathVariable Long id) {
        repository.deleteById(id); // Perintah sakti penghapus data
    }

    // PUT: Update data lama
    // URL: http://localhost:8080/api/data/{id}
    @PutMapping("/api/data/{id}")
    public Mahasiswa updateData(@PathVariable Long id, @RequestBody Mahasiswa mhsBaru) {
        // Trik Spring Boot:
        // Kalau kita save() pakai data yang SUDAH ADA ID-nya, dia otomatis UPDATE.
        // Tapi Mahasiswa mhsBaru dari React biasanya belum bawa ID.
        // Jadi kita harus tempel ID-nya dulu secara manual (atau lewat konstruktor/setter),
        // Tapi karena kita pakai Class biasa, kita akali sedikit:
        
        // Cari dulu data lamanya (opsional, tapi bagus buat validasi)
        Mahasiswa mhsLama = repository.findById(id).orElseThrow();
        
        // Kita bikin objek baru yang punya ID sama dengan yang lama, tapi isi baru
        // (Karena field ID di class Mahasiswa itu private dan gak ada setter, 
        //  kita asumsikan Spring Data pintar menanganinya, atau kita modifikasi dikit class Mahasiswa-nya).
        
        // -- UPDATE LOGIKA SEDIKIT UNTUK PEMULA --
        // Biar gampang, kita update class Mahasiswa dulu biar punya Setter.
        mhsLama.setNama(mhsBaru.getNama());
        mhsLama.setJurusan(mhsBaru.getJurusan());
        
        return repository.save(mhsLama);
    }
}