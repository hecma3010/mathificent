import { useEffect } from "react";

function Timer({ timeLeft, setTimeLeft }) {
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTimeLeft) => prevTimeLeft - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [setTimeLeft]);
  return <strong>Time: {timeLeft}</strong>;
}

export default Timer;
