import Login from "./components/Login";
import Register from "./components/Register";
import Hello from "./components/Hello";
import PrivateRoute from "./components/PrivateRoute";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* 🔐 Protected routes */}
      <Route element={<PrivateRoute />}>
        <Route path="/hello" element={<Hello />} />
      </Route>
    </Routes>
  );
}

export default App;
