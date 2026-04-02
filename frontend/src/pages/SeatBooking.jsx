import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { MOCK_SHOWS, MOCK_MOVIES, MOCK_THEATERS } from '../data/mockData';

const SeatBooking = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  const show = MOCK_SHOWS.find(s => s._id === showId);
  const movie = MOCK_MOVIES.find(m => m._id === show?.movie);
  const theater = MOCK_THEATERS.find(t => t._id === show?.theater);

  if (!show || !movie || !theater) return <div className="p-10 text-center">Loading...</div>;

  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const columns = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  
  const bookedSeats = ['D4', 'D5', 'F6', 'F7', 'G9', 'G10']; 

  const handleSeatClick = (seatId) => {
      if (bookedSeats.includes(seatId)) return;
      
      if (selectedSeats.includes(seatId)) {
          setSelectedSeats(selectedSeats.filter(id => id !== seatId));
      } else {
          setSelectedSeats([...selectedSeats, seatId]);
      }
  };

  const totalAmount = selectedSeats.length * show.ticketPrice;

  return (
    <div className="min-h-screen flex flex-col bg-bms-dark text-bms-text">
      <Navbar />
      
      <div className="bg-bms-card border-b border-bms-border py-5">
          <div className="max-w-6xl mx-auto px-5">
              <h2 className="text-2xl font-bold mb-1">{movie.title}</h2>
              <p className="text-bms-muted">
                  {theater.name} | {new Date(show.date).toLocaleDateString()} | {show.startTime}
              </p>
          </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 py-10 flex-1 flex flex-col items-center w-full">
          
          <div className="w-4/5 max-w-[600px] h-1 bg-bms-muted shadow-[0_10px_20px_rgba(255,255,255,0.2)] rounded-sm mb-16 relative">
              <span className="absolute top-5 left-1/2 -translate-x-1/2 text-bms-muted text-xs tracking-[4px] whitespace-nowrap">
                  SCREEN THIS WAY
              </span>
          </div>

          <div className="flex flex-col gap-4">
              {rows.map(row => (
                  <div key={row} className="flex items-center gap-3">
                      <span className="w-5 text-bms-muted font-medium block">{row}</span>
                      <div className="flex gap-2.5">
                          {columns.map(col => {
                              const seatId = `${row}${col}`;
                              const isBooked = bookedSeats.includes(seatId);
                              const isSelected = selectedSeats.includes(seatId);
                              
                              let seatClasses = "w-8 h-8 rounded-md flex items-center justify-center text-xs transition-all duration-200 border cursor-pointer ";
                              
                              if (isBooked) {
                                  seatClasses += "bg-[#3f3f4e] border-transparent text-transparent cursor-not-allowed";
                              } else if (isSelected) {
                                  seatClasses += "bg-bms-accent border-bms-accent text-white";
                              } else {
                                  seatClasses += "bg-[#272732] border-bms-border text-transparent hover:border-bms-accent hover:text-bms-muted hover:bg-transparent";
                              }

                              return (
                                  <div 
                                      key={seatId} 
                                      className={seatClasses}
                                      onClick={() => handleSeatClick(seatId)}
                                  >
                                      {col}
                                  </div>
                              )
                          })}
                      </div>
                  </div>
              ))}
          </div>

          <div className="flex gap-6 mt-10 px-8 py-4 bg-bms-card rounded-xl">
              <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-[#272732] border border-bms-border"></div>
                  <span className="text-sm text-bms-muted">Available</span>
              </div>
              <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-bms-accent"></div>
                  <span className="text-sm text-bms-muted">Selected</span>
              </div>
              <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-[#3f3f4e]"></div>
                  <span className="text-sm text-bms-muted">Reserved</span>
              </div>
          </div>
      </div>

      {selectedSeats.length > 0 && (
          <div className="sticky bottom-0 p-6 bg-bms-navbar border-t border-bms-border backdrop-blur-md z-40">
              <div className="max-w-6xl mx-auto px-5 flex justify-between items-center">
                  <div>
                      <p className="text-sm text-bms-muted mb-1">
                          {selectedSeats.length} Ticket{selectedSeats.length > 1 ? 's' : ''} &bull; {selectedSeats.join(', ')}
                      </p>
                      <h3 className="text-2xl font-semibold">₹{totalAmount}</h3>
                  </div>
                  <button 
                      className="bg-bms-accent hover:bg-bms-accent-hover text-white text-lg px-12 py-4 rounded-xl font-medium transition-all duration-200 hover:-translate-y-0.5"
                      onClick={() => {
                          alert(`Booking Confirmed for seats: ${selectedSeats.join(', ')}. Total: ₹${totalAmount}\n\nSince this is an MVP using mock data, this simulated the checkout process!`);
                          navigate('/');
                      }}
                  >
                      Pay Now
                  </button>
              </div>
          </div>
      )}
    </div>
  );
};

export default SeatBooking;
