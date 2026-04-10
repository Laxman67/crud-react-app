import { useRef } from "react";

const Parent = ({ count }) => {
  console.log("🔁 Parent rendered");
  const inputRef = useRef(null);

  return (
    <div>
      <div>Parent {count}</div>
      <input type="text" ref={inputRef} value="1" />
      <button
        onClick={() => {
          inputRef.current.value = Number(inputRef.current.value) + 1;
        }}
      >
        Write text
      </button>
    </div>
  );
};

export default Parent;
