const ws = new WebSocket("ws://localhost:8000/ws");

ws.onmessage = (event) => {
  console.log("Progress:", event.data);
};

export default ws;