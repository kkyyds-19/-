import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { User, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { user, signOut } = useAuthStore();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-[#4A6FA5]">LinguaLearn</span>
            </Link>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              <Link to="/" className="border-b-2 border-[#4A6FA5] text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium">
                Home
              </Link>
              <Link to="/courses" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 text-sm font-medium">
                Courses
              </Link>
              <Link to="/progress" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 text-sm font-medium">
                Progress
              </Link>
              <Link to="/community" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 text-sm font-medium">
                Community
              </Link>
            </div>
          </div>
          <div className="flex items-center">
            {user ? (
              <div className="ml-3 relative">
                <div className="flex items-center">
                  <button
                    onClick={() => navigate('/profile')}
                    className="flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4A6FA5]"
                  >
                    <span className="sr-only">Open user menu</span>
                    {user.avatar_url ? (
                      <img className="h-8 w-8 rounded-full" src={user.avatar_url} alt={user.name} />
                    ) : (
                      <div className="h-8 w-8 rounded-full bg-[#4A6FA5] flex items-center justify-center text-white">
                        <User size={16} />
                      </div>
                    )}
                  </button>
                  <button
                    onClick={handleSignOut}
                    className="ml-2 p-2 text-gray-500 hover:text-gray-700 focus:outline-none"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/auth"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#4A6FA5] hover:bg-[#3A5A85] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4A6FA5]"
              >
                Sign In
              </Link>
            )}
            <div className="ml-4 flex md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#4A6FA5]"
              >
                <span className="sr-only">Open main menu</span>
                {mobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 bg-gray-100">
              Home
            </Link>
            <Link to="/courses" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50">
              Courses
            </Link>
            <Link to="/progress" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50">
              Progress
            </Link>
            <Link to="/community" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50">
              Community
            </Link>
            {user && (
              <Link to="/profile" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50">
                Profile
              </Link>
            )}
            {!user && (
              <Link to="/auth" className="block px-3 py-2 rounded-md text-base font-medium text-[#4A6FA5] hover:text-[#3A5A85] hover:bg-gray-50">
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
