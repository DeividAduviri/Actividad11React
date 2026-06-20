import ProductoApp from "./components/ProductoApp";

function App() {
  const productos = [
    {
      id: 1,
      imagen: "https://triplex.com.bo/wp-content/uploads/2023/06/iphone-14-pro-max-128-GB.jpg",
      nombre: "Iphone 14 pro",
      precio: 850,
      categoria: "Tecnología",
      disponible: true,
    },
    {
      id: 2,
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdEZ6AcWlOhu-HQqIKynwgCVV6VVNLwwxINUpaY9jm8mMtkecashlf9M8k&s=10",
      nombre: "Mouse Gamer",
      precio: 35,
      categoria: "Accesorios",
      disponible: true,
    },
    {
      id: 3,
      imagen: "https://cdn.shopify.com/s/files/1/0477/6368/5540/files/62.jpg?v=1616710388",
      nombre: "Teclado Mecánico",
      precio: 70,
      categoria: "Componentes",
      disponible: false,
    },
    {
      id: 4,
      imagen: "https://i5.walmartimages.com/asr/57c9d692-a364-42bf-a11b-a7212435e2a4.6380fedbbc2c7ba0d0b25e72d8fcec86.jpeg",
      nombre: "Monitor 42 pulgadas",
      precio: 620,
      categoria: "Pantallas",
      disponible: true,
    },
    {
      id: 5,
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmv96K4_EEu19JoUvGkiHPm7djMBfW6tq7k6sVh_1JDF4yxlF8Oql-BkZw&s=10",
      nombre: "Procesador Ryzen 7 5800X",
      precio: 320,
      categoria: "Componentes",
      disponible: true,
    },
    {
      id: 6,
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU_yb0LxYFpK2xhl6CmGClLA213FRfKOtpeCbF52BOGA&s=10",
      nombre: "ram DDR4",
      precio: 85,
      categoria: "Componentes",
      disponible: true,
    },
    {
      id: 7,
      imagen: "https://bgamer.pro/wp-content/uploads/2023/09/msi-4060-ventus-1.jpg",
      nombre: "Tarjeta Gráfica RTX 4060",
      precio: 450,
      categoria: "Componentes",
      disponible: false,
    },
    {
      id: 8,
      imagen: "https://www.power-x.in/cdn/shop/files/M.2._PCIE_NVME_1TB_SSD.png?v=1742900640&width=2048",
      nombre: "SSD NVMe 1TB",
      precio: 95,
      categoria: "Componentes",
      disponible: true,
    },
    {
      id: 9,
      imagen: "https://misik.com.mx/wp-content/uploads/2022/07/Misik-MH611-1.jpg",
      nombre: "Audifonos",
      precio: 110,
      categoria: "Accesorio",
      disponible: true,
    },
    {
      id: 10,
      imagen: "https://m.media-amazon.com/images/I/61xxhaeUKIL._AC_UF894,1000_QL80_.jpg",
      nombre: "Lampara",
      precio: 180,
      categoria: "Accesorio",
      disponible: true,
    },
  ];

  return (
    <div style={{ padding: "20px", }}>
      <h1>Lista de Productos</h1>

      <div
        style={{
          
          padding: "25px",
          
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          
        }}
      >
        {productos.map((producto) => (
          <ProductoApp
            key={producto.id}
            imagen={producto.imagen}
            nombre={producto.nombre}
            precio={producto.precio}
            categoria={producto.categoria}
            disponible={producto.disponible}
          />
        ))}
      </div>
    </div>
  );
}

export default App;