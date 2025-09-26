import { useState } from "react";

const Learning = () => {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const handleAdd = () => {
    setResult(Number(num1) + Number(num2));
  };

  return (
    <div>
      <h1 className="font-bold text-4xl font-serif text-center mt-5">
        useState
      </h1>

      <div className="flex flex-col gap-2 items-center mt-5">
        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          placeholder="Enter number 1"
          className="border rounded-sm w-50"
        />
        +
        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          placeholder="Enter number 2"
          className="border rounded-sm w-50"
        />
        <button
          onClick={handleAdd}
          className="cursor-pointer hover:bg-black hover:text-white hover:px-2 rounded-sm"
        >
          Add
        </button>
        <div>
          Result: <span>{result}</span>
        </div>
      </div>
    </div>
  );
};

export default Learning;
