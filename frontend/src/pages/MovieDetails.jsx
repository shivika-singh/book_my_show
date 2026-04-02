import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { MOCK_MOVIES } from '../data/mockData';
import { Clock, Calendar, Star } from 'lucide-react';

const MovieDetails = () => {
  const { id } = useParams();
  const movie = MOCK_MOVIES.find((m) => m._id === id);

  if (!movie) {
    return <div className="max-w-6xl mx-auto p-10">Movie not found</div>;
  }

  return (
    <>
      <Navbar />
      <div className="w-full relative py-12">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <img 
              src={movie.posterUrl} 
              alt={movie.title} 
              referrerPolicy="no-referrer"
              className="w-[280px] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
            />
            <div className="pt-5">
              <h1 className="text-[42px] font-bold mb-4">{movie.title}</h1>
              
              <div className="flex flex-wrap gap-6 text-bms-muted mb-6 text-base">
                <span className="flex items-center gap-2 text-white">
                  <Star size={18} className="text-yellow-400" fill="currentColor" /> 8.5/10
                </span>
                <span className="flex items-center gap-2"><Clock size={18} /> {movie.duration} min</span>
                <span className="flex items-center gap-2"><Calendar size={18} /> {new Date(movie.releaseDate).toLocaleDateString()}</span>
              </div>

              <div className="px-4 py-2 bg-bms-card inline-block rounded-lg mb-6 font-medium border border-bms-border">
                {movie.language} &bull; {movie.genre}
              </div>

              <p className="text-lg leading-relaxed max-w-[700px] mb-10 text-gray-300">
                {movie.description}
              </p>

              <Link 
                to={`/buytickets/${movie._id}`} 
                className="bg-bms-accent hover:bg-bms-accent-hover text-white text-lg px-10 py-4 rounded-xl font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(248,68,100,0.3)] inline-flex items-center gap-2"
              >
                Book Tickets
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MovieDetails;
