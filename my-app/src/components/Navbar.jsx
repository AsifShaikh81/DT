import { Home, Wrench, Bell, User, MoreVertical, Binoculars } from "lucide-react";
import logo from '/logo.svg'
const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm px-6 py-3 flex items-center justify-between">
      
      {/* LEFT LOGO */}
      <div className="flex items-center gap-3 h-15">
        <img src={logo} alt="" srcset="" />
      </div>

      {/* RIGHT ICONS */}
      <div className="flex items-center gap-4 text-blue-600">
        <Home className="w-6 h-6 cursor-pointer" />
        <Wrench className="w-6 h-6 cursor-pointer" />
        <Bell className="w-6 h-6 cursor-pointer" />
        <Binoculars className="w-5 h-5 cursor-pointer"/>

        {/* <div className="w-8 h-8 bg-gray-300 rounded-full cursor-pointer" /> */}

        <MoreVertical className="w-5 h-5 cursor-pointer text-gray-600" />
      </div>
    </nav>
  );
};

export default Navbar;
