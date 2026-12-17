import { signOut } from 'firebase/auth';
import { get, ref } from 'firebase/database';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { auth, db } from '@/lib/firebase';
import { useAuthUser } from '@/lib/use-auth-user';
import { useDocumentTitle } from '@/lib/use-document-title';

export function Puzzle() {
  const { user, loading: authLoading } = useAuthUser();
  const [progress, setProgress] = useState({ level: 0 });
  const [isLoading, setIsLoading] = useState(true);
  useDocumentTitle('Your Progress — Puzzle Game');

  const userId = user?.uid ?? null;

  useEffect(() => {
    if (!userId) return;

    setIsLoading(true);
    const progressRef = ref(db, `progress/${userId}`);
    get(progressRef).then((snapshot) => {
      setProgress(snapshot.val() || { level: 0 });
      setIsLoading(false);
    });
  }, [userId]);

  if (authLoading || (userId !== null && isLoading)) {
    return (
      <div>
        <p>Loading...</p>
      </div>
    );
  }

  if (userId === null) {
    return (
      <div>
        <h1>Please Login</h1>
        <p>Login to track your progress</p>
        <Link to="/login">
          <button type="button">Log In</button>
        </Link>
        <br />
        <Link to="/signup">
          <button type="button">Sign Up</button>
        </Link>
        <br />
        <Link to="/">Browse Games (No Progress)</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Your Progress</h1>
      <p>Current Level: {progress.level}</p>
      <p>Keep playing games to level up!</p>
      <Link to="/">
        <button type="button">Play Games</button>
      </Link>
      <br />
      <button type="button" onClick={() => signOut(auth)}>
        Sign Out
      </button>
    </div>
  );
}
