# API REST - Gestión de Productos

API REST desarrollada con **Node.js y Express** para administrar productos de una tienda oficial. Permite consultar, crear y eliminar productos, utilizando **Firebase Firestore** como base de datos y **JSON Web Tokens (JWT)** para proteger las rutas.

## Tecnologías utilizadas

- **Node.js:** entorno de ejecución de JavaScript.
- **Express:** framework para crear el servidor y las rutas de la API.
- **Firebase Admin SDK:** conexión con los servicios de Firebase.
- **Cloud Firestore:** base de datos NoSQL en la nube.
- **JWT (JSON Web Token):** autenticación y protección de rutas.
- **CORS:** permite gestionar solicitudes desde otros orígenes.
- **Body-parser:** permite procesar datos enviados en formato JSON.
- **dotenv:** permite utilizar variables de entorno.

## Requisitos previos

Para ejecutar el proyecto necesitás tener instalado:

- [Node.js](https://nodejs.org/)
- npm (se instala junto con Node.js).
- Una cuenta de Firebase con un proyecto y una base de datos Firestore.
- [Postman](https://www.postman.com/) (opcional, para probar los endpoints).

## Instalación

1. Clonar el repositorio:

   ```
   git clone URL_DEL_REPOSITORIO
   ```

2. Ingresar a la carpeta del proyecto:

   ```
   cd entregafinal-talentotech2026-2c-nodejs
   ```

3. Instalar las dependencias:

   ```
   npm install
   ```

## Configuración de variables de entorno

Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
PORT=3000
JWT_SECRET=tu_clave_secreta
```

Reemplazar `tu_clave_secreta` por una clave propia y segura.

## Configuración de Firebase

1. Crear un proyecto desde [Firebase Console](https://console.firebase.google.com/).
2. Crear una base de datos Cloud Firestore.
3. Generar una clave privada para una cuenta de servicio desde la configuración del proyecto.
4. Guardar el archivo JSON de credenciales dentro de la carpeta `config`.
5. Nombrar el archivo `firebase-credentials.json`.

La estructura esperada es:

```
config/
├── firebase.js
└── firebase-credentials.json
```

**Importante:** el archivo de credenciales contiene información privada. No debe compartirse ni subirse a GitHub.

La API utiliza una colección llamada `products` en Firestore para almacenar los productos.

## Ejecución del servidor

Para iniciar el servidor:

```
npm start
```

Por defecto, la API estará disponible en:

```
http://localhost:3000
```

## Endpoints

### Autenticación

| Método | Endpoint      | Descripción                            |
| ------ | ------------- | -------------------------------------- |
| POST   | `/auth/login` | Inicia sesión y devuelve un token JWT. |

El login recibe un objeto JSON con las credenciales:

```json
{
  "usuario": "admin",
  "password": "123456"
}
```

Si las credenciales son correctas, devuelve un token JWT que deberá utilizarse para acceder a las rutas protegidas.

### Productos

Todas las rutas de productos requieren autenticación mediante un token JWT.

| Método | Endpoint               | Descripción                    |
| ------ | ---------------------- | ------------------------------ |
| GET    | `/api/products`        | Obtiene todos los productos.   |
| GET    | `/api/products/:id`    | Obtiene un producto por su ID. |
| POST   | `/api/products/create` | Crea un nuevo producto.        |
| DELETE | `/api/products/:id`    | Elimina un producto por su ID. |

### Envío del token

Para realizar solicitudes a los endpoints de productos, incluir el token recibido al iniciar sesión en el encabezado HTTP:

```
Authorization: Bearer TU_TOKEN
```

### Ejemplo de creación de un producto

Enviar una solicitud POST a:

```
http://localhost:3000/api/products/create
```

Con el siguiente cuerpo JSON de ejemplo:

```json
{
  "nombre": "Producto de ejemplo",
  "precio": 1500,
  "descripcion": "Descripción del producto"
}
```

Los campos del ejemplo son ilustrativos. La API almacena los datos recibidos en el cuerpo de la solicitud.

## Manejo de errores HTTP

La API contempla los siguientes códigos de estado:

| Código | Descripción                                  |
| ------ | -------------------------------------------- |
| 201    | Recurso creado correctamente.                |
| 200    | Solicitud procesada correctamente.           |
| 400    | Solicitud inválida.                          |
| 401    | No autorizado: falta un token o es inválido. |
| 403    | Acceso prohibido.                            |
| 404    | Ruta o producto no encontrado.               |
| 500    | Error interno del servidor.                  |

## Estructura del proyecto

```text
entregafinal-talentotech2026-2c-nodejs/
│
├── config/
│   ├── firebase.js
│   └── firebase-credentials.json
│
├── controllers/
│   └── products.controller.js
│
├── middlewares/
│   └── auth.middleware.js
│
├── node_modules/
│
├── routes/
│   ├── auth.routes.js
│   └── products.routes.js
│
├── services/
│   └── products.service.js
│
├── .env
├── .gitignore
├── index.js
├── package.json
└── README.md
```

## Seguridad

Los siguientes archivos contienen información privada y no deben subirse al repositorio:

- `.env`
- `config/firebase-credentials.json`

El archivo `.gitignore` incluye:

```gitignore
node_modules/
.env
config/firebase-credentials.json
```

## Pruebas

Los endpoints pueden probarse utilizando Postman:

1. Iniciar sesión mediante `POST /auth/login`.
2. Copiar el token JWT recibido.
3. Configurar el encabezado `Authorization` con el formato `Bearer TU_TOKEN`.
4. Probar las operaciones de consulta, creación y eliminación de productos.

---

**Proyecto desarrollado como entrega final del curso de Node.js - Talento Tech.**
