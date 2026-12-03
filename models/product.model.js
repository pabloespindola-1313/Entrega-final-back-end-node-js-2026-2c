export const createProductModel = (data) => {
  
    if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Los datos del producto no son válidos");
  }

  const {
    nombre,
    precio,
    descripcion,
    categoria,
    stock
  } = data;

  if (!nombre || nombre.trim() === "") {
    throw new Error("El nombre del producto es obligatorio");
  }

  if (typeof precio !== "number" || precio <= 0) {
    throw new Error("El precio debe ser un numero mayor a cero");
  }

  if (!Number.isInteger(stock) || stock < 0) {
    throw new Error("El stock debe ser un numero entero mayor o igual a cero");
  }
  
  return {
    nombre,
    precio,
    descripcion,
    categoria,
    stock,
  };
};
