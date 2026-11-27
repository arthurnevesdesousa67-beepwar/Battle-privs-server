const http = require("http");
const WebSocket = require("ws");

const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end("BATTLE PRIVS SERVER ONLINE!");
});

const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
  console.log("Jogador conectado!");

  ws.send(JSON.stringify({
    type: "connected",
    message: "BATTLE PRIVS online!"
  }));

  ws.on("message", (message) => {
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });

  ws.on("close", () => {
    console.log("Jogador desconectado");
  });
});

const PORT = process.env.PORT || 10000;

server.listen(PORT, "0.0.0.0", () => {
  console.log("Servidor online na porta " + PORT);
});
