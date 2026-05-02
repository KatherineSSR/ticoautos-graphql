require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { ApolloServer } = require('apollo-server-express');
const connectDB = require('./config/db');
const typeDefs = require('./graphql/schema');
const resolvers = require('./graphql/resolvers');
const { getUserFromToken } = require('./middlewares/authMiddleware');

connectDB();

const app = express();
app.use(cors({ origin: '*', methods: '*' }));

async function startServer() {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: async ({ req }) => {
      const authHeader = req.headers.authorization || "";
      const user = await getUserFromToken(authHeader);
      return { user };
    }
  });

  await server.start();
  server.applyMiddleware({ app, path: '/graphql' });

  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => {
    console.log(`GraphQL listo en el puerto:${PORT}/graphql`);
  });
}

startServer();