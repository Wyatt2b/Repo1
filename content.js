const content = document.getElementById("content");

content.innerHTML = `
  <main style="
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    padding: 2rem;
  ">
    <div style="
      display: flex;
      flex-direction: column;
      gap: 1rem;
      padding: 2rem;
      border: 1px solid #932a2aff;
      border-radius: 8px;
      max-width: 400px;
      background-color: #f9f9f9;
    ">
      <h2>Bienvenido 🚀</h2>
      <p>Este es un ejemplo de microfrontend con Flexbox.</p>
      <button style="padding: 0.5rem; cursor: pointer;">Haz clic</button>
    </div>
  </main>
`;
