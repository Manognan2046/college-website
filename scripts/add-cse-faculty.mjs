let connect;
let Faculty;
let Department;

async function run() {
  // Dynamically import after dotenv has run so MONGODB_URI is available
  ({ default: connect } = await import("../lib/mongoose.js"));
  ({ default: Faculty } = await import("../models/Faculty.js"));
  ({ default: Department } = await import("../models/Department.js"));

  await connect();

  // Find CSE department by code or name (case-insensitive)
  const dept = await Department.findOne({
    $or: [{ code: "CSE" }, { name: /CSE/i }, { code: /CSE/i }],
  }).exec();

  if (!dept) {
    console.error(
      "CSE Department not found. Please ensure a Department with code or name 'CSE' exists."
    );
    process.exit(1);
  }

  const facultyData = [
    {
      name: "Sr. Prof. K. Shyamala",
      empId: "48014",
      role: "Senior Professor, Head - Dept. of CSE, Director - Centre for Cyber Security and Cyber Law",
      qualifications: "M.Tech., Ph.D",
      areasOfInterest: [
        "Parallel Processing Applications",
        "Cyber Security",
        "Wireless Sensor Networks",
        "Embedded Systems",
        "CAD algorithms",
        "Technology Mapping Algorithms for FPGAs",
      ],
      designation: "Senior Professor",
    },
    {
      name: "Prof. P. V. Sudha",
      empId: "48017",
      role: "Professor, Director, CoE AIML, Chairperson BOS in CSE",
      qualifications: "M.Tech., Ph.D",
      areasOfInterest: [
        "Cloud Computing",
        "Large Scale ML",
        "Software Project Management",
        "Deep Learning",
      ],
      designation: "Professor",
    },
    {
      name: "Dr. M. Venkat Dass",
      empId: "48008",
      role: "Associate Professor, Chairperson BOS in CSE(U)",
      qualifications: "M.Tech., Ph.D",
      areasOfInterest: ["System Software", "Discrete Mathematics"],
      designation: "Associate Professor",
    },
    {
      name: "Dr. Suresh Kumar Lokhande",
      empId: "48010",
      role: "Associate Professor, Chairperson BoS In Informatics",
      qualifications: "M.E., Ph.D",
      areasOfInterest: ["Computer Networks", "Network Security"],
      designation: "Associate Professor",
    },
    {
      name: "Dr. V.B. Narasimha",
      empId: "48018",
      role: "Assistant Professor",
      qualifications: "M.Tech., Ph.D",
      areasOfInterest: [
        "Computer Networks",
        "Operation Research",
        "Software Engineering",
      ],
      designation: "Assistant Professor",
    },
    {
      name: "Dr. B. Sujatha",
      empId: "48020",
      role: "Assistant Professor, Hostel Mess Warden",
      qualifications: "M.Tech., Ph.D",
      areasOfInterest: [
        "Operating Systems",
        "Data Structures",
        "DBMS",
        "Web Programming",
        "Natural Language Processing",
      ],
      designation: "Assistant Professor",
    },
    {
      name: "Dr. M.A. Hameed",
      empId: "48021",
      role: "Assistant Professor",
      qualifications: "M.Tech., Ph.D",
      areasOfInterest: [
        "Data Mining",
        "Soft Computation",
        "Big Data",
        "Machine Learning",
        "Data Science",
      ],
      designation: "Assistant Professor",
    },
    {
      name: "Mrs. E. Pragnavi",
      empId: "48019",
      role: "Assistant Professor",
      qualifications: "M.Tech",
      areasOfInterest: [
        "Operating Systems",
        "Embedded Systems",
        "Data Communication and Computer Networks",
        "Network Security",
      ],
      designation: "Assistant Professor",
    },
    {
      name: "Dr. V. Sukanya",
      empId: "48022",
      role: "Assistant Professor",
      qualifications: "M.Tech",
      areasOfInterest: ["Data Structures", "Mobile Computing"],
      designation: "Assistant Professor",
    },
    {
      name: "Dr. I. Govardhana Rao",
      empId: null,
      role: "Assistant Professor (Contract)",
      qualifications: "M.Tech",
      areasOfInterest: [
        "Cloud Computing",
        "Computer Graphics",
        "Information Security",
        "Network Security",
        "C",
      ],
      designation: "Assistant Professor (Contract)",
      isContract: true,
    },
    {
      name: "Dr. A. Gayathri",
      empId: "803430",
      role: "Assistant Professor (Contract)",
      qualifications: "M.E",
      areasOfInterest: ["Distributed Systems"],
      designation: "Assistant Professor (Contract)",
      isContract: true,
    },
    {
      name: "Dr. M. Narender Reddy",
      empId: "801020",
      role: "Assistant Professor (Contract)",
      qualifications: "MCA, M.Tech (Ph.D)",
      areasOfInterest: ["Computer Programming", "Networks", "Mobile Computing"],
      designation: "Assistant Professor (Contract)",
      isContract: true,
    },
    {
      name: "Dr. K. Satya Narayana",
      empId: "801023",
      role: "Assistant Professor (Contract)",
      qualifications: "MCA, M.Tech (Ph.D)",
      areasOfInterest: [
        "Distributed Systems",
        "Cloud Computing",
        "Operating Systems",
        "Software Engineering",
      ],
      designation: "Assistant Professor (Contract)",
      isContract: true,
    },
    {
      name: "Dr. C. Vani",
      empId: "801025",
      role: "Assistant Professor (Contract)",
      qualifications: "MBA, M.A, M.Phil, PGDCA, BEd, (Ph.D)",
      areasOfInterest: [
        "Accounts and Finance Management",
        "Economic Analysis",
        "Operation Research",
        "E-Commerce",
      ],
      designation: "Assistant Professor (Contract)",
      isContract: true,
    },
    {
      name: "Mrs. K. Jaya",
      empId: "801022",
      role: "Assistant Professor (Contract)",
      qualifications: null,
      areasOfInterest: [
        "Database Management Systems",
        "Web Programming",
        "MIS",
      ],
      designation: "Assistant Professor (Contract)",
      isContract: true,
    },
  ];

  const created = [];
  for (const f of facultyData) {
    const exists = await Faculty.findOne({
      name: f.name,
      empId: f.empId,
    }).exec();
    if (exists) {
      console.log(`Skipping existing: ${f.name}`);
      continue;
    }
    const doc = await Faculty.create({ ...f, department: dept._id });
    created.push(doc);
    dept.faculty.push(doc._id);
  }

  await dept.save();

  console.log(
    `Inserted ${created.length} faculty members into '${dept.name}' department.`
  );
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
