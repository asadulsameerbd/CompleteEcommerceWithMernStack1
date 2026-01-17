import { Link } from "react-router";
import logo from "../../assets/logo.jpg";
import Search from "../Search/Search";
import { FaRegHeart } from "react-icons/fa";
import { BsCart2 } from "react-icons/bs";

const Header = () => {
  return (
    <div className="container py-2">
      {/* Top strip */}
      <div className="flex justify-between py-2">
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

      {/* main container header */}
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
    </div>
  );
};

export default Header;
