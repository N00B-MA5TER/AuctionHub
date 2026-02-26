const http = require("http");
const app = require("./app");
const { PORT, CLIENT_URL } = require("./config/env");
const { initSocket } = require("./sockets");
const { startAuctionStatusJob } = require("./jobs/auctionExpiry.job");

const server = http.createServer(app);

initSocket(server, CLIENT_URL);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  startAuctionStatusJob();
});