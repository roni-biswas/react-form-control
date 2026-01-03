import useInputField from "../../hooks/useInputFiled";

const ControlledHooksFiled = () => {
  const [name, nameOnChange] = useInputField("");
  const [email, emailOnChange] = useInputField("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted", name, email);
  };

  return (
    <div className="w-full flex justify-center mt-12">
      <div className="bg-yellow-200 px-4 py-6 rounded-md">
        <h1 className="text-xl font-bold text-center mb-3">Basic Form</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            onChange={nameOnChange}
            name="name"
            defaultValue={name}
            className="border text-black px-4 py-2 rounded-md mb-3 outline-0"
            placeholder="Enter full name"
            required
          />
          <br />
          <input
            type="email"
            onChange={emailOnChange}
            name="email"
            defaultValue={email}
            className="border text-black px-4 py-2 rounded-md mb-3 outline-0"
            placeholder="Enter your email"
            required
          />
          <br />
          <input
            type="password"
            name="password"
            className="border text-black px-4 py-2 rounded-md mb-3 outline-0"
            placeholder="Enter your password"
            required
          />
          <br />
          <input className="btn btn-secondary" type="submit" value="Submit" />
        </form>
      </div>
    </div>
  );
};

export default ControlledHooksFiled;
