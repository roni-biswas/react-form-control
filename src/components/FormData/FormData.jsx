import React from "react";

const FormData = () => {
  const handleFormAction = (formData) => {
    console.log(formData.get("name"));
    console.log(formData.get("email"));
  };

  return (
    <div>
      <form action={handleFormAction}>
        <input
          className="border p-2 rounded-md mb-2"
          type="text"
          name="name"
          placeholder="Enter your name"
        />
        <br />
        <input
          className="border p-2 rounded-md mb-2"
          type="email"
          name="email"
          placeholder="Enter your email"
        />
        <br />
        <input className="btn btn-primary" type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default FormData;
