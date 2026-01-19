import { Link } from "react-router";
import logo from "../../assets/logo.jpg";
import Search from "../Search/Search";
import { FaRegHeart } from "react-icons/fa";
import { BsCart2 } from "react-icons/bs";
import { IoMenu, IoRocketOutline } from "react-icons/io5";
import { IoMdArrowDown } from "react-icons/io";

import { RiAddBoxFill, RiMenu2Line } from "react-icons/ri";
import { GiCrossedSabres } from "react-icons/gi";
import { MdAddToPhotos } from "react-icons/md";

const Header = () => {
  return (
    <div className="container py-2">
      {/* 1st section / Top strip */}
      <div className="hidden md:flex justify-between py-2">
        <div className="w-1/2">
          <p className="text-sm">
            Get up to 50% off new season styles, limited time only
          </p>
        </div>

        <div className="w-1/2 flex justify-end gap-3">
          <Link className="links text-sm" to="/help-center">
            Help Center
          </Link>
          <Link className="links text-sm" to="/order-tracking">
            Order Tracking
          </Link>
        </div>
      </div>

      {/* 2nd section */}
      <div className="py-4 flex justify-between items-center top-strip">
        <div className="col1 w-[25%] flex items-center">
          <Link to="/">
            {" "}
            <img className="w-50" src={logo} alt="" />
          </Link>
        </div>

        {/* search */}
        <div className="col2 w-[45%] bg-[#E5E5E5] px-4 py-1 rounded-lg">
          <Search />
        </div>

        {/* tooltip */}
        <div className="col3 w-[30%] flex justify-end items-center gap-3">
          <Link className="links" to="/login">
            Login
          </Link>
          |
          <Link className="links" to="/register">
            Register
          </Link>
          {/* wishlist */}
          <div
            className="tooltip tooltip-bottom px-2 links"
            data-tip="wishlist"
          >
            <Link to="/wishlist">
              <FaRegHeart size={18} />
            </Link>
          </div>
          {/* Cart */}
          <div className="tooltip tooltip-bottom links" data-tip="Cart">
            <Link to="/cart">
              <BsCart2 size={20} />
            </Link>
          </div>
        </div>
      </div>

      {/* 3rd section */}
      <div className="flex items-center justify-between">
        {/* col1 */}

        <div className="col1 ">
          <div className="drawer">
            <input id="my-drawer-1" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content">
              {/* Page content here */}
              <label
                htmlFor="my-drawer-1"
                className="btn bg-[#F3F0EC] uppercase border-none hover:bg-[#e0dfdf] mt-2 "
              >
                <RiMenu2Line className="text-xl" />
                Shop By Categories
                <IoMdArrowDown
                  className={`transition-transform duration-300 text-lg`}
                />
              </label>
            </div>

            {/* drawer */}
            <div className="drawer-side">
              <label
                htmlFor="my-drawer-1"
                aria-label="close sidebar"
                className="drawer-overlay"
              ></label>
              <ul className="menu bg-base-200 min-h-full w-60 md:w-80 p-4">
                {/* Sidebar content here */}

                <div className="flex flex-col items-center">
                  <Link to="/">
                    {" "}
                    <img className="w-40" src={logo} alt="" />
                  </Link>
                  <div className="w-full border-b-2 border-gray-800">
                    <p className="text-center py-3 ">Shop By Categories</p>
                  </div>
                </div>

                <li>
                  <Link
                    to="/category/fashion"
                    className="flex justify-between items-center"
                  >
                    <span>Fashion</span>
                    <RiAddBoxFill className="text-xl" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/category/electronics"
                    className="flex justify-between items-center"
                  >
                    <span>Electronics</span>
                    <RiAddBoxFill className="text-xl" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/category/bags"
                    className="flex justify-between items-center"
                  >
                    <span>Bags</span>
                    <RiAddBoxFill className="text-xl" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/category/footwear"
                    className="flex justify-between items-center"
                  >
                    <span>Footwear</span>
                    <RiAddBoxFill className="text-xl" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* col2 */}
        <div className="col2 flex-1 flex justify-center items-center gap-5">
          <Link className="p-2 hover:text-[#FF5252] rounded-lg" to="/">
            Home
          </Link>
          <Link className="p-2 hover:text-[#FF5252] rounded-lg" to="/fashion">
            Fashion
          </Link>
          <Link
            className="p-2 hover:text-[#FF5252] rounded-lg"
            to="/electronics"
          >
            Electronics
          </Link>
          <Link className="p-2 hover:text-[#FF5252] rounded-lg" to="/bags">
            Bags
          </Link>
          <Link className="p-2 hover:text-[#FF5252] rounded-lg" to="/footwear">
            Footwear
          </Link>
          <Link className="p-2 hover:text-[#FF5252] rounded-lg" to="/groceries">
            Groceries
          </Link>
          <Link className="p-2 hover:text-[#FF5252] rounded-lg" to="/beauty">
            Beauty
          </Link>
          <Link className="p-2 hover:text-[#FF5252] rounded-lg" to="/jewellery">
            Jewellery
          </Link>
        </div>

        {/* col3 */}
        <div className="col3">
          <h1 className="flex items-center text-sm gap-2">
            <IoRocketOutline size={15} />
            Free International Delivery
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Header;
