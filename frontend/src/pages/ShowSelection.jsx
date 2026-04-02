import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { MOCK_MOVIES, MOCK_SHOWS, MOCK_THEATERS } from '../data/mockData';
import { Search } from 'lucide-react';

const ShowSelection = () => {
  const { movieId } = useParams();
  const movie = MOCK_MOVIES.find((m) => m._id === movieId);
  
  const availableShows = MOCK_SHOWS.filter((s) => s.movie === movieId);
  
  const showsByTheater = {};
  availableShows.forEach(show => {
    if (!showsByTheater[show.theater]) {
        showsByTheater[show.theater] = [];
    }
    showsByTheater[show.theater].push(show);
  });

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto px-5 py-10">
        <h1 className="text-3xl font-bold mb-2">{movie?.title} - Select Show</h1>
        <p className="text-bms-muted mb-8">
          {movie?.genre} &bull; {movie?.language} &bull; {movie?.duration} min
        </p>

        <div className="p-4 bg-bms-card rounded-xl flex gap-4 mb-10 items-center border border-bms-border">
            <Search className="text-bms-muted" />
            <input 
                type="text" 
                placeholder="Search by Cinema..." 
                className="bg-transparent border-none text-white outline-none w-full text-base placeholder:text-bms-muted" 
            />
        </div>

        <div>
          {Object.keys(showsByTheater).length > 0 ? (
              Object.keys(showsByTheater).map(theaterId => {
                const theater = MOCK_THEATERS.find(t => t._id === theaterId);
                const shows = showsByTheater[theaterId].sort((a,b) => a.startTime.localeCompare(b.startTime));
                return (
                    <div key={theaterId} className="bg-bms-card p-6 rounded-2xl mb-6 border border-bms-border">
                        <h3 className="text-xl font-semibold mb-1">{theater?.name}</h3>
                        <p className="text-sm text-bms-muted mb-6">{theater?.address}, {theater?.city}</p>
                        
                        <div className="flex flex-wrap gap-4">
                            {shows.map(show => (
                                <Link 
                                    key={show._id} 
                                    to={`/book-seats/${show._id}`}
                                    className={`px-6 py-3 border rounded-lg font-medium transition-all duration-200 text-center hover:bg-bms-accent/10 ${show.availableSeats > 10 ? 'text-green-500 border-bms-border hover:border-green-500' : 'text-bms-accent border-bms-border hover:border-bms-accent'}`}
                                >
                                    {show.startTime}
                                    <div className="text-xs text-bms-muted mt-1 font-normal">
                                        ₹{show.ticketPrice}
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )
              })
          ) : (
              <p className="text-bms-muted text-center mt-16 text-lg">
                  No shows available for this movie yet.
              </p>
          )}
        </div>
      </div>
    </>
  );
};

export default ShowSelection;
