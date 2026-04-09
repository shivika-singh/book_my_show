import Navbar from '../components/Navbar';
import { MOCK_STREAMS } from '../data/mockData';
import { Link } from 'react-router-dom';

const Stream = () => {
  return (
    <div className="min-h-screen bg-bms-dark text-bms-text">
      <Navbar />
      <div className="max-w-6xl mx-auto px-5 py-12">
        <h1 className="text-4xl font-bold mb-2">BookMyShow Stream</h1>
        <p className="text-lg text-bms-muted mb-10">
          Exclusive premium movies available to rent or buy.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {MOCK_STREAMS.map((stream) => (
            <Link to={`/stream/${stream._id}`} key={stream._id} className="bg-bms-card rounded-xl overflow-hidden border border-bms-border group cursor-pointer block">
              <div className="w-full aspect-[2/3] overflow-hidden relative">
                <img 
                    src={stream.posterUrl} 
                    alt={stream.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                />
                <div className="absolute top-2 right-2 bg-bms-accent text-white px-3 py-1 text-xs font-bold rounded-full">
                    Premium
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-1 whitespace-nowrap overflow-hidden text-ellipsis">{stream.title}</h3>
                <p className="text-sm text-bms-muted mb-4">{stream.language} &bull; {stream.genre}</p>
                <div className="flex justify-between items-center text-sm">
                    <span className="font-medium bg-[#272732] px-3 py-1 rounded">Rent ₹{stream.price}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stream;
