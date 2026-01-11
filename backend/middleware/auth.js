import jwt from 'jsonwebtoken';
import User from '../models/User.model.js';

const authMiddleware = async ({ req }) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { user: null };
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');
    return { user };
  } catch {
    return { user: null };
  }
};
export default authMiddleware;
