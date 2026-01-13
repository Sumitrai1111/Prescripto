import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets.js";
import { AdminContext } from "../context/AdminContext.jsx";
import { DoctorContext } from "../context/DoctorContext.jsx";
import { toast } from "react-toastify";

const Navbar = () => {
  const { adminToken, setAdminToken } = useContext(AdminContext);
  const { doctorToken, setDoctorToken } = useContext(DoctorContext);
  const navigate = useNavigate();

  const logout = () => {
    if (adminToken) {
      setAdminToken("");
      localStorage.removeItem("adminToken");
    }

    if (doctorToken) {
      setDoctorToken("");
      localStorage.removeItem("doctorToken");
    }

    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="sticky top-0 z-50 flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white">
      <div className="flex items-center gap-2 text-xs">
        <img
          src={assets.admin_logo}
          className="w-36 sm:w-40 cursor-pointer"
          alt="admin-logo"
        />
        <p className="border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600">
          {adminToken ? "Admin" : "Doctor"}
        </p>
      </div>
      <button
        onClick={logout}
        className="bg-[#5F6FFF] text-white text-sm cursor-pointer px-10 py-2 rounded-full active:opacity-[0.9]"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
