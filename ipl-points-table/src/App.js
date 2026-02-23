import React, { useEffect, useState } from "react";

function App() {
  const [teams, setTeams] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response = await fetch(
        "https://my-json-server.typicode.com/FreSauce/json-ipl/data"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const data = await response.json();

      // Sort ascending by NRR
      data.sort((a, b) => a.nrr - b.nrr);

      setTeams(data);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>IPL 2022 Points Table</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!error && teams.length === 0 && <p>Loading...</p>}

      {teams.length > 0 && (
        <table border="1" cellPadding="8" cellSpacing="0">
          <thead>
            <tr>
              <th>Team</th>
              <th>Played</th>
              <th>Won</th>
              <th>Lost</th>
              <th>Tied</th>
              <th>Points</th>
              <th>NRR</th>
            </tr>
          </thead>
<tbody>
  {teams.map((team) => (
    <tr key={team.No}>
      <td>{team.No}</td>
      <td>{team.Team}</td>
      <td>{team.Matches}</td>
      <td>{team.Won}</td>
      <td>{team.Lost}</td>
      <td>{team.Tied}</td>
      <td>{team.Points}</td>
      <td>
        {typeof team.NRR === "number"
          ? team.NRR.toFixed(3)
          : "0.000"}
      </td>
    </tr>
  ))}
</tbody>
        </table>
      )}
    </div>
  );
}

export default App;