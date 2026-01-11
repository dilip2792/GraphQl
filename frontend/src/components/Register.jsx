import React from 'react'
import { useMutation } from "@apollo/client/react";
import { REGISTER } from '../graphql/auth'

const Register = () => {
     const [register, { loading, error }] = useMutation(REGISTER);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const { data } = await register({
      variables: {
        name: form.name.value,
        email: form.email.value,
        password: form.password.value,
      },
    });

    localStorage.setItem('token', data.register.token);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" />
      <input name="email" placeholder="Email" />
      <input name="password" type="password" placeholder="Password" />
      <button disabled={loading}>Register</button>
      {error && <p>{error.message}</p>}
    </form>
  )
}

export default Register
