import ScrollFadeIn from "../animations/ScrollFadeIn";

export default function Numbers() {
  return (
    <ScrollFadeIn>
      <div className="w-auto bg-blue-300 flex flex-col items-center justify-center py-10 px-7 m-2">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
          Where academia thrives with synergy between fundamental and applied
          research.
        </h2>
        <div className="w-[80%] grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          <div className="flex flex-col items-start border-r-2 border-gray-600">
            <span className="text-2xl font-bold">100+ Courses</span>
            <span className="text-md">Courses Offered</span>
          </div>
          <div className="flex flex-col items-start border-r-2 border-gray-600">
            <span className="text-2xl font-bold">5000+ Students</span>
            <span className="text-md">Accross all departments</span>
          </div>
          <div className="flex flex-col items-start border-r-2 border-gray-600">
            <span className="text-2xl font-bold">200+ Faculty Members</span>
            <span className="text-md">Certified Instructors</span>
          </div>
        </div>
      </div>
    </ScrollFadeIn>
  );
}
