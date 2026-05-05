import { useState } from "react";

function LoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://127.0.0.1:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      const data = await res.json();

      if (data.user) {
        // 🔐 guardar sesión
        localStorage.setItem("user", JSON.stringify(data.user));

        // 🚀 redirigir
        window.location.href = "/products";
      } else {
        alert("Credenciales incorrectas");
      }

    } catch (error) {
      console.error(error);
      alert("Error al conectar con el servidor");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">

      <div className="card shadow-lg border-0" style={{ width: "380px", borderRadius: "15px" }}>
        
        <div className="card-body p-4">

          <h3 className="text-center mb-4 text-primary fw-bold">
            Inventario Pro
          </h3>

          <p className="text-center text-muted mb-4">
            Inicia sesión para continuar
          </p>

          <form onSubmit={login}>

            <div className="mb-3">
              <label className="form-label">Correo</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Contraseña</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button className="btn btn-primary w-100 py-2 mt-2">
              Ingresar
            </button>

          </form>

        </div>
      </div>

    </div>
  );
}

export default LoginPage;