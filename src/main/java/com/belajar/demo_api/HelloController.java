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
        generateDeskripsiOtomatis(mhsBaru); // <--- Panggil AI dulu sebelum simpan
        return repository.save(mhsBaru);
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
        Mahasiswa mhsLama = repository.findById(id).orElseThrow();
        
        mhsLama.setNama(mhsBaru.getNama());
        mhsLama.setJurusan(mhsBaru.getJurusan());
        
        generateDeskripsiOtomatis(mhsLama); // <--- Panggil AI juga pas update data
        
        return repository.save(mhsLama);
    }

    // Ini logika "AI" sederhana kita
    private void generateDeskripsiOtomatis(Mahasiswa mhs) {
        String jurusan = mhs.getJurusan();
        
        if (jurusan.equals("Teknik Telekomunikasi")) {
            mhs.setDeskripsi("Spesialis 5G & Network Engineer masa depan 📡");
        } 
        else if (jurusan.equals("Teknik Informatika")) {
            mhs.setDeskripsi("Fullstack Developer & AI Enthusiast 💻");
        }
        else if (jurusan.equals("Teknik Elektro")) {
            mhs.setDeskripsi("Perancang IoT & Sistem Kendali Cerdas ⚡");
        }
        else if (jurusan.equals("Teknik Mesin")) {
            mhs.setDeskripsi("Ahli Robotika & Manufaktur Modern 🤖");
        }
        else {
            mhs.setDeskripsi("Mahasiswa Berbakat Calon Pemimpin Bangsa 🇮🇩");
        }
    }
}