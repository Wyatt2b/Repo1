const header = document.getElementById("header");

header.innerHTML = `
  <nav style="
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    background-color: #282c34;
    color: white;
  ">
    <div>🌐 Mi Portal</div>
    <div style="display: flex; gap: 1rem;">
      <a href="#" style="color: white; text-decoration: none;">Inicio</a>
      <a href="#" style="color: white; text-decoration: none;">Acerca</a>
      <a href="#" style="color: white; text-decoration: none;">Contacto</a>
    </div>
  </nav>
`;
