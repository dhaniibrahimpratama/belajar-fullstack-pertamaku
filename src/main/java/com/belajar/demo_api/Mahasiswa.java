package com.belajar.demo_api;

import jakarta.persistence.*; // Import alat-alat database

@Entity // 1. Tandanya ini adalah TABEL DATABASE
@Table(name = "mahasiswa") 
public class Mahasiswa {

    @Id // 2. Ini adalah Primary Key (KTP-nya data)
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto Increment (No urut otomatis)
    private Long id;

    private String nama;
    private String jurusan;
    private String deskripsi; // Kolom baru buat hasil AI

    // KOSONGAN (Wajib ada buat JPA)
    public Mahasiswa() {}

    // Constructor buat kita pakai
    public Mahasiswa(String nama, String jurusan) {
        this.nama = nama;
        this.jurusan = jurusan;
    }

    // GETTER (Biar datanya bisa diambil)
    public Long getId() { return id; }
    public String getNama() { return nama; }
    public String getJurusan() { return jurusan; }

    // SETTER (Supaya data bisa diedit)
    public void setNama(String nama) { this.nama = nama; }
    public void setJurusan(String jurusan) { this.jurusan = jurusan; }
    
    public String getDeskripsi() { return deskripsi; }
    public void setDeskripsi(String deskripsi) { this.deskripsi = deskripsi; }
}