// Versión normal
/*import React from "react";
import EmpleadoList from "./Components/EmpleadoList";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Administrador de Empleados</h1>
      </header>

      <main>
        <EmpleadoList />
      </main>

      <footer>
        <p>CRUD de Empleados © 2026</p>
      </footer>
    </div>
  );
}

export default App;*/

// Versión hecha con IA
import React from "react";
import EmpleadoList from "./Components/EmpleadoList";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      
      <header className="header">
        <h1>👨‍💼 Administrador de Empleados</h1>
        <p>Gestión simple de empleados con React</p>
      </header>

      <main className="main-content">
        <EmpleadoList />
      </main>

      <footer className="footer">
        <p>CRUD de Empleados © 2026</p>
      </footer>

    </div>
  );
}

export default App;