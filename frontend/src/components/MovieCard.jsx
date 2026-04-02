import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  return (
    <Link 
        to={`/movie/${movie._id}`} 
        className="block bg-bms-card rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_24px_rgba(0,0,0,0.4)] border border-transparent hover:border-bms-border group cursor-pointer"
    >
      <div className="w-full aspect-[2/3] overflow-hidden">
        <img 
            src={movie.posterUrl} 
            alt={movie.title} 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
        />
      </div>
      <div className="p-4">
        <h3 className="text-base font-semibold mb-1 whitespace-nowrap overflow-hidden text-ellipsis">{movie.title}</h3>
        <p className="text-sm text-bms-muted">{movie.genre}</p>
      </div>
    </Link>
  );
};

export default MovieCard;
