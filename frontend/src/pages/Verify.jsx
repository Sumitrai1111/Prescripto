import { useContext, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext.jsx";

const Verify = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const { token, backendUrl } = useContext(AppContext);

  const success = params.get("success");
  const appointmentId = params.get("appointmentId");

  const verifyPayment = async () => {
    try {
      await axios.post(
        backendUrl + "/api/user/verify-appointment-stripe",
        { success, appointmentId },
        { headers: { token } }
      );

      toast.success("Payment Successful");
    } catch (error) {
      toast.error("Payment verification failed");
    } finally {
      navigate("/my-appointments");
    }
  };

  useEffect(() => {
    verifyPayment();
  }, []);

  return (
    <div style={{ minHeight: "60vh", display: "grid" }}>
      <div
        style={{
          width: "100px",
          height: "100px",
          placeSelf: "center",
          border: "5px solid #bdbdbd",
          borderTopColor: "#5f6FFF",
          borderRadius: "50%",
          animation: "rotate 1s linear infinite",
        }}
      ></div>

      <style>
        {`
          @keyframes rotate {
            100% {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  );
};

export default Verify;
