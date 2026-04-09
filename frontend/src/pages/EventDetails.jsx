import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { MOCK_EVENTS } from '../data/mockData';
import { Calendar, MapPin } from 'lucide-react';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    // Eventually replace with API fetch
    const fetchEvent = async () => {
       try {
         const res = await fetch(`/api/events/${id}`);
         if(res.ok) {
           const data = await res.json();
           setEvent(data);
         } else {
           setEvent(MOCK_EVENTS.find(e => e._id === id));
         }
       } catch (error) {
         setEvent(MOCK_EVENTS.find(e => e._id === id));
       }
    };
    fetchEvent();
  }, [id]);

  if (!event) {
    return <div className="text-white text-center py-20"><Navbar/>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-bms-dark text-bms-text">
      <Navbar />
      <div className="max-w-6xl mx-auto px-5 py-10">
        <div className="rounded-2xl overflow-hidden border border-bms-border mb-8 shadow-xl">
           <img src={event.imageUrl} alt={event.title} className="w-full h-[400px] object-cover" />
        </div>
        
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <span className="text-bms-accent font-bold uppercase tracking-wider text-sm mb-2 block">{event.category}</span>
            <h1 className="text-4xl font-bold mb-6">{event.title}</h1>
            <p className="text-lg text-bms-muted max-w-3xl leading-relaxed">
              {event.description}
            </p>
          </div>
          
          <div className="bg-[#272732] border border-bms-border rounded-xl p-6 shadow-lg h-fit">
            <h3 className="text-xl font-bold mb-6">Booking Details</h3>
            <div className="flex flex-col gap-4 mb-8">
              <div className="flex items-start gap-3">
                 <Calendar className="text-bms-muted mt-1" size={20} />
                 <div>
                    <p className="font-semibold">{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    <p className="text-sm text-bms-muted">07:00 PM onwards</p>
                 </div>
              </div>
              <div className="flex items-start gap-3">
                 <MapPin className="text-bms-muted mt-1" size={20} />
                 <div>
                    <p className="font-semibold">{event.location}</p>
                 </div>
              </div>
            </div>
            
            <div className="pt-6 border-t border-bms-border">
               <p className="text-sm text-bms-muted mb-2">Tickets starting from</p>
               <p className="text-3xl font-bold mb-6">₹{event.price}</p>
               <button className="w-full bg-bms-accent hover:bg-bms-accent-hover text-white py-4 rounded-xl font-bold text-lg transition-all shadow-[0_4px_15px_rgba(248,68,100,0.3)]">
                  Book Now
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
