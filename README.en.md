# Code-Player (prototype)

This prototype contains a static demo and a minimal Node server to store/retrieve typing sessions.

Start server:

```bash
cd apps/code-player/server
npm install
node server.js
```

POST sessions to `/sessions` with JSON `{id, events, snapshot}` to save.
