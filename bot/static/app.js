const chatLog = document.getElementById("chat-log");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const intakeForm = document.getElementById("intake-form");
const intakeResult = document.getElementById("intake-result");

function addMessage(role, text, source) {
  const wrap = document.createElement("div");
  wrap.className = `msg msg-${role}`;
  if (source) {
    const s = document.createElement("div");
    s.className = "source";
    s.textContent = source;
    wrap.appendChild(s);
  }
  const t = document.createElement("div");
  t.textContent = text;
  wrap.appendChild(t);
  chatLog.appendChild(wrap);
  chatLog.scrollTop = chatLog.scrollHeight;
}

addMessage("bot", "Hola. Soy el asistente del bot. Puedo orientarte sobre Ley 8968, derecho al olvido, CIC/SUGEF y Prodhab. Soy un bot — no un abogado — y nunca sustituir la asesoría legal formal.", "bot-local");

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;
  addMessage("user", message);
  chatInput.value = "";
  const thinking = addMessage("bot", "…", "pensando");
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    const data = await res.json();
    thinking.querySelector("div:last-child").textContent = data.answer || data.error || "El bot no respondió — verifique conectividad.";
    if (data.source) thinking.querySelector(".source").textContent = data.source;
  } catch (err) {
    thinking.querySelector("div:last-child").textContent = "No se pudo conectar con el bot. Intente nuevamente.";
  }
});

intakeForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(intakeForm).entries());
  intakeResult.hidden = false;
  intakeResult.className = "intake-result";
  intakeResult.textContent = "Enviando…";
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "intake", data }),
    });
    const result = await res.json();
    if (result.ok) {
      intakeResult.textContent = "✓ " + result.message;
    } else {
      intakeResult.className = "intake-result error";
      intakeResult.textContent = "✗ " + (result.errors ? result.errors.join(" · ") : result.error || "Error al enviar");
    }
  } catch (err) {
    intakeResult.className = "intake-result error";
    intakeResult.textContent = "✗ No se pudo conectar. Intente nuevamente.";
  }
});
