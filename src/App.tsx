import React from 'react';
import { AdminPage } from './components/AdminPage';
import { MacroLabExperience } from './components/MacroLabExperience';

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  return path === '/admin' ? <AdminPage /> : <MacroLabExperience />;
}
