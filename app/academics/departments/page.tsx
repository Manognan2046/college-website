import React from "react";

import DepartmentsCards from "./components/departmentsCards";
import SolidNavbar from "@/components/Navbar/SolidNavbar";

const departments = () => {
  return (
    <div>
      <SolidNavbar />

      <h1 className="bg-blue-300 py-10 px-2 font-bold text-2xl select-none font-mono border-accent text-start">
        Departments
      </h1>

      <h3 className="text-xl text-start mt-10 font-mono font-semibold p-5 pb-0">
        Engineering
      </h3>

      <DepartmentsCards />
    </div>
  );
};

export default departments;
