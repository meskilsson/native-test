import { useState } from "react";

export default function counter() {
  const [increment, setIncrement] = useState<number>(0);

  const handleAdd = () => {
    setIncrement((prev) => prev + 1);
  };

  const handleDecrement = () => {
    if (increment === 0) return;
    setIncrement((prev) => prev - 1);
  };

  return { handleDecrement, handleAdd };
}
