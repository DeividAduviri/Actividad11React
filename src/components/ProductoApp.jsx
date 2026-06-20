import styles from "./productoApp.module.css";

function ProductoApp({ imagen, nombre, precio, categoria, disponible }) {
  return (
    <div className={styles.card}>
      <img
        src={imagen}
        alt={nombre}
        className={styles.imagen}
      />

      <h2>{nombre}</h2>
      <p><strong>Precio:</strong> ${precio}</p>
      <p><strong>Categoría:</strong> {categoria}</p>

      <p
        className={
          disponible ? styles.disponible : styles.agotado
        }
      >
        {disponible ? "Disponible" : "Agotado"}
      </p>
    </div>
  );
}

export default ProductoApp;