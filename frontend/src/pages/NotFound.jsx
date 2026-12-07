
function NotFound() {
  return (
    <div className="container mt-5 text-center">
      <h1>404</h1>
      <h3>Halaman Tidak Ditemukan</h3>
      <p>Maaf, halaman yang kamu cari tidak tersedia.</p>

      <a href="/" className="btn btn-primary">
        Kembali ke Dashboard
      </a>
    </div>
  );
}

export default NotFound;
