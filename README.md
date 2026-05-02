# ticoautos-graphql
Servicio GraphQL para TicoAutos. 
Permite consultas y gestion de vehiculos, preguntas y usuarios usando la misma base de datos y la autenticacion que el backend REST.

# Stack
Node.js
Express 4
Apollo Server Express
GraphQL
Mongoose
dotenv
jsonwebtoken

# Requisitos
Node.js 18+
npm
Base de datos MongoDB
Clave JWT igual al backend

# Ejecución 
npm install
npm start

Endpoint disponible en: http://localhost:4000/graphql

# Variables de entorno
Configura el archivo env con:
PORT: Puerto del servidor graphQL
DATABASE_URL: url de la conexion a MongoDB
JWT_SECRET:Clave secreta para validar tokens (la misma del backend)


# Funcionalidades
Consultas y paginación de vehículos
Consulta de vehículo por ID
Listado de vehiculos propios
Preguntas y respuestas por vehículo
Inbox de preguntas recibidas
Autenticación con JWT (el mismo token que REST)