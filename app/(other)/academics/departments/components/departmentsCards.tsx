import Card from "@/components/Card";
import cse from "@/app/assets/departments/cse.jpg";
import ece from "@/app/assets/departments/electronics.jpg";
import eee from "@/app/assets/departments/electrical.jpg";
import mech from "@/app/assets/departments/mechanical.jpg";
import civil from "@/app/assets/departments/civil.jpg";
import bio from "@/app/assets/departments/biomedical.jpg";

export default function DepartmentsCards() {
  const departments = [
    {
      name: "Computer Science and Engineering",
      imageSrc: cse,
    },
    {
      name: "Electronics and Communication Engineering",
      imageSrc: ece,
    },
    {
      name: "Electrical and Electronics Engineering",
      imageSrc: eee,
    },
    {
      name: "Mechanical Engineering",
      imageSrc: mech,
    },
    {
      name: "Civil Engineering",
      imageSrc: civil,
    },
    {
      name: "Bio-Medical Engineering",
      imageSrc: bio,
    }
  ];

  return (
    <div className="grid-cols-3 md:grid-cols-1 justify-center p-5 pt-0 mt-5 cursor-pointer">
      <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center ">
        {departments.map((department, index) => (
          <Card
            key={index}
            name={department.name}
            imageSrc={department.imageSrc}
          />
        ))}
      </div>
    </div>
  );
}
