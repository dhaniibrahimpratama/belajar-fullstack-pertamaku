import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [daftarMahasiswa, setDaftarMahasiswa] = useState([])
  
  // STATE INPUT DATA
  const [inputNama, setInputNama] = useState("")
  const [inputJurusan, setInputJurusan] = useState("")
  
  // STATE MODE EDIT
  const [editId, setEditId] = useState(null) 

  // --- 1. AMBIL DATA (READ) ---
  function ambilDataDariJava() {
    fetch('http://localhost:8080/api/data')
      .then(response => response.json())
      .then(data => setDaftarMahasiswa(data))
      .catch(err => console.error("Gagal ambil data:", err))
  }

  useEffect(() => {
    ambilDataDariJava()
  }, [])

  // --- 2. FUNGSI TOMBOL SIMPAN (CREATE & UPDATE) ---
  function handleSimpan() {
    const dataBaru = { nama: inputNama, jurusan: inputJurusan }

    if (editId) {
      // MODE UPDATE (PUT)
      fetch(`http://localhost:8080/api/data/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataBaru)
      }).then(() => {
        alert("Berhasil diupdate!")
        selesaiSimpan()
      })
    } else {
      // MODE TAMBAH BARU (POST)
      fetch('http://localhost:8080/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataBaru)
      }).then(() => {
        alert("Berhasil disimpan!")
        selesaiSimpan()
      })
    }
  }

  // --- 3. FUNGSI MASUK MODE EDIT ---
  function masukModeEdit(mhs) {
    console.log("Mengedit:", mhs) // Cek di Console browser
    setInputNama(mhs.nama)        // Masukkan nama ke kotak input
    setInputJurusan(mhs.jurusan)  // Masukkan jurusan ke kotak input
    setEditId(mhs.id)             // Set ID biar tombol tahu ini mode edit
  }

  // --- 4. FUNGSI HAPUS (DELETE) ---
  function handleHapus(id) {
    if (window.confirm("Yakin mau dihapus?")) {
      fetch(`http://localhost:8080/api/data/${id}`, {
        method: 'DELETE'
      })
      .then(() => ambilDataDariJava())
    }
  }

  // Reset Form jadi kosong lagi
  function selesaiSimpan() {
    setInputNama("")
    setInputJurusan("")
    setEditId(null)
    ambilDataDariJava()
  }

  return (
    <div style={{ padding: '50px', fontFamily: 'Arial' }}>
      <h1>Aplikasi Kampus Full Stack 🎓</h1>

      {/* FORM INPUT */}
      <div style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
        <h3>{editId ? "Edit Mahasiswa ✏️" : "Tambah Mahasiswa Baru ➕"}</h3>
        
        <input 
          placeholder="Nama Mahasiswa" 
          value={inputNama} // <--- INI KUNCINYA! Harus ada value={inputNama}
          onChange={e => setInputNama(e.target.value)}
          style={{ marginRight: '10px', padding: '8px' }}
        />
        
        <input 
          placeholder="Jurusan" 
          value={inputJurusan} // <--- INI JUGA PENTING
          onChange={e => setInputJurusan(e.target.value)}
          style={{ marginRight: '10px', padding: '8px' }}
        />
        
        <button 
          onClick={handleSimpan} 
          style={{ padding: '8px 20px', background: editId ? 'orange' : 'blue', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          {editId ? "Update Data" : "Simpan Data"}
        </button>
        
        {/* Tombol Batal kalau gak jadi ngedit */}
        {editId && (
          <button onClick={selesaiSimpan} style={{ marginLeft: '10px', background: 'grey', color: 'white', border:'none', padding: '8px', cursor: 'pointer' }}>
            Batal
          </button>
        )}
      </div>

      {/* TABEL DATA */}
      <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
        <thead>
          <tr style={{ background: '#007bff', color: 'white' }}>
            <th>No</th>
            <th>Nama Mahasiswa</th>
            <th>Jurusan</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {daftarMahasiswa.map((mhs, index) => (
            <tr key={mhs.id}>
              <td>{index + 1}</td>
              <td>{mhs.nama}</td>
              <td>{mhs.jurusan}</td>
              <td>
                <button 
                  onClick={() => masukModeEdit(mhs)} 
                  style={{ marginRight: '5px', background: '#ffc107', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}>
                  Edit ✏️
                </button>
                
                <button 
                  onClick={() => handleHapus(mhs.id)}
                  style={{ background: '#dc3545', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  Hapus 🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App