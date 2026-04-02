import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Ticket, User, Search, X } from 'lucide-react';

const Navbar = () => {
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const handleSignIn = (e) => {
    e.preventDefault();
    // Mock login simulating MVC User flow
    setCurrentUser({ name: 'Guest User', email: 'guest@example.com' });
    setIsSignInOpen(false);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-bms-navbar glass-nav border-b border-bms-border py-4">
        <div className="max-w-6xl mx-auto px-5 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold flex items-center gap-2 text-bms-text">
            <Ticket size={28} className="text-bms-accent" />
            BookMy<span className="text-bms-accent">Show</span>
          </Link>
          <div className="hidden md:flex gap-6">
            <Link to="/" className="font-medium text-bms-muted hover:text-bms-text transition-colors">Movies</Link>
            <Link to="/stream" className="font-medium text-bms-muted hover:text-bms-text transition-colors">Stream</Link>
            <Link to="/events" className="font-medium text-bms-muted hover:text-bms-text transition-colors">Events</Link>
          </div>
          <div className="flex items-center gap-4">
            <Search size={20} className="text-bms-muted hover:text-bms-text cursor-pointer transition-colors" />
            
            {currentUser ? (
               <div className="flex items-center gap-2 font-medium text-bms-text bg-[#272732] px-4 py-2 rounded-lg cursor-pointer border border-bms-border hover:border-bms-muted transition-all">
                  <User size={16} /> 
                  Hi, {currentUser.name.split(' ')[0]}
                  <span 
                     className="ml-2 text-xs text-bms-accent cursor-pointer hover:underline" 
                     onClick={() => setCurrentUser(null)}
                  >
                     Logout
                  </span>
               </div>
            ) : (
               <button 
                onClick={() => setIsSignInOpen(true)}
                className="bg-bms-accent hover:bg-bms-accent-hover text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(248,68,100,0.3)] flex items-center gap-2 text-sm"
               >
                 <User size={16} /> Sign In
               </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mock Sign In Modal */}
      {isSignInOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-bms-card w-full max-w-md rounded-2xl border border-bms-border overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-bms-border">
              <h2 className="text-xl font-bold">Welcome Back</h2>
              <button 
                onClick={() => setIsSignInOpen(false)}
                className="text-bms-muted hover:text-bms-text transition-colors"
               >
                 <X size={24} />
               </button>
            </div>
            
            <form onSubmit={handleSignIn} className="p-6 flex flex-col gap-5">
               <div>
                  <label className="block text-sm font-medium text-bms-muted mb-2">Email Address</label>
                  <input 
                     type="email" 
                     required
                     defaultValue="demo@bookmyshow.com"
                     className="w-full bg-[#272732] border border-bms-border rounded-lg px-4 py-3 text-bms-text outline-none focus:border-bms-accent transition-colors"
                  />
               </div>
               <div>
                  <label className="block text-sm font-medium text-bms-muted mb-2">Password</label>
                  <input 
                     type="password" 
                     required
                     defaultValue="password123"
                     className="w-full bg-[#272732] border border-bms-border rounded-lg px-4 py-3 text-bms-text outline-none focus:border-bms-accent transition-colors"
                  />
               </div>
               <button type="submit" className="w-full bg-bms-accent hover:bg-bms-accent-hover text-white py-3 rounded-xl font-bold mt-2 transition-all">
                  Sign In
               </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
