export default function CountdownTimer({ timeLeft }) {
  if (timeLeft <= 0) {
    return <span className="text-danger">Auction Ended</span>;
  }

  const seconds = Math.floor(timeLeft / 1000) % 60;
  const minutes = Math.floor(timeLeft / (1000 * 60)) % 60;
  const hours = Math.floor(timeLeft / (1000 * 60 * 60));

  return (
    <span className="text-success">
      {hours}h {minutes}m {seconds}s
    </span>
  );
}