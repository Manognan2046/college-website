import React from "react";

import DepartmentsCards from "./components/departmentsCards";
import SolidNavbar from "@/components/Navbar/SolidNavbar";

const departments = () => {
  return (
    <div>
      <SolidNavbar />

      <h1 className="bg-blue-300 py-2 pb-5 px-4 font-bold text-2xl select-none font-mono border-accent text-start">
        <div className="breadcrumbs text-sm pb-5">
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>Departments</li>
          </ul>
        </div>
        Departments
      </h1>
      
      <DepartmentsCards />
    </div>
  );
};

export default departments;
