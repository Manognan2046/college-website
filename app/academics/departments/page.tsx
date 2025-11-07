 import React from "react";

import DepartmentsCards from "./components/departmentsCards";
import Link from "next/link";

const departments = () => {
  return (
    <div>
      <h1 className="bg-blue-300 py-5 px-4 font-bold text-2xl select-none font-mono border-accent text-start">
        Departments
      </h1>

      <DepartmentsCards />
    </div>
  );
};

export default departments;
