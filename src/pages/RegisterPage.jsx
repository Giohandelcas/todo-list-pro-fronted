import { useState } from "react";

function RegisterPage() {
  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (res.ok) {
        alert("Registro exitoso");
        console.log("Token:", data.token);
        // Aquí podrías guardar el token en localStorage y redirigir
        localStorage.setItem("token", data.token);
      } else {
        alert(data.message || "Error al registrar");
      }

    } catch (err) {
      console.error("Error en el registro:", err);
      alert("Error de conexión");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h2>Registro</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Usuario:</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            required
          />
        </div>
        <div style={{ marginTop: 10 }}>
          <label>Contraseña:</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>
        <button style={{ marginTop: 20 }} type="submit">Registrarse</button>
      </form>
    </div>
  );
}

export default RegisterPage;

