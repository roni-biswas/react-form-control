import React from "react";
import SimpleForm from "../components/SimpleForm/SimpleForm";
import FormData from "../components/FormData/FormData";
import ControlledField from "../components/ControlledField/ControlledField";
import UnControlledField from "../components/UnControlledField/UnControlledField";
import ControlledHooksFiled from "../components/ControlledHooksFiled/ControlledHooksFiled";

const Root = () => {
  return (
    <div className="w-11/12 mx-auto px-4">
      <h1 className="text-2xl font-bold my-6 underline">Explore React Form</h1>
      {/* <SimpleForm /> */}
      {/* <FormData /> */}
      {/* <ControlledField /> */}
      {/* <UnControlledField /> */}
      <ControlledHooksFiled />
    </div>
  );
};

export default Root;
