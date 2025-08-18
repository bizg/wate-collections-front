import { type FormEvent, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { authApi } from "../api/auth.api";
import AuthCard from "../components/AuthCard";
import Button from "../components/Button";
import Input from "../components/Input";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get("token") || "";
  const [password, setPassword] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await authApi.resetPassword(token, password);
      setDone(true);
    } catch (err: any) {
      setError(err.message || "No se pudo restablecer");
    }
  };

  return (
    <AuthCard title="Restablecer contraseña">
      {done ? (
        <div className="mt-1">
          Tu contraseña ha sido actualizada. Ya puedes <Link className="link text-green-600" to="/login">iniciar sesión.</Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-3">
          <Input
            placeholder="Nueva contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <Button type="submit" className="w-full">
            Guardar
          </Button>
        </form>
      )}
    </AuthCard>
  );
}
