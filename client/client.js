const WebSocket = require('ws');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

const SERVER_URL = 'http://localhost:3000';
const WS_URL = 'ws://localhost:3000';
const CLIENT_ID = 'client123';
const FILE_PATH = path.join(process.env.HOME || '.', 'file_to_download.txt');

const ws = new WebSocket(WS_URL);

ws.on('open', () => {
  ws.send(JSON.stringify({ type: 'REGISTER', clientId: CLIENT_ID }));
  console.log('Connected to server');
});

ws.on('message', async (msg) => {
  console.log('Received message from server:', msg);
  if (msg === 'UPLOAD_FILE') {
    console.log('Received upload trigger');
    try {
      const formData = new FormData();
      formData.append('file', fs.createReadStream(FILE_PATH));

      const headers = formData.getHeaders();

      await axios.post(`${SERVER_URL}/upload/${CLIENT_ID}`, formData, { headers });
      console.log('File uploaded successfully');
    } catch (err) {
      console.error('Upload failed:', err.message);
    }
  }
});
