import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Ticket, User, Search, X } from 'lucide-react';

const Navbar = () => {
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setCurrentUser(JSON.parse(userInfo));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    setCurrentUser(null);
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isSignUp ? '/api/users/register' : '/api/users/login';
    const payload = isSignUp ? { name, email, password } : { email, password };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      
      if (res.ok) {
        localStorage.setItem('userInfo', JSON.stringify(data));
        setCurrentUser(data);
        setIsSignInOpen(false);
        // reset forms
        setName('');
        setEmail('');
        setPassword('');
      } else {
        setError(data.message || 'Something went wrong');
      }
    } catch (err) {
      // Fallback for when backend is not running yet
      if (!isSignUp && email === 'demo@bookmyshow.com') {
         const dummyUser = { name: 'Demo User', email: 'demo@bookmyshow.com', token: 'dummy' };
         localStorage.setItem('userInfo', JSON.stringify(dummyUser));
         setCurrentUser(dummyUser);
         setIsSignInOpen(false);
      } else {
         setError('Network error. Please make sure backend is running or use demo account.');
      }
    } finally {
      setLoading(false);
    }
  };

  const openSignIn = () => {
     setIsSignUp(false);
     setIsSignInOpen(true);
  }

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
                     onClick={handleLogout}
                  >
                     Logout
                  </span>
               </div>
            ) : (
               <button 
                onClick={openSignIn}
                className="bg-bms-accent hover:bg-bms-accent-hover text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(248,68,100,0.3)] flex items-center gap-2 text-sm"
               >
                 <User size={16} /> Sign In
               </button>
            )}
          </div>
        </div>
      </nav>

      {isSignInOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-bms-card w-full max-w-md rounded-2xl border border-bms-border overflow-hidden animate-in fade-in zoom-in-95 duration-200 shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b border-bms-border">
              <h2 className="text-xl font-bold">{isSignUp ? 'Create an Account' : 'Welcome Back'}</h2>
              <button 
                onClick={() => setIsSignInOpen(false)}
                className="text-bms-muted hover:text-bms-text transition-colors"
               >
                 <X size={24} />
               </button>
            </div>
            
            <form onSubmit={handleAuth} className="p-6 flex flex-col gap-4">
               {error && <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm px-4 py-2 rounded-md">{error}</div>}
               
               {isSignUp && (
                 <div>
                    <label className="block text-sm font-medium text-bms-muted mb-2">Full Name</label>
                    <input 
                       type="text" 
                       required
                       value={name}
                       onChange={e => setName(e.target.value)}
                       placeholder="John Doe"
                       className="w-full bg-[#272732] border border-bms-border rounded-lg px-4 py-3 text-bms-text outline-none focus:border-bms-accent transition-colors"
                    />
                 </div>
               )}
               
               <div>
                  <label className="block text-sm font-medium text-bms-muted mb-2">Email Address</label>
                  <input 
                     type="email" 
                     required
                     value={email}
                     onChange={e => setEmail(e.target.value)}
                     placeholder="you@example.com"
                     className="w-full bg-[#272732] border border-bms-border rounded-lg px-4 py-3 text-bms-text outline-none focus:border-bms-accent transition-colors"
                  />
               </div>
               <div>
                  <label className="block text-sm font-medium text-bms-muted mb-2">Password</label>
                  <input 
                     type="password" 
                     required
                     value={password}
                     onChange={e => setPassword(e.target.value)}
                     placeholder="••••••••"
                     className="w-full bg-[#272732] border border-bms-border rounded-lg px-4 py-3 text-bms-text outline-none focus:border-bms-accent transition-colors"
                  />
               </div>
               <button disabled={loading} type="submit" className="w-full bg-bms-accent hover:bg-bms-accent-hover text-white py-3 rounded-xl font-bold mt-2 transition-all disabled:opacity-50">
                  {loading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Sign In')}
               </button>
               
               <p className="text-center text-sm text-bms-muted mt-4">
                  {isSignUp ? 'Already have an account?' : 'New to BookMyShow?'}
                  <button type="button" onClick={() => setIsSignUp(!isSignUp)} className="text-bms-accent font-medium ml-2 hover:underline">
                     {isSignUp ? 'Sign In' : 'Sign Up'}
                  </button>
               </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
