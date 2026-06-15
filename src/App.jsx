import { Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import DefaultLayout from './layout/DefaultLayout';

// Import Pages
import Home from './pages/Home';

import ProtectedRoute from './ProtectedRoute';

function App() {

  return (
    <Routes>
      {/* Public Routes - No authentication required */}
      <Route path="/" element={<DefaultLayout />}>
        <Route index element={<Home />} />
      </Route>
      
      {/* Protected Routes - Require authentication */}
      <Route element={<ProtectedRoute />}>
        {/* Add protected routes here */}
      </Route>
      
      {/* Catch-all route for 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
