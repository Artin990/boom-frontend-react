import React, { useDebugValue, useState } from "react";

export default function useFormFields(initialValue = {}) {
  const [fields, setFields] = useState(initialValue);
  const handleChange = (e) => {
    setFields({ ...fields, [e.target.name]: e.target.value });
  };
  useDebugValue("custom hook for handle inputs of forms ");
  return [fields, handleChange, setFields];
}
