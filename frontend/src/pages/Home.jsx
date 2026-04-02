import Navbar from '../components/Navbar';
import { MOCK_MOVIES } from '../data/mockData';
import MovieCard from '../components/MovieCard';

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto px-5 pb-12">
        <div className="relative h-[400px] rounded-[20px] overflow-hidden my-8 flex items-end bg-bms-card bg-cover bg-center" style={{ backgroundImage: "linear-gradient(to top, rgba(15, 15, 19, 1), rgba(15, 15, 19, 0)), url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80')" }}>
          <div className="p-10 z-10 w-full">
            <h1 className="text-4xl font-bold mb-3">Exclusive Premieres</h1>
            <p className="text-lg text-bms-muted max-w-[600px]">
              Watch the latest movies in premium quality formats across all theaters.
            </p>
          </div>
        </div>
        
        <h2 className="text-2xl font-semibold mt-10 mb-5">Recommended Movies</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 mt-8">
          {MOCK_MOVIES.map((movie) => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
