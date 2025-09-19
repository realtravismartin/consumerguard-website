import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield } from 'lucide-react';

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <Shield className="w-8 h-8 text-blue-600" />
          <span className="text-xl font-bold text-gray-900">ConsumerGuard</span>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link 
            to="/" 
            className={`font-medium transition-colors ${
              isActive('/') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            Home
          </Link>
          <Link 
            to="/submit-complaint" 
            className={`font-medium transition-colors ${
              isActive('/submit-complaint') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            Submit Complaint
          </Link>
          <Link 
            to="/login" 
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              isActive('/login') 
                ? 'bg-blue-600 text-white' 
                : 'border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
            }`}
          >
            Client Login
          </Link>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden focus:outline-none" 
          aria-label="Toggle menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </nav>
      
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="container mx-auto px-4 py-3 flex flex-col space-y-3">
            <Link 
              to="/" 
              className={`font-medium py-2 transition-colors ${
                isActive('/') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/submit-complaint" 
              className={`font-medium py-2 transition-colors ${
                isActive('/submit-complaint') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Submit Complaint
            </Link>
            <Link 
              to="/login" 
              className={`font-medium py-2 transition-colors ${
                isActive('/login') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Client Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navigation;
