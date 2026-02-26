import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";
import Layout from "../components/Layout";
import useSocket from "../hooks/useSocket";
import useCountdown from "../hooks/useCountdown";
import CountdownTimer from "../components/CountdownTimer";
import BidHistory from "../components/BidHistory";
import BidForm from "../components/BidForm";

export default function AuctionDetails() {
  const { id } = useParams();
  const socket = useSocket();

  const [auction, setAuction] = useState(null);
  const [bids, setBids] = useState([]);

  const timeLeft = useCountdown(auction?.end_time);

  async function fetchAuction() {
    const res = await API.get(`/auctions/${id}`);
    setAuction(res.data.auction);
  }

  async function fetchBids() {
    const res = await API.get(`/bids/${id}`);
    setBids(res.data.bids);
  }

  useEffect(() => {
    fetchAuction();
    fetchBids();
  }, [id]);

  useEffect(() => {
    if (!socket) return;

    socket.emit("joinAuction", id);

    socket.on("newBid", fetchAuction);

    return () => {
      socket.off("newBid");
    };
  }, [socket]);

  if (!auction) return <Layout>Loading...</Layout>;

  return (
    <Layout>
      <div
  style={{
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "80px",
    alignItems: "start"
  }}
>
  <div>
    <h1 style={{ fontSize: "36px", fontWeight: "700" }}>
      {auction.title}
    </h1>

    <p style={{ color: "#6b7280", marginBottom: "20px" }}>
      {auction.description}
    </p>

    <h2 style={{ marginBottom: "20px" }}>
      ₹{auction.current_highest_bid}
    </h2>

    <p style={{ marginBottom: "30px" }}>
      Time Left: <CountdownTimer timeLeft={timeLeft} />
    </p>

    {auction.status === "ACTIVE" && (
      <BidForm auctionId={id} onBidPlaced={fetchBids} />
    )}
  </div>

  <div
    style={{
      background: "white",
      padding: "25px",
      borderRadius: "12px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.06)"
    }}
  >
    <h3>Bid History</h3>
    <BidHistory bids={bids} />
  </div>
</div>
    </Layout>
  );
}