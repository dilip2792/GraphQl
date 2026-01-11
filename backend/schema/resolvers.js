import {
  registerUser,
  loginUser,
  logout,
} from '../controllers/auth.controller.js';

const resolvers = {
  User: {
    id: (parent) => parent._id.toString(),
  },

  Mutation: {
    register: (_, args) => registerUser(args),

    login: (_, args) => loginUser(args),

    logout: (_, __, { user }) => {
  if (!user) {
    throw new Error("Not authenticated");
  }
  return true;
}


  },
};

export default resolvers;
