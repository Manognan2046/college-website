import Card from "@/components/Card";
import aeroImage from "@/app/assets/departments/aero.jpg";
import bioImage from "@/app/assets/departments/bio.jpg";

export default function DepartmentsCards() {
  const departments = [
    {
      name: "Aerospace Engineering",
      imageSrc: aeroImage,
    },
    {
      name: "Biology",
      imageSrc: bioImage,
    },
    {
      name: "Aerospace Engineering",
      imageSrc: aeroImage,
    },
    {
      name: "Biology",
      imageSrc: bioImage,
    },
    {
      name: "Aerospace Engineering",
      imageSrc: aeroImage,
    },
    {
      name: "Biology",
      imageSrc: bioImage,
    },
    {
      name: "Aerospace Engineering",
      imageSrc: aeroImage,
    },
    {
      name: "Biology",
      imageSrc: bioImage,
    },
    {
      name: "Aerospace Engineering",
      imageSrc: aeroImage,
    },
    {
      name: "Biology",
      imageSrc: bioImage,
    },
    {
      name: "Aerospace Engineering",
      imageSrc: aeroImage,
    },
    {
      name: "Biology",
      imageSrc: bioImage,
    },
  ];

  return (
    <section className="mb-14 sm:width-1xl max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center ">
        {departments.map((department, index) => (
          <Card
            key={index}
            name={department.name}
            imageSrc={department.imageSrc}
          />
        ))}
      </div>
    </section>
  );
}
