import { useParams, useNavigate } from "react-router-dom";
import movies from "../data";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === parseInt(id));

  return (
    <div style={{ padding: "20px" }}>
      <h1>{movie.title}</h1>
      <img src={movie.image} alt={movie.title} width="300" />
      <br /><br />
      <button onClick={() => navigate(`/book/${movie.id}`)}>
        Book Seat
      </button>
    </div>
  );
}

export default MovieDetails;