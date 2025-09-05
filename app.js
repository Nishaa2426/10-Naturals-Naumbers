import React from "react";

export default function NaturalNumbers() {
  const numbers = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">First 10 Natural Numbers</h2>
      <ul className="list-disc pl-5">
        {numbers.map((num) => (
          <li key={num}>{num}</li>
        ))}
      </ul>
    </div>
  );
}
