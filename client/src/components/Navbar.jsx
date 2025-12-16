import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-green-600 text-white shadow-lg">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold tracking-tight hover:text-green-100 transition">
                    GreenSetu
                </Link>

                <div className="flex items-center space-x-6">
                    {user ? (
                        <>
                            <Link to="/dashboard" className="hover:text-green-200 transition">Dashboard</Link>
                            <span className="text-green-200">|</span>
                            <span className="font-semibold">{user.name}</span>
                            <button
                                onClick={handleLogout}
                                className="bg-white text-green-700 px-4 py-1.5 rounded-full font-medium hover:bg-green-50 transition shadow-sm"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="hover:text-green-200 transition font-medium">Login</Link>
                            <Link to="/register" className="bg-white text-green-700 px-4 py-2 rounded-lg font-medium hover:bg-green-50 transition shadow-sm">
                                Get Started
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
