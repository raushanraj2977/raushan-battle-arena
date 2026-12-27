
const express = require("express");
const http = require("http");
const { WebSocketServer } = require("ws");
const path = require("path");

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });
app.use(express.static(path.join(__dirname, "public")));

const players = new Map();
const maps = ["Bihar", "Delhi", "Lucknow", "Rajasthan"];

function send(ws, data) {
  if (ws.readyState === ws.OPEN) ws.send(JSON.stringify(data));
}
function broadcast(data) {
  const msg = JSON.stringify(data);
  for (const client of wss.clients) {
    if (client.readyState === client.OPEN) client.send(msg);
  }
}
wss.on("connection", (ws) => {
  const id = Math.random().toString(36).slice(2, 9);
  const player = {
    id, name: "Player-" + id.slice(0, 4),
    x: 100 + Math.random() * 500, y: 100 + Math.random() * 300,
    color: ["#62d6ff", "#ffca6b", "#b89cff", "#78e0a3"][Math.floor(Math.random()*4)],
    map: "Bihar"
  };
  players.set(id, player);
  send(ws, { type: "welcome", id, players: [...players.values()], maps });
  broadcast({ type: "join", player });

  ws.on("message", (raw) => {
    let msg;
    try { msg = JSON.parse(raw.toString()); } catch { return; }
    const p = players.get(id);
    if (!p) return;
    if (msg.type === "move") {
      p.x = Math.max(20, Math.min(780, Number(msg.x) || p.x));
      p.y = Math.max(20, Math.min(480, Number(msg.y) || p.y));
      broadcast({ type: "state", players: [...players.values()] });
    }
    if (msg.type === "profile") {
      if (typeof msg.name === "string") p.name = msg.name.slice(0, 16);
      if (typeof msg.color === "string" && /^#[0-9a-f]{6}$/i.test(msg.color)) p.color = msg.color;
      broadcast({ type: "state", players: [...players.values()] });
    }
    if (msg.type === "map" && maps.includes(msg.map)) {
      p.map = msg.map;
      broadcast({ type: "state", players: [...players.values()] });
    }
  });

  ws.on("close", () => {
    players.delete(id);
    broadcast({ type: "leave", id });
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, "0.0.0.0", () => console.log(`Raushan Battle Arena server running on port ${PORT}`));
