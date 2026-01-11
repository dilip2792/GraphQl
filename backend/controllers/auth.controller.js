import User from '../models/User.model.js';
import generateToken from '../utils/generateToken.js';

export const registerUser = async ({ name, email, password }) => {
  const userExists = await User.findOne({ email });
  if (userExists) throw new Error('User already exists');

  const user = await User.create({ name, email, password });

  return {
    token: generateToken(user._id),
    user,
  };
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error('Invalid credentials');

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new Error('Invalid credentials');

  return {
    token: generateToken(user._id),
    user,
  };
};
export const logout = async (token) => {
  if (!token) {
    throw new Error("No token provided");
  }
  return true;
};

