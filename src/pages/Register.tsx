import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthCard from '../components/AuthCard';
import Button from '../components/Button';
import Input from '../components/Input';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmitEvent = async (e: FormEvent) => {
    e.preventDefault(); setError(null);
    if (password !== confirm) return setError('Las contraseñas no coinciden');
    setLoading(true);
    try {
      await register(fullName, email, password);
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'No se pudo registrar');
    } finally { setLoading(false); }
  };

  return (
    <AuthCard title="EcoCollect" subtitle="Crea tu cuenta para empezar a reciclar" footer={
        <>
          <div className="mt-2">
            <Link className="link" to="/forgot">¿Olvidaste tu contraseña?</Link>
          </div>
          <div className="mt-1">
            ¿Ya tienes una cuenta?
            <Link className="link" to="/login">Iniciar Sesión</Link> 
          </div>
        </>
      }>
      <form onSubmit={onSubmitEvent} className="space-y-3">
        <Input placeholder="Nombre completo" value={fullName} onChange={e => setFullName(e.target.value)} required />
        <Input placeholder="Correo electrónico" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <Input placeholder="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        <Input placeholder="Confirmar contraseña" type="password" value={confirm} onChange={e => setConfirm(e.target.value)} required />
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <Button type="submit" disabled={loading} className="w-full">{loading ? 'Creando…' : 'Registrarse'}</Button>
      </form>
    </AuthCard>
  );
}