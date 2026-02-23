import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function BookingForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const bookingId = "BK" + Math.floor(Math.random() * 1000000);

    navigate("/confirmation", {
      state: { ...form, bookingId }
    });
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Book Your Seat</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          required
          onChange={handleChange}
        /><br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          onChange={handleChange}
        /><br /><br />

        <input
          type="tel"
          name="mobile"
          placeholder="Mobile"
          required
          onChange={handleChange}
        /><br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default BookingForm;