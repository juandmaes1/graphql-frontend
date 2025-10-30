import React, { useState } from "react";
import { ApolloProvider } from "@apollo/client";
import { client } from "./apollo/client";
import CatQuery from "./components/CatQuery";
import StudentQuery from "./components/StudentQuery";

function App() {
  const [view, setView] = useState("cats");

  return (
    <ApolloProvider client={client}>
      <div style={{ textAlign: "center", margin: "2rem" }}>
        <h1>🐾 GraphQL Selector App</h1>
        <button onClick={() => setView("cats")}>Consultar Razas de Gatos</button>
        <button onClick={() => setView("students")}>Consultar Estudiantes</button>
        <hr />
        {view === "cats" ? <CatQuery /> : <StudentQuery />}
      </div>
    </ApolloProvider>
  );
}

export default App;
