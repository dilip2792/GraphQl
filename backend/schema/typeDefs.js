const typeDefs = `#graphql
 type User {
  id: ID!
  name: String!
  email: String!
  createdAt: String
  updatedAt: String
}

type AuthPayload {
  token: String!
  user: User!
}

type Query {
  users: [User!]!
  user(id: ID!): User
  me: User
}

type Mutation {
  register(name: String!, email: String!, password: String!): AuthPayload!
  login(email: String!, password: String!): AuthPayload!
  logout: Boolean!   
}

`;

export default typeDefs;
