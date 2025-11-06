import Card from "@/components/Card";
import cse from "@/app/assets/departments/cse.jpg";
import ece from "@/app/assets/departments/electronics.jpg";
import eee from "@/app/assets/departments/electrical.jpg";
import mech from "@/app/assets/departments/mechanical.jpg";
import civil from "@/app/assets/departments/civil.jpg";
import bio from "@/app/assets/departments/biomedical.jpg";

import Link from "next/link";

export default function DepartmentsCards() {
  const departments = [
    {
      name: "Computer Science and Engineering",
      imageSrc: cse,
      slug: "cse",
    },
    {
      name: "Electronics and Communication Engineering",
      imageSrc: ece,
      slug: "ece",
    },
    {
      name: "Electrical and Electronics Engineering",
      imageSrc: eee,
      slug: "eee",
    },
    {
      name: "Mechanical Engineering",
      imageSrc: mech,
      slug: "mech",
    },
    {
      name: "Civil Engineering",
      imageSrc: civil,
      slug: "civil",
    },
    {
      name: "Bio-Medical Engineering",
      imageSrc: bio,
      slug: "biomed",
    },
  ];

  return (
    <div className="grid-cols-3 md:grid-cols-1 justify-center p-5 pt-0 mt-5 ">
      <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center ">
        {departments.map((department, index) => (
          <Link
            key={index}
            href={`/academics/departments/${encodeURIComponent(
              department.slug
            )}`}
            className="w-full"
          >
            <Card name={department.name} imageSrc={department.imageSrc} />
          </Link>
        ))}
      </div>
    </div>
  );
}
