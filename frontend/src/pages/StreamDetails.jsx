import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { MOCK_STREAMS } from '../data/mockData';

const StreamDetails = () => {
  const { id } = useParams();
  const [stream, setStream] = useState(null);

  useEffect(() => {
    // Eventually replace with API fetch
    const fetchStream = async () => {
      try {
        const res = await fetch(`/api/streams/${id}`);
        if(res.ok) {
           const data = await res.json();
           setStream(data);
        } else {
           // fallback to mock for now
           setStream(MOCK_STREAMS.find(s => s._id === id));
        }
      } catch (err) {
        setStream(MOCK_STREAMS.find(s => s._id === id));
      }
    };
    fetchStream();
  }, [id]);

  if (!stream) {
    return <div className="text-white text-center py-20"><Navbar/>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-bms-dark text-bms-text">
      <Navbar />
      <div className="relative h-[500px] w-full flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 blur-sm" 
          style={{ backgroundImage: `url(${stream.posterUrl})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bms-dark to-transparent" />
        
        <div className="relative z-10 max-w-6xl mx-auto px-5 w-full flex flex-col md:flex-row gap-10 items-center md:items-end pb-10">
          <img src={stream.posterUrl} alt={stream.title} className="w-64 rounded-xl shadow-2xl border border-bms-border" />
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{stream.title}</h1>
            <p className="text-lg text-bms-muted mb-6 max-w-2xl">{stream.description}</p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-6 text-sm font-medium">
              <span className="bg-[#272732] px-3 py-1 rounded">{stream.language}</span>
              <span className="bg-[#272732] px-3 py-1 rounded">{stream.genre}</span>
              <span className="bg-[#272732] px-3 py-1 rounded">{stream.duration} min</span>
            </div>
            
            <button className="bg-bms-accent hover:bg-bms-accent-hover text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-[0_4px_20px_rgba(248,68,100,0.4)]">
              Rent for ₹{stream.price}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreamDetails;
