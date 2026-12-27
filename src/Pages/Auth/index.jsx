import React, { useState } from "react";
import Login from "./Login";
import Signup from "./Signup";

export default function Auth() {
  const [pageType, setPageType] = useState("login");
  const handlePage = () => {
    setPageType(pageType == "login" ? "signup" : "login");
  };
  return (
    <>
      {pageType == "login" ? (
        <Login handlePage={handlePage} />
      ) : (
        <Signup handlePage={handlePage} />
      )}
    </>
  );
}
