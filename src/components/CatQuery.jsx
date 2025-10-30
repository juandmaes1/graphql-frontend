import React, { useState } from "react";
import { gql, useLazyQuery } from "@apollo/client";

export default function CatQuery() {
  const [id, setId] = useState("");
  const [fields, setFields] = useState({
    breed: true,
    origin: true,
    lifespan: true,
  });

  const buildQuery = () => {
    const selectedFields = Object.keys(fields)
      .filter((f) => fields[f])
      .join(" ");
    return gql`
      query GetCat($id: ID!) {
        getCatById(id: $id) {
          ${selectedFields}
        }
      }
    `;
  };

  const [fetchCat, { data, loading, error }] = useLazyQuery(buildQuery());

  return (
    <div>
      <h2>Consultar raza de gato por ID</h2>

      <input
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="Escribe el ID (1, 2 o 3)"
      />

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

      <button onClick={() => fetchCat({ variables: { id } })}>Consultar</button>

      {loading && <p>Cargando...</p>}
      {error && <p style={{ color: "red" }}>Error: {error.message}</p>}
      {data && (
        <pre style={{ textAlign: "left" }}>
          {JSON.stringify(data.getCatById, null, 2)}
        </pre>
      )}
    </div>
  );
}
