import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import ShowSelection from './pages/ShowSelection';
import SeatBooking from './pages/SeatBooking';
import Stream from './pages/Stream';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import StreamDetails from './pages/StreamDetails';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/buytickets/:movieId" element={<ShowSelection />} />
        <Route path="/book-seats/:showId" element={<SeatBooking />} />

        <Route path="/stream" element={<Stream />} />
        <Route path="/stream/:id" element={<StreamDetails />} />
        <Route path="/events" element={<Events />} />
        <Route path="/event/:id" element={<EventDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
