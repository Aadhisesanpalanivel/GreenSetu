import { useState, useEffect, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import WasteForm from '../components/WasteForm';

const Dashboard = () => {
    const { user, token } = useContext(AuthContext);
    const [listings, setListings] = useState([]);
    const [filter, setFilter] = useState('');

    useEffect(() => {
        fetchListings();
    }, [filter]);

    const fetchListings = async () => {
        try {
            let url = 'http://localhost:5001/api/waste';
            if (filter) url += `?type=${filter}`;

            const res = await fetch(url);
            const data = await res.json();
            setListings(data);
        } catch (error) {
            console.error('Error fetching listings:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this listing?')) return;
        try {
            const res = await fetch(`http://localhost:5001/api/waste/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                setListings(listings.filter(l => l._id !== id));
            }
        } catch (error) {
            console.error(error);
        }
    };

    const myListings = listings.filter(l => l.generator && l.generator._id === user._id);
    const otherListings = listings.filter(l => l.generator && l.generator._id !== user._id);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    Hello, <span className="text-green-600">{user.name}</span>
                </h1>
                <div className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    Role: {user.role.toUpperCase()}
                </div>
            </div>

            {user.role === 'generator' && (
                <WasteForm onListingAdded={(newItem) => setListings([...listings, newItem])} />
            )}

            {user.role === 'industry' && (
                <div className="mb-6 flex gap-4 items-center bg-white p-4 rounded-lg shadow-sm">
                    <span className="font-semibold text-gray-700">Filter by Type:</span>
                    {['Organic', 'Cooked', 'Peels'].map(type => (
                        <button
                            key={type}
                            onClick={() => setFilter(filter === type ? '' : type)}
                            className={`px-4 py-1 rounded-full border transition ${filter === type ? 'bg-green-600 text-white border-green-600' : 'text-gray-600 hover:bg-gray-50'}`}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            )}

            <div className="grid md:grid-cols-1 gap-6">
                <h2 className="text-2xl font-bold text-gray-800 border-b pb-2">
                    {user.role === 'generator' ? 'Your Active Listings' : 'Available Waste Near You'}
                </h2>

                {/* Simple list view for prototype */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                    {(user.role === 'generator' ? myListings : otherListings).map(listing => (
                        <div key={listing._id} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition border border-gray-100">
                            <div className="flex justify-between items-start mb-4">
                                <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded uppercase tracking-wide">
                                    {listing.wasteType}
                                </span>
                                <span className="text-gray-500 text-sm">{new Date(listing.createdAt).toLocaleDateString()}</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{listing.quantity} kg</h3>
                            <p className="text-gray-600 mb-4">{listing.description}</p>

                            {user.role === 'generator' ? (
                                <button
                                    onClick={() => handleDelete(listing._id)}
                                    className="text-red-600 text-sm font-medium hover:text-red-800"
                                >
                                    Delete Listing
                                </button>
                            ) : (
                                <button className="w-full bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition">
                                    Request Pickup
                                </button>
                            )}
                        </div>
                    ))}

                    {(user.role === 'generator' ? myListings : otherListings).length === 0 && (
                        <p className="text-gray-500 col-span-3 text-center py-10">No listings found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
