import { useState } from "react";
import API from "../api/axios";

export default function BidForm({ auctionId, onBidPlaced }) {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  async function submitBid(e) {
    e.preventDefault();
    setError("");

    try {
      await API.post("/bids", {
        auctionId,
        amount: Number(amount)
      });
      setAmount("");
      onBidPlaced();
    } catch (err) {
      setError(err.response?.data?.message || "Bid failed");
    }
  }

  return (
    <form onSubmit={submitBid} className="mt-3">
      <input
        className="form-control mb-2"
        type="number"
        placeholder="Your bid"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      {error && <div className="text-danger mb-2">{error}</div>}
      <button className="btn btn-success w-100">
        Place Bid
      </button>
    </form>
  );
}