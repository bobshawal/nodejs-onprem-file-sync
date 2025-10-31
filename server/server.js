const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const upload = multer({ dest: path.join(__dirname, 'uploads') });
const clients = new Map();

app.use(express.json());

// Receive uploaded file
app.post('/upload/:clientId', upload.single('file'), (req, res) => {
  console.log(`Received file from ${req.params.clientId}: ${req.file.originalname}`);
  res.status(200).send('File received');
});

// Trigger file upload from client
app.post('/trigger/:clientId', (req, res) => {
  console.log('Trigger request received for:', req.params.clientId);
  const client = clients.get(req.params.clientId);
  if (client && client.readyState === WebSocket.OPEN) {
    client.send('UPLOAD_FILE');
    res.status(200).send('Trigger sent to client');
  } else {
    res.status(404).send('Client not connected');
  }
});

// Handle WebSocket connections
wss.on('connection', (ws) => {
  ws.on('message', (msg) => {
    const parsed = JSON.parse(msg);
    if (parsed.type === 'REGISTER') {
      clients.set(parsed.clientId, ws);
      console.log(`Client registered: ${parsed.clientId}`);
    }
  });
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
