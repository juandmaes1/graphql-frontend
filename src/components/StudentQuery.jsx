import React, { useState } from "react";
import { gql, useLazyQuery } from "@apollo/client";

export default function StudentQuery() {
  const [fields, setFields] = useState({
    id: true,
    name: true,
    age: true,
    major: true,
  });

  const buildQuery = () => {
    const selectedFields = Object.keys(fields)
      .filter((f) => fields[f])
      .join(" ");
    return gql`
      query {
        getStudents {
          ${selectedFields}
        }
      }
    `;
  };

  const [fetchStudents, { data, loading, error }] = useLazyQuery(buildQuery());

  return (
    <div>
      <h2>Consultar estudiantes</h2>

      <div>
        {Object.keys(fields).map((f) => (
          <label key={f} style={{ margin: "0 10px" }}>
            <input
              type="checkbox"
              checked={fields[f]}
              onChange={() => setFields({ ...fields, [f]: !fields[f] })}
            />
            {f}
          </label>
        ))}
      </div>

      <button onClick={() => fetchStudents()}>Consultar</button>

      {loading && <p>Cargando...</p>}
      {error && <p style={{ color: "red" }}>Error: {error.message}</p>}
      {data && (
        <pre style={{ textAlign: "left" }}>
          {JSON.stringify(data.getStudents, null, 2)}
        </pre>
      )}
    </div>
  );
}
