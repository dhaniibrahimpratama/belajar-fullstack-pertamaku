import { useEffect, useState } from 'react'

function App() {
  const [daftarMahasiswa, setDaftarMahasiswa] = useState([])
  const [inputNama, setInputNama] = useState("")
  const [inputJurusan, setInputJurusan] = useState("")
  const [editId, setEditId] = useState(null) 

  function ambilDataDariJava() {
    fetch('http://localhost:8080/api/data')
      .then(response => response.json())
      .then(data => setDaftarMahasiswa(data))
      .catch(err => console.error("Gagal ambil data:", err))
  }

  useEffect(() => {
    ambilDataDariJava()
  }, [])

  function handleSimpan(e) {
    e.preventDefault()
    const dataBaru = { nama: inputNama, jurusan: inputJurusan }

    if (editId) {
      fetch(`http://localhost:8080/api/data/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataBaru)
      }).then(() => {
        alert("Data berhasil diperbarui!")
        selesaiSimpan()
      })
    } else {
      fetch('http://localhost:8080/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataBaru)
      }).then(() => {
        alert("Data berhasil disimpan!")
        selesaiSimpan()
      })
    }
  }

  function masukModeEdit(mhs) {
    setInputNama(mhs.nama)
    setInputJurusan(mhs.jurusan)
    setEditId(mhs.id)
  }

  function handleHapus(id) {
    if (window.confirm("Yakin mau menghapus data ini?")) {
      fetch(`http://localhost:8080/api/data/${id}`, {
        method: 'DELETE'
      })
      .then(() => ambilDataDariJava())
    }
  }

  function selesaiSimpan() {
    setInputNama("")
    setInputJurusan("")
    setEditId(null)
    ambilDataDariJava()
  }

  return (
    <div className="min-vh-100 bg-light">
      {/* NAVBAR */}
      <nav className="navbar navbar-dark bg-primary shadow-sm mb-4">
        <div className="container">
          <span className="navbar-brand mb-0 h1">🎓 Portal Akademik + AI</span>
        </div>
      </nav>

      <div className="container">
        <div className="row">
          
          {/* KOLOM KIRI: FORM */}
          <div className="col-md-4 mb-4">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white fw-bold">
                {editId ? "✏️ Edit Mahasiswa" : "➕ Tambah Mahasiswa"}
              </div>
              <div className="card-body">
                <form onSubmit={handleSimpan}>
                  <div className="mb-3">
                    <label className="form-label">Nama Lengkap</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="Contoh: Budi Santoso"
                      value={inputNama}
                      onChange={e => setInputNama(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">Jurusan</label>
                    <select 
                      className="form-select" 
                      value={inputJurusan}
                      onChange={e => setInputJurusan(e.target.value)}
                      required
                    >
                      <option value="">-- Pilih Jurusan --</option>
                      <option value="Teknik Telekomunikasi">Teknik Telekomunikasi</option>
                      <option value="Teknik Informatika">Teknik Informatika</option>
                      <option value="Teknik Elektro">Teknik Elektro</option>
                      <option value="Teknik Mesin">Teknik Mesin</option>
                    </select>
                  </div>

                  <div className="d-grid gap-2">
                    <button type="submit" className={`btn ${editId ? 'btn-warning' : 'btn-primary'}`}>
                      {editId ? "Simpan Perubahan" : "Simpan Data"}
                    </button>
                    {editId && (
                      <button type="button" className="btn btn-secondary" onClick={selesaiSimpan}>
                        Batal
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* KOLOM KANAN: TABEL */}
          <div className="col-md-8">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white fw-bold">
                📋 Daftar Mahasiswa
              </div>
              <div className="card-body p-0">
                <table className="table table-striped table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Nama</th>
                      <th>Jurusan</th>
                      {/* HEADER KOLOM BARU (AI) */}
                      <th>Prediksi Karir (AI)</th>
                      <th style={{width: '150px'}}>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {daftarMahasiswa.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center py-4 text-muted">
                          Belum ada data mahasiswa.
                        </td>
                      </tr>
                    ) : (
                      daftarMahasiswa.map((mhs, index) => (
                        <tr key={mhs.id}>
                          <td>{index + 1}</td>
                          <td className="fw-bold">{mhs.nama}</td>
                          <td>
                            <span className="badge bg-info text-dark">{mhs.jurusan}</span>
                          </td>
                          {/* ISI KOLOM BARU (AI) */}
                          <td>
                             <small className="text-muted fst-italic">
                               {mhs.deskripsi || "Belum ada prediksi"}
                             </small>
                          </td>
                          <td>
                            <button 
                              className="btn btn-sm btn-warning me-2" 
                              onClick={() => masukModeEdit(mhs)}>
                              ✏️
                            </button>
                            <button 
                              className="btn btn-sm btn-danger" 
                              onClick={() => handleHapus(mhs.id)}>
                              🗑️
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default App