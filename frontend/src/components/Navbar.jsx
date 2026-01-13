import { NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets.js";
import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext.jsx";

const Navbar = () => {
  const navigate = useNavigate();

  const { token, setToken, userData } = useContext(AppContext);

  const [showMenu, setShowMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  // const [token, setToken] = useState(true);

  const logout = () => {
    setToken(false);
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="sticky top-0 z-50 bg-white flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400">
      {/* Logo */}
      <img
        src={assets.logo}
        className="w-44 cursor-pointer"
        alt="logo"
        onClick={() => navigate("/")}
      />

      {/* Desktop Nav Links */}
      <ul className="hidden md:flex items-start gap-5 font-medium">
        <NavLink to="/">
          <li className="py-1">HOME</li>
        </NavLink>
        <NavLink to="/doctors">
          <li className="py-1">ALL DOCTORS</li>
        </NavLink>
        <NavLink to="/about">
          <li className="py-1">ABOUT</li>
        </NavLink>
        <NavLink to="/contact">
          <li className="py-1">CONTACT</li>
        </NavLink>
      </ul>

      <div className="flex items-center gap-4">
        {token && userData ? (
          <>
            {/* ================= DESKTOP PROFILE (HOVER ONLY) ================= */}
            <div className="hidden md:flex items-center gap-2 cursor-pointer group relative">
              <img
                src={userData.image}
                className="w-8 rounded-full"
                alt="profile"
              />
              <img
                src={assets.dropdown_icon}
                className="w-2.5"
                alt="dropdown"
              />

              {/* Hover Dropdown */}
              <div className="absolute top-0 right-0 pt-14 z-20 hidden group-hover:block">
                <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4 text-base font-medium text-gray-600">
                  <p
                    onClick={() => navigate("/my-profile")}
                    className="hover:text-black cursor-pointer"
                  >
                    My Profile
                  </p>
                  <p
                    onClick={() => navigate("/my-appointments")}
                    className="hover:text-black cursor-pointer"
                  >
                    My Appointments
                  </p>
                  <p
                    onClick={logout}
                    className="hover:text-black cursor-pointer"
                  >
                    Logout
                  </p>
                </div>
              </div>
            </div>

            {/* ================= MOBILE PROFILE (CLICK ONLY) ================= */}
            <div className="md:hidden relative">
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setShowProfileMenu((prev) => !prev)}
              >
                <img
                  src={assets.profile_pic}
                  className="w-8 rounded-full"
                  alt="profile"
                />
                <img
                  src={assets.dropdown_icon}
                  className="w-2.5"
                  alt="dropdown"
                />
              </div>

              {showProfileMenu && (
                <div className="absolute right-0 top-12 z-20">
                  <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4 text-base font-medium text-gray-600">
                    <p
                      onClick={() => {
                        navigate("/my-profile");
                        setShowProfileMenu(false);
                      }}
                      className="cursor-pointer"
                    >
                      My Profile
                    </p>
                    <p
                      onClick={() => {
                        navigate("/my-appointments");
                        setShowProfileMenu(false);
                      }}
                      className="cursor-pointer"
                    >
                      My Appointments
                    </p>
                    <p
                      onClick={() => {
                        logout(), setShowProfileMenu(false);
                      }}
                      className="cursor-pointer"
                    >
                      Logout
                    </p>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-[#5f6FFF] text-white px-8 py-3 rounded-full font-light hidden md:block cursor-pointer"
          >
            Create account
          </button>
        )}

        {/* Mobile Menu Icon */}
        <img
          src={assets.menu_icon}
          className="w-6 md:hidden cursor-pointer"
          onClick={() => setShowMenu(true)}
          alt="menu"
        />

        {/* Mobile Drawer */}
        <div
          className={`${
            showMenu ? "fixed w-full" : "h-0 w-0"
          } md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}
        >
          <div className="flex items-center justify-between px-5 py-6">
            <img className="w-36" src={assets.logo} alt="logo" />
            <img
              className="w-7 cursor-pointer"
              onClick={() => setShowMenu(false)}
              src={assets.cross_icon}
              alt="close"
            />
          </div>

          <ul className="flex flex-col items-center gap-4 mt-5 px-5 text-lg font-medium">
            <NavLink to="/" onClick={() => setShowMenu(false)}>
              HOME
            </NavLink>
            <NavLink to="/doctors" onClick={() => setShowMenu(false)}>
              ALL DOCTORS
            </NavLink>
            <NavLink to="/about" onClick={() => setShowMenu(false)}>
              ABOUT
            </NavLink>
            <NavLink to="/contact" onClick={() => setShowMenu(false)}>
              CONTACT
            </NavLink>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
