export default function BidHistory({ bids }) {
  return (
    <div className="mt-4">
      <h5>Bid History</h5>
      <ul className="list-group">
        {bids.map((bid) => (
          <li key={bid.id} className="list-group-item d-flex justify-content-between">
            <span>{bid.bidder_name}</span>
            <strong>₹{bid.amount}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}