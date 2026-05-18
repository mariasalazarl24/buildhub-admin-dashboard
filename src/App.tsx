import { useEffect } from 'react';
import { Router } from '@/router';
import { useAuthStore } from '@/store/authStore';
import './index.css';

function App() {
  const checkAuth = useAuthStore((state) => state.checkAuth);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return <Router />;
}

export default App;
