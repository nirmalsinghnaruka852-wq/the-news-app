
import { Link } from "react-router-dom"; // ✅ Use Link for navigation


const Footer =()=>{
    return (
      <footer className="  w-full p-2 bg-white border-t border-gray-200 shadow-sm md:flex md:items-center md:justify-between md:p-6 dark:bg-gray-800 dark:border-gray-600">
        <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400 ">
          © 2023{" "}
          <a
            href="https://flowbite.com/"
            style={{ textDecoration: "none" }}
            className="hover:underline"
          >
            QuickNews⚡
          </a>
          . All Rights Reserved.
        </span>
        <div className="w-full mt-2">
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-row lg:justify-end space-y-2 items-center text-sm font-medium text-gray-500 dark:text-gray-400 " style={{ textDecoration: "none" }}>
          <li>
            <Link style={{ textDecoration: "none" }} 
              to="/business"
              className="hover:underline me-4 md:me-6"
            >
              Business
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} 
              to="/entertainment"
              className="hover:underline me-4 md:me-6"
            >
              Entertainment
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} 
              to="/sports"
              className="hover:underline me-4 md:me-6"
            >
              Sports
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} 
              to="/health"
              className="hover:underline me-4 md:me-6"
            >
              Health
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} 
              to="/science"
              className="hover:underline me-4 md:me-6"
            >
              Science
            </Link>
          </li>
          <li>
            <Link style={{ textDecoration: "none" }} 
              to="/technology"
              className="hover:underline"
            >
              Technology
            </Link>
          </li>
        </ul>
        </div>
      </footer>
    );
  }


export default Footer;
