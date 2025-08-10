import { type FormEvent, useState } from "react";
import { authApi } from "../api/auth.api";
import AuthCard from "../components/AuthCard";
import Button from "../components/Button";
import Input from "../components/Input";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await authApi.forgotPassword(email);
      setSent(true);
    } catch (err: any) {
      setError(err.message || "No se pudo enviar el correo");
    }
  };

  return (
    <AuthCard
      title="Recuperar contraseña"
      subtitle="Te enviaremos un enlace si el correo existe"
    >
      {sent ? (
        <div className="text-green-600">Revisa tu correo para continuar.</div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-3">
          <Input
            placeholder="Correo electrónico"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <Button type="submit" className="w-full">
            Enviar enlace
          </Button>
        </form>
      )}
    </AuthCard>
  );
}
