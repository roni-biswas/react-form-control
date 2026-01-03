import { useState } from "react";

const useInputField = (defaultValue) => {
  const [inputField, setInputField] = useState(defaultValue);

  const handleOnChange = (e) => {
    setInputField(e.target.value);
  };

  return [inputField, handleOnChange];
};

export default useInputField;
