import Navbar from '../components/Navbar';
import { MOCK_EVENTS } from '../data/mockData';
import { MapPin, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const Events = () => {
  return (
    <div className="min-h-screen bg-bms-dark text-bms-text">
      <Navbar />
      <div className="max-w-6xl mx-auto px-5 py-12">
        <h1 className="text-4xl font-bold mb-2">Upcoming Events</h1>
        <p className="text-lg text-bms-muted mb-10">
          Comedy shows, music concerts, and live performances near you.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {MOCK_EVENTS.map((evt) => (
            <Link to={`/event/${evt._id}`} key={evt._id} className="bg-bms-card rounded-xl overflow-hidden border border-bms-border flex flex-col sm:flex-row group cursor-pointer block">
              <div className="sm:w-2/5 aspect-video sm:aspect-auto overflow-hidden">
                <img 
                    src={evt.imageUrl} 
                    alt={evt.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
              </div>
              <div className="p-6 sm:w-3/5 flex flex-col justify-center">
                <span className="text-xs uppercase tracking-wider text-bms-accent font-bold mb-2">{evt.category}</span>
                <h3 className="text-2xl font-bold mb-2">{evt.title}</h3>
                <p className="text-sm text-gray-400 mb-4 line-clamp-2">{evt.description}</p>
                
                <div className="flex flex-col gap-2 text-sm text-bms-muted mb-6">
                    <span className="flex items-center gap-2"><Calendar size={16} /> {new Date(evt.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    <span className="flex items-center gap-2"><MapPin size={16} /> {evt.location}</span>
                </div>
                
                <div className="mt-auto flex justify-between items-center">
                    <span className="text-lg font-bold">₹{evt.price} onwards</span>
                    <button className="bg-transparent border border-bms-accent text-bms-accent hover:bg-bms-accent hover:text-white px-6 py-2 rounded-lg font-medium transition-colors">
                        Book
                    </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;
