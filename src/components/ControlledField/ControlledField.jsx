import React, { useState } from "react";

const ControlledField = () => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted");
  };

  const handlePwdOnChange = (e) => {
    setPassword(e.target.value);
    if (password.length <= 6) {
      setError("Password must be longer then 6 character's");
    } else {
      setError("");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          className="border p-2 mb-3  rounded-md"
          type="email"
          name="email"
          placeholder="Email"
          required
        />
        <br />
        <input
          className="border p-2 mb-3 rounded-md"
          type="password"
          name="password"
          onChange={handlePwdOnChange}
          defaultValue={password}
          placeholder="Password"
          required
        />
        {
          <p className="text-red-500">
            <small>{error}</small>
          </p>
        }
        <br />
        <input className="btn btn-accent" type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default ControlledField;
