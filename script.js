const form = document.getElementById("formPeminjaman");
const daftarBuku = document.getElementById("daftarBuku");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const nama = document.getElementById("namaPeminjam").value;
  const kelas = document.getElementById("kelas").value;
  const judul = document.getElementById("judulBuku").value;
  const penerbit = document.getElementById("penerbit").value;
  const tglPinjam = document.getElementById("tglPinjam").value;
  const tglKembali = document.getElementById("tglKembali").value;

  const li = document.createElement("li");
  li.innerHTML = `
    <p><strong>Nama:</strong> ${nama}</p>
    <p><strong>Kelas:</strong> ${kelas}</p>
    <p><strong>Judul Buku:</strong> ${judul}</p>
    <p><strong>Penerbit/Penulis:</strong> ${penerbit}</p>
    <p><strong>Tanggal Pinjam:</strong> ${tglPinjam}</p>
    <p><strong>Tanggal Kembali:</strong> ${tglKembali}</p>
    <span class="status status-pinjam">Dipinjam</span>
    <div class="actions">
      <button class="statusToggle">Kembalikan</button>
      <button class="edit">Edit</button>
      <button class="hapus">Hapus</button>
    </div>
  `;

  // Tombol hapus
  li.querySelector(".hapus").addEventListener("click", () => {
    li.remove();
  });

  // Tombol status
  li.querySelector(".statusToggle").addEventListener("click", (e) => {
    const status = li.querySelector(".status");
    if (status.classList.contains("status-pinjam")) {
      status.classList.remove("status-pinjam");
      status.classList.add("status-kembali");
      status.innerText = "Dikembalikan";
      e.target.innerText = "Pinjam Lagi";
    } else {
      status.classList.remove("status-kembali");
      status.classList.add("status-pinjam");
      status.innerText = "Dipinjam";
      e.target.innerText = "Kembalikan";
    }
  });

  // Tombol edit
  li.querySelector(".edit").addEventListener("click", () => {
    document.getElementById("namaPeminjam").value = nama;
    document.getElementById("kelas").value = kelas;
    document.getElementById("judulBuku").value = judul;
    document.getElementById("penerbit").value = penerbit;
    document.getElementById("tglPinjam").value = tglPinjam;
    document.getElementById("tglKembali").value = tglKembali;
    li.remove();
  });

  daftarBuku.appendChild(li);
  form.reset();
});
