import React, { useRef } from "react";

const UnControlledField = () => {
  const emailRef = useRef("");
  const passwordRef = useRef("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = emailRef.current.value;
    const password = passwordRef.current.value;
    console.log(email, "password :", password);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          className="border p-2 mb-3 rounded-md"
          ref={emailRef}
          type="email"
          name=""
          placeholder="Enter your email"
        />
        <br />
        <input
          className="border p-2 mb-3 rounded-md"
          ref={passwordRef}
          type="password"
          name=""
          placeholder="Enter your password"
        />
        <br />
        <input className="btn btn-accent" type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default UnControlledField;
