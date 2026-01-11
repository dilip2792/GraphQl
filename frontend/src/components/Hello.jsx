import { useNavigate } from "react-router-dom";

const Hello = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // remove auth token
    localStorage.removeItem("token");

    // redirect to login
    navigate("/login");
  };

  return (
    <div>
      <h1>Hello 👋 You are logged in!</h1>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Hello;
