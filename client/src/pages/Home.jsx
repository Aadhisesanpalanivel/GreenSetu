import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Hero Section */}
            <div className="bg-green-600 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        Bridge the Gap Between <br />
                        <span className="text-yellow-300">Waste</span> and <span className="text-green-200">Resource</span>
                    </h1>
                    <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto opacity-90">
                        Connect food waste generators with processing industries.
                        Join the movement towards a circular economy and zero-waste cities.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link to="/register" className="bg-white text-green-700 px-8 py-3 rounded-xl font-bold text-lg hover:bg-gray-100 transition shadow-lg transform hover:-translate-y-1">
                            Join as Generator
                        </Link>
                        <Link to="/register" className="border-2 border-white text-white px-8 py-3 rounded-xl font-bold text-lg hover:bg-white hover:text-green-700 transition shadow-lg transform hover:-translate-y-1">
                            Join as Industry
                        </Link>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-20 container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">How GreenSetu Works</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard
                        number="1"
                        title="List Waste"
                        desc="Generators post details about segregated food waste quantity and type."
                    />
                    <FeatureCard
                        number="2"
                        title="Get Matched"
                        desc="Our system connects you with nearby biogas or composting units."
                    />
                    <FeatureCard
                        number="3"
                        title="Track Impact"
                        desc="Monitor pickup status and see your contribution to the environment."
                    />
                </div>
            </div>
        </div>
    );
};

const FeatureCard = ({ number, title, desc }) => (
    <div className="bg-white p-8 rounded-2xl shadow-md text-center hover:shadow-xl transition duration-300 border border-gray-100">
        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
            {number}
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{desc}</p>
    </div>
);

export default Home;
