import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { IoMenu } from "react-icons/io5";
import { MdCancel } from "react-icons/md";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); 
  const navigate = useNavigate();

  const goTo = (path) => {
    navigate(path);
    setIsOpen(false); 
  };

  return (
    <nav className="bg-gray-800 text-white px-4 py-3 shadow-md">
      <div className="flex justify-between items-center md:px-20 lg:px-40">
       
        <button onClick={() => goTo("/")} className="text-xl text-white font-bold">
          TechNova <span className="text-blue-600">Solutions</span>
        </button>

      
        <ul className="hidden sm:flex gap-6 font-semibold">
          <li
            onClick={() => goTo("/")}
            className={`cursor-pointer ${location.pathname === "/" ? "text-white font-bold" : "text-gray-500"}`}
          >
            Home
          </li>
          <li
            onClick={() => goTo("/about")}
            className={`cursor-pointer ${location.pathname === "/about" ? "text-white font-bold" : "text-gray-500"}`}
          >
            About
          </li>
        </ul>

       
        <button className="sm:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <MdCancel size={30}/> : <IoMenu size={30} />}
        </button>
      </div>

      {isOpen && (
        <ul className="md:hidden flex flex-col gap-4 mt-3 font-semibold text-center">
          <li
            onClick={() => goTo("/")}
            className={`cursor-pointer ${location.pathname === "/" ? "text-white font-bold" : "text-gray-500"}`}
          >
            Home
          </li>
          <li
            onClick={() => goTo("/about")}
            className={`cursor-pointer ${location.pathname === "/about" ? "text-white font-bold" : "text-gray-500"}`}
          >
            About
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
