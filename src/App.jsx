import React, { useState } from 'react'
import Dashboard from './pages/Dashboard'
import RegistrationForm from './pages/RegistrationForm'
import { ProductProvider } from './context/ProductContext'
import { LayoutGrid, UserPlus, Github } from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <ProductProvider>
      <div className="min-h-screen">
        {/* Navigation */}
        <nav className="glass-panel" style={{ 
          margin: '1.5rem auto', 
          maxWidth: 'fit-content', 
          padding: '0.5rem', 
          display: 'flex', 
          gap: '0.5rem',
          position: 'sticky',
          top: '1.5rem',
          zIndex: 100,
          borderRadius: '1rem'
        }}>
          <button 
            onClick={() => setActiveTab('dashboard')}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              padding: '0.75rem 1.25rem',
              borderRadius: '0.75rem',
              background: activeTab === 'dashboard' ? 'var(--primary)' : 'transparent',
              color: activeTab === 'dashboard' ? 'white' : 'var(--text-muted)'
            }}
          >
            <LayoutGrid size={18} />
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('form')}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              padding: '0.75rem 1.25rem',
              borderRadius: '0.75rem',
              background: activeTab === 'form' ? 'var(--primary)' : 'transparent',
              color: activeTab === 'form' ? 'white' : 'var(--text-muted)'
            }}
          >
            <UserPlus size={18} />
            Registration
          </button>
        </nav>

        {/* Content */}
        <main className="animate-fade-in" key={activeTab}>
          {activeTab === 'dashboard' ? <Dashboard /> : <RegistrationForm />}
        </main>

        {/* Footer */}
        <footer style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--text-muted)' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '1.5rem' }}>
            <a href="https://linkedin.com/in/emran-rababah/" target="_blank" style={{ color: 'inherit', textDecoration: 'none' }}>LinkedIn</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Documentation</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy</a>
          </div>
          <p style={{ fontSize: '0.85rem' }}>Built with ❤️ for Dealers Auto Center Task</p>
        </footer>
      </div>
    </ProductProvider>
  )
}

export default App
