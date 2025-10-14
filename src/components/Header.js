import { LOGO_URL } from "./utils/constants";
import { useState } from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "./utils/useOnlineStatus";
import { useContext } from "react";
import UserContext from "./utils/userContext";
import { useSelector } from "react-redux";

const Header = () => {
  const [btnName, setBtnName] = useState("Login");
  const onlineStatus = useOnlineStatus();
  const { loggedInUser } = useContext(UserContext);
  const cartItems = useSelector((store) => store.cart.items);

  return (
    <div className="flex justify-between bg-red-200 shadow-lg mb-6">
      <div className="w-20 mt-10 mx-5">
        <img className="logo" src={LOGO_URL} alt="logo"></img>
      </div>
      <div className="m-16">
        <ul className="flex">
          <li className="px-4">
            <h6>Online Status: {onlineStatus ? "✅" : "❌"}</h6>
          </li>
          <li className="px-4 text-blue-700">
            <Link to="/">Home</Link>
          </li>
          <li className="px-4 text-blue-700">
            <Link to="/about">About Us</Link>
          </li>
          <li className="px-4 text-blue-700">
            <Link to="/contact">Contact Us</Link>
          </li>
          <li className="px-4 text-blue-700">
            <Link to="/grocery">Grocery</Link>
          </li>
          <li className="px-4 text-blue-700"><Link to="/cart">Cart: {cartItems.length} items</Link></li>
          <li className="px-4">
            <h3>{loggedInUser}</h3>
          </li>
          <li>
            <button
              className="rounded-sm bg-gray-400 px-4"
              onClick={() => {
                setBtnName(btnName === "Login" ? "Logout" : "Login");
              }}
            >
              {btnName}
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
