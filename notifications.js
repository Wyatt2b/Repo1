const notifications = document.getElementById("notifications");

notifications.innerHTML = `
  <h2>🔔 Notificaciones</h2>
  <div style="background:white; padding:0.5rem; border-radius:6px;">
    Nuevo usuario registrado ✅
  </div>
  <div style="background:white; padding:0.5rem; border-radius:6px;">
    Servidor reiniciado 🔄
  </div>
  <div style="background:white; padding:0.5rem; border-radius:6px;">
    Actualización disponible ⬆️
  </div>
`;
