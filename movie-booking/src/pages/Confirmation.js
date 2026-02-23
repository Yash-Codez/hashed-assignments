import { useLocation, useNavigate } from "react-router-dom";

function Confirmation() {
  const location = useLocation();
  const navigate = useNavigate();

  if (!location.state) {
    return <h2>No booking data found.</h2>;
  }

  const { name, email, mobile, bookingId } = location.state;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Seat Booked Successfully 🎉</h1>

      <h3>Booking ID: {bookingId}</h3>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Mobile: {mobile}</p>

      <button onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  );
}

export default Confirmation;