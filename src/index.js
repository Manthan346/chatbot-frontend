import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import './index.css';
import App from './App';

// Error boundary component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);

    // Show emergency resources if the app crashes
    if (window.emergencyHelp) {
      setTimeout(() => {
        const showEmergency = window.confirm(
          'The app encountered an error. Would you like to see emergency mental health resources?'
        );
        if (showEmergency) {
          window.emergencyHelp();
        }
      }, 1000);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>

            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Something went wrong
            </h2>

            <p className="text-gray-600 mb-6">
              The app encountered an unexpected error. If you need immediate support, help is still available.
            </p>

            <div className="space-y-3 mb-6">
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <h3 className="font-medium text-red-800 mb-2">Emergency Resources:</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Crisis Lifeline:</span>
                    <a href="tel:988" className="text-red-600 font-medium hover:underline">988</a>
                  </div>
                  <div className="flex justify-between">
                    <span>Emergency Services:</span>
                    <a href="tel:911" className="text-red-600 font-medium hover:underline">911</a>
                  </div>
                  <div className="flex justify-between">
                    <span>Crisis Text Line:</span>
                    <span className="text-red-600 font-medium">Text HOME to 741741</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button 
                onClick={() => window.location.reload()} 
                className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
              >
                Reload App
              </button>
              <button 
                onClick={() => window.emergencyHelp && window.emergencyHelp()} 
                className="w-full bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition-colors"
              >
                View All Emergency Resources
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <App />
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              style: {
                background: '#10B981',
              },
            },
            error: {
              style: {
                background: '#EF4444',
              },
            },
          }}
        />
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
