import { useMutation } from "@apollo/client/react";
import { LOGIN } from "../graphql/auth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [login, { loading, error }] = useMutation(LOGIN);
    const navigate=useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    try {
      const { data } = await login({
        variables: {
          email: form.email.value,
          password: form.password.value,
        },
      });

      localStorage.setItem("token", data.login.token);
      navigate('/hello')
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <input
        name="email"
        type="email"
        placeholder="Email"
        required
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        required
      />

      <button disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>

      {error && <p style={{ color: "red" }}>{error.message}</p>}
    </form>
  );
};

export default Login;
