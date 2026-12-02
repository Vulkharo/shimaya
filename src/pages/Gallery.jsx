const FOTOS_SHIMAYA = {
  principal:
    'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80',
  salon1:
    'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=80',
  gyozas:
    'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80',
  ramen:
    'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80',
  barra:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
};

export default function Gallery() {
  return (
    <section className="mb-md-4">
      {/* Vista Móvil: imagen hero única */}
      <div className="d-md-none">
        <img
          src={FOTOS_SHIMAYA.principal}
          alt="Platos nikkei y makis Shimaya"
          className="w-100"
          style={{ height: 270, objectFit: 'cover' }}
        />
      </div>

      {/* Vista Escritorio: mosaico 1 grande + 4 pequeñas */}
      <div className="container d-none d-md-block pt-4">
        <div className="row g-3">
          <div className="col-md-6">
            <img
              src={FOTOS_SHIMAYA.principal}
              alt="Makis y platos principales Shimaya"
              className="gallery-main-img shimaya-shadow"
            />
          </div>
          <div className="col-md-6">
            <div className="row g-3">
              <div className="col-6">
                <img
                  src={FOTOS_SHIMAYA.salon1}
                  alt="Salón principal Shimaya"
                  className="gallery-sub-img shimaya-shadow"
                />
              </div>
              <div className="col-6">
                <img
                  src={FOTOS_SHIMAYA.gyozas}
                  alt="Gyozas artesanales"
                  className="gallery-sub-img shimaya-shadow"
                />
              </div>
              <div className="col-6">
                <img
                  src={FOTOS_SHIMAYA.ramen}
                  alt="Ramen tradicional"
                  className="gallery-sub-img shimaya-shadow"
                />
              </div>
              <div className="col-6">
                <img
                  src={FOTOS_SHIMAYA.barra}
                  alt="Barra japonesa Shimaya"
                  className="gallery-sub-img shimaya-shadow"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}