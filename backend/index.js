import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';

import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express4';

import authMiddleware from './middleware/auth.js';
import typeDefs from './schema/typeDefs.js';
import resolvers from './schema/resolvers.js';
import connectDB from './config/db.js';

async function startServer() {
  const app = express();

  await connectDB();

  app.use(cors({ origin: '*', credentials: true }));
  app.use(express.json());

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();

  app.use(
    '/graphql',
    expressMiddleware(server, {
      context: async ({ req }) => {
        const auth = await authMiddleware({ req });
        return { req, user: auth.user };
      },
    })
  );

  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => {
    console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`);
  });
}

startServer();
