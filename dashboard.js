const dashboard = document.getElementById("dashboard");

dashboard.innerHTML = `
  <h1>Panel de Control</h1>
  <section class="cards">
    <div class="card">
      <h3>Usuarios activos</h3>
      <p>1,245</p>
    </div>
    <div class="card">
      <h3>Ventas</h3>
      <p>$12,430</p>
    </div>
    <div class="card">
      <h3>Soporte</h3>
      <p>23 tickets abiertos</p>
    </div>
  </section>
`;
