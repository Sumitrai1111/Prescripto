import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext.jsx";
import { useNavigate } from "react-router-dom";

const RelatedDoctors = ({ docId, speciality }) => {
  const { doctors } = useContext(AppContext);
  const [relDocs, setRelDocs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (doctors.length > 0 && speciality) {
      const doctorsData = doctors.filter(
        (doctor) => doctor.speciality === speciality && doctor._id !== docId
      );
      setRelDocs(doctorsData);
    }
  }, [doctors, docId, speciality]);
  return (
    <div className="flex flex-col items-center gap-3 my-10 text-gray-900 md:mx-10">
      <h1 className="text-3xl font-medium">Top Related Doctors</h1>
      <p className="sm:w-1/3 text-center text-sm">
        Browse doctors with similar specialization.
      </p>

      <div className="w-full grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-2 gap-y-2 pt-5 px-3 sm:px-0">
        {relDocs.slice(0, 5).map((doctor, index) => (
          <div
            onClick={() => {
              navigate(`/appointment/${doctor._id}`);
              scrollTo(0, 0);
            }}
            className="max-w-[260px] mx-auto border border-blue-200 rounded-xl 
             overflow-hidden cursor-pointer hover:translate-y-[-10px] 
             transition-all duration-300"
          >
            <img
              src={doctor.image}
              alt="doctor"
              className="w-full h-52 object-cover bg-blue-50"
            />

            <div className="p-4">
              <div
                className={`flex items-center gap-2 text-sm text-center ${
                  doctor.available ? "text-green-500" : "text-gray-500"
                }`}
              >
                <p
                  className={`w-2 h-2 ${
                    doctor.available ? "bg-green-500" : "bg-gray-500"
                  } rounded-full`}
                ></p>
                <p>{doctor.available ? "Available" : "Not Available"}</p>
              </div>

              <p className="text-gray-900 text-lg font-medium mt-1">
                {doctor.name}
              </p>
              <p className="text-gray-600 text-sm">{doctor.speciality}</p>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => {
          navigate("/doctors");
          scrollTo(0, 0);
        }}
        className="bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10  cursor-pointer active:bg-blue-100"
      >
        more
      </button>
    </div>
  );
};

export default RelatedDoctors;
