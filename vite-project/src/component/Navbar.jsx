
import {  Link } from "react-router-dom";
import logo from "../assets/h2.png";
const Navbar = () => {
  return (
    <>
     <header className="w-full sticky top-0 shadow z-50 bg-white">
  <nav className="px-4 lg:px-6 py-2.5">
    <div className="flex flex-row justify-between items-center max-w-screen-xl mx-auto">
      
      {/* Left Div: Logo */}
      <div>
        <Link to="/">
          <img src={logo} className="h-16 lg:h-24" alt="Logo" />
        </Link>
      </div>
      
      {/* Right Div: Buttons */}
    <div className="flex flex-col space-y-2 sm:flex-row sm:justify-between lg:space-y-0">

        <Link
          to="#"
          className="text-gray-800 hover:bg-gray-50 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 focus:outline-none"
        >
          Log in
        </Link>
        <Link
          to="#"
          className="text-white bg-orange-700 hover:bg-orange-800 focus:ring-4 focus:ring-orange-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 focus:outline-none"
        >
          Get started
        </Link>
      </div>

    </div>
  </nav>
</header>

    </>
  );
};

export default Navbar;
