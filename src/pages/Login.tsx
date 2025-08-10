import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import Button from "../components/Button";
import Input from "../components/Input";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err: any) {
      setError(err.message || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="EcoCollect"
      subtitle="Inicia sesión en tu cuenta para continuar"
      footer={
        <>
          <div className="mt-2">
            <Link className="link" to="/forgot">
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
          
          <div className="mt-1">
            ¿No tienes una cuenta?{" "}
            <Link className="link" to="/register">
              Regístrate
            </Link>
          </div>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-3">
        <Input
          placeholder="Correo electrónico"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          placeholder="Contraseña"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Ingresando…" : "Iniciar Sesión"}
        </Button>
      </form>
    </AuthCard>
  );
}
