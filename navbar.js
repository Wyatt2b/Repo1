const navbar = document.getElementById("navbar");

navbar.innerHTML = `
  <h2>📊 Dashboard</h2>
  <nav style="display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem;">
    <a href="#" style="color: white; text-decoration: none;">Inicio</a>
    <a href="#" style="color: white; text-decoration: none;">Estadísticas</a>
    <a href="#" style="color: white; text-decoration: none;">Usuarios</a>
    <a href="#" style="color: white; text-decoration: none;">Configuración</a>
  </nav>
`;
