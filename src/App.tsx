import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Dashboard, LoginPage } from '@/pages';
import { ErrorBoundary, NotFound, ProtectedRoute, PublicRoute } from '@/components';

function App() {
  return (
    <ErrorBoundary>
      <Routes>
        {/* Default route redirects to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Public route for login */}
        <Route 
          path="/login" 
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          } 
        />
        
        {/* Protected route for dashboard */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        
        {/* 404 Not Found route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#ffffff',
            color: '#374151',
            border: '1px solid #e1e5e9',
            borderRadius: '8px',
            padding: '12px 16px',
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '1.4',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
            maxWidth: '288px', // 18rem
            width: '288px'
          },
          success: {
            style: {
              background: '#f0f9f4',
              color: '#166534',
              borderColor: '#d1fae5',
            },
          },
          error: {
            style: {
              background: '#fef2f2',
              color: '#dc2626',
              borderColor: '#fecaca',
            },
          },
        }}
      />
    </ErrorBoundary>
  );
}

export default App;
