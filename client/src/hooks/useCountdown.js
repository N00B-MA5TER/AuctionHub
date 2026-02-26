import { useEffect, useState } from "react";

export default function useCountdown(endTime) {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (!endTime) return;

    function update() {
      const now = new Date().getTime();
      const end = new Date(endTime).getTime();
      setTimeLeft(Math.max(end - now, 0));
    }

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [endTime]);

  return timeLeft;
}