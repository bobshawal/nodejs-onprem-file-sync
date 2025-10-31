# Silentmode File Transfer

## Overview

This project allows a cloud-hosted server to request and receive a 100MB file from on-premise clients behind private networks.

## Setup

### Server

```bash
cd server
npm install
node server.js
```

### Client

```bash
cd client
npm install
node client.js
```

Ensure file_to_download.txt exists in your $HOME directory and is ~100MB.

## Usage

1. Start the server
2. Start one or more clients
3. Trigger file upload:
```bash
curl -X POST http://localhost:3000/trigger/client123
```

Uploaded files will appear in server/uploads/.