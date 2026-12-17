import { signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Button, Container, Input } from '@/components/ui';
import { auth } from '@/lib/firebase';
import { useDocumentTitle } from '@/lib/use-document-title';

export function Login() {
  const navigate = useNavigate();
  useDocumentTitle('Sign In — Puzzle Game');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    if (!password.trim()) {
      setError('Password is required');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
      setIsLoading(false);
    }
  };

  return (
    <Container>
      <h1 style={{ marginBottom: '0.5rem' }}>Welcome Back</h1>
      <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
        Sign in to continue playing
      </p>

      <form onSubmit={handleLogin}>
        <Input
          label="Email"
          id="email"
          type="email"
          value={email}
          onChange={setEmail}
          disabled={isLoading}
          placeholder="you@example.com"
        />
        <Input
          label="Password"
          id="password"
          type="password"
          value={password}
          onChange={setPassword}
          disabled={isLoading}
          placeholder="Enter your password"
        />

        {error && (
          <p style={{ color: '#ef4444', marginBottom: '1rem' }}>{error}</p>
        )}

        <Button type="submit" disabled={isLoading} style={{ width: '100%' }}>
          {isLoading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>

      <p style={{ marginTop: '1.5rem', textAlign: 'center', color: '#6b7280' }}>
        Don&apos;t have an account?{' '}
        <Link to="/signup" style={{ color: '#3b82f6', textDecoration: 'none' }}>
          Sign up
        </Link>
      </p>

      <p style={{ marginTop: '1rem', textAlign: 'center' }}>
        <Link to="/" style={{ color: '#6b7280', textDecoration: 'none' }}>
          Back to Home
        </Link>
      </p>
    </Container>
  );
}
