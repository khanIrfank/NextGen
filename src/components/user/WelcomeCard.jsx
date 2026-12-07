// WelcomeCard.jsx - Welcome card component
import { Link } from "react-router-dom";
import { User, Mail, ArrowRight, Sparkles } from "lucide-react";

const WelcomeCard = ({ user }) => (
  <div className="relative overflow-hidden bg-navy border border-border-subtle rounded-2xl shadow-md backdrop-blur-md group">
    {/* Ambient Glow */}
    <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-all duration-500" />
    
    <div className="relative p-6">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 flex justify-center items-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-inner">
          <User className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-ink tracking-tight">
              Welcome, <span className="text-gradient font-black">{user?.fullname || "User"}</span>!
            </h2>
            <Sparkles className="w-4 h-4 text-accent animate-pulse" />
          </div>
          <div className="flex items-center gap-2 text-muted mt-1">
            <Mail className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium font-mono">{user?.email || "N/A"}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link 
          to="/profile" 
          className="group/btn relative overflow-hidden px-5 py-2.5 bg-primary hover:bg-primary-light text-white rounded-xl transition-all duration-300 text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md hover:shadow-primary/30"
        >
          <span>View Profile</span>
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  </div>
);

export default WelcomeCard;
