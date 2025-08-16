require("dotenv").config();
const app = require("./src/app");
const { createServer } = require("http");
const { Server } = require("socket.io");
const generateResponse = require("./src/services/ai.service");
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:4200", 
    methods: ["GET", "POST"],
    credentials: true
  }
});

io.on("connection", (socket) => {
  console.log("A user connected");

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });

  socket.on("ai-message", async (data) => {
    console.log("Received Message:", data.prompt);
    const response = await generateResponse(data.prompt);

    socket.emit("ai-response", {
      response: response,
    });
  });
});
httpServer.cors
httpServer.listen(3000, () => {
  console.log("Server is running on port 3000");
});
