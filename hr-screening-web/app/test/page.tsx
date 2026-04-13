"use client";

import { useRef } from "react";

function MyCustomInput(props: any) {
  return <input {...props} />;
}
function MyCustomForm() {
  const inputRef = useRef(null);

  function handleInputFocus() {
    (inputRef.current as any).focus();
  }

  return (
    <>
      <MyCustomInput ref={inputRef} />
      <button onClick={handleInputFocus}>Click Me</button>
    </>
  );
}

function Test() {
  return <MyCustomForm />;
}

export default Test;
