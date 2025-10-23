import React from "react";

import DepartmentsCards from "./[departmentId]/components/departmentsCards";
import Link from "next/link";

const departments = () => {
  return (
    <div>

      <h1 className="bg-blue-300 py-2 pb-5 px-4 font-bold text-2xl select-none font-mono border-accent text-start">
        <div className="breadcrumbs text-sm pb-5">
          <ul>
            <li>
              <Link href="/">Home</Link>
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
