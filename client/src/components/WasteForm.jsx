import { useState, useContext } from 'react';
import AuthContext from '../context/AuthContext';

const WasteForm = ({ onListingAdded }) => {
    const [formData, setFormData] = useState({
        wasteType: '',
        quantity: '',
        description: ''
    });
    const { token } = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!token) return;

        try {
            const res = await fetch('http://localhost:5001/api/waste', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok) {
                onListingAdded(data);
                setFormData({ wasteType: '', quantity: '', description: '' });
            } else {
                alert('Failed to add listing');
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-md mb-8 border border-gray-100">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Add New Waste Listing</h3>
            <form onSubmit={handleSubmit} className="grid md:grid-cols-4 gap-4">
                <select
                    value={formData.wasteType}
                    onChange={(e) => setFormData({ ...formData, wasteType: e.target.value })}
                    className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                    required
                >
                    <option value="">Select Type</option>
                    <option value="Organic">Organic / Food Scraps</option>
                    <option value="Cooked">Cooked Food</option>
                    <option value="Peels">Vegetable Peels</option>
                </select>
                <input
                    type="number"
                    placeholder="Quantity (kg)"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                    required
                />
                <input
                    type="text"
                    placeholder="Description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                    required
                />
                <button type="submit" className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition">
                    Add Listing
                </button>
            </form>
        </div>
    );
};

export default WasteForm;
