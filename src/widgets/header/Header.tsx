import { NavLink } from "react-router-dom";

interface HeaderProps {
  title: string;
  count: number;
  onSale: boolean;
  onEdit: (id: number, title: string) => void;
}

function Header({ title, count, onSale, onEdit }: HeaderProps) {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-bold transition-all duration-300 ${
      isActive 
        ? "text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" 
        : "text-gray-400 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
    }`;

  return (
    <header className="bg-gray-950/80 backdrop-blur-xl border-b border-gray-800 sticky top-0 z-50 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        
        <div className="flex flex-col">
          <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 tracking-tighter drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
            {title}
          </h1>
          <div className="flex items-center gap-3 mt-1 text-[10px] font-mono tracking-widest uppercase">
            <span className="text-gray-500">Count: <span className="text-white">{count}</span></span>
            <span className={`px-2 py-0.5 rounded border ${onSale ? "border-emerald-500 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.4)]" : "border-rose-500 text-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.4)]"}`}>
              {onSale ? "● Active" : "● Offline"}
            </span>
          </div>
        </div>

        <nav>
          <ul className="flex items-center gap-8">
            <li><NavLink to='/' className={navLinkClass}>HOME</NavLink></li>
            <li><NavLink to='/about' className={navLinkClass}>ABOUT</NavLink></li>
            <li><NavLink to='/task' className={navLinkClass}>Task</NavLink></li>
            <li><NavLink to='/product' className={navLinkClass}>PRODUCT</NavLink></li>
            <li><NavLink to='/tanStack' className={navLinkClass}>TanStack</NavLink></li>
            {/* <li><NavLink to="/login" className={navLinkClass}>LOGIN</NavLink></li> */}
          </ul>
        </nav>

        {/* Action Button - Neon Glow */}
        <button
          onClick={() => onEdit(1, "Olma")}
          className="relative px-6 py-2 rounded-lg bg-gray-900 border border-cyan-500 text-cyan-400 font-bold uppercase tracking-wider transition-all duration-300 hover:bg-cyan-500 hover:text-white hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] active:scale-95"
        >
          Edit Product
        </button>
      </div>
    </header>
  );
}

export default Header;