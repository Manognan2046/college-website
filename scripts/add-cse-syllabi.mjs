import dotenv from "dotenv";
// load .env.local like Next.js
dotenv.config({ path: ".env" });

// dynamic imports so lib/mongoose reads env after dotenv
const { default: connect } = await import("../lib/mongoose.js");
const { default: Department } = await import("../models/Department.js");

async function run() {
  await connect();

  const dept = await Department.findOne({
    $or: [{ code: "CSE" }, { name: /CSE/i }, { name: /Computer\s*Science/i }],
  }).exec();
  if (!dept) {
    console.error(
      "CSE Department not found. Please ensure a Department with code or name 'CSE' exists."
    );
    process.exit(1);
  }

  const syllabi = [
    {
      title:
        "B.E. (AIML) Working Professionals VII and VIII-Sem Syllabus and Scheme of Instructions",
      year: "2025-2026",
    },
    {
      title: "M.Tech. (AIML) Syllabus and Scheme of Instructions",
      year: "2025-2026",
    },
    {
      title: "M.Tech. (CSE) Syllabus and Scheme of Instructions",
      year: "2025-2026",
    },
    { title: "MCA Syllabus and Scheme of Instructions", year: "2025-2026" },
    {
      title: "M.Tech. (CS) Syllabus and Scheme of Instructions",
      year: "2025-2026",
    },
    {
      title: "B.E. (CSE) VII and VIII-Sem Syllabus and Scheme of Instructions",
      year: "2025-2026",
    },
    {
      title: "B.E. (AIML) VII and VIII-Sem Syllabus and Scheme of Instructions",
      year: "2025-2026",
    },
    {
      title: "B.E. (AIML) V and VI-Sem Syllabus and Scheme of Instructions",
      year: "2024-2025",
    },
    {
      title: "B.E. (CSE) V and VI-Sem Syllabus and Scheme of Instructions",
      year: "2024-2025",
    },
    { title: "SCHEME OF INSTRUCTION AND EXAMINATION Honors in CSE", year: "" },
    { title: "SCHEME OF INSTRUCTION AND EXAMINATION Minor in AIML", year: "" },
    {
      title:
        "Revised M.E./M.Tech. (All Branches) - Composite Materials (Open Elective)",
      year: "2023-2024",
    },
    {
      title: "M.Tech. (CYBER SECURITY) Syllabus and Scheme of Instructions",
      year: "2023-2024",
    },
    {
      title: "M.Tech. (AIML) Syllabus and Scheme of Instructions",
      year: "2023-2024",
    },
    {
      title: "M.Tech. (CSE) Syllabus and Scheme of Instructions",
      year: "2023-2024",
    },
    {
      title:
        "Syllabus For M.C.A (Master of Computer Applications) Full-Time Academic Year",
      year: "2023-2024",
    },
    {
      title: "B.E. (AIML) V and VI-Sem Syllabus and Scheme of Instructions",
      year: "2021-2022",
    },
    {
      title: "B.E. (CSE) III & IV-Semester Scheme of Instruction & Syllabus",
      year: "2023-2024",
    },
    {
      title:
        "Revised Syllabus of M.E./M.Tech. (Open Elective) Operation Research",
      year: "2022-2023",
    },
    {
      title: "B.E. (AIML) III and IV-Sem Syllabus and Scheme of Instructions",
      year: "2023-2024",
    },
    {
      title: "B.E. (AIML) I and II-Sem Syllabus and Scheme of Instructions",
      year: "2022-2023",
    },
    {
      title: "M.Tech. (AIML) Syllabus and Scheme of Instructions",
      year: "2022-2023",
    },
    {
      title: "M.Tech. (CSE) Syllabus and Scheme of Instructions",
      year: "2022-2023",
    },
    {
      title: "M.Tech. (PDS) Syllabus and Scheme of Instructions",
      year: "2022-2023",
    },
    {
      title: "B.E. (CSE) I & II-Semester Scheme of Instruction & Syllabus",
      year: "2022-2023",
    },
    {
      title: "M.Tech. (AIML) Syllabus and Scheme of Instructions",
      year: "2021-2022",
    },
    {
      title: "M.Tech. (CSE) Syllabus and Scheme of Instructions",
      year: "2021-2022",
    },
    {
      title: "M.Tech. (PDS) Syllabus and Scheme of Instructions",
      year: "2021-2022",
    },
    {
      title: "B.E. (AIML) I & II-Sem Syllabus and Scheme of Instructions",
      year: "2021-2022",
    },
    { title: "M.Tech. Scheme of Instructions (AICTE)", year: "2019-2020" },
    { title: "M.Tech-(ESC) Scheme & Syllabus", year: "2019-2020" },
    { title: "M.Tech (PDS)- Scheme & Syllabus", year: "2019-2020" },
    { title: "M.Tech (CSE)- Scheme & Syllabus", year: "2019-2020" },
    {
      title: "MCA III Yr V-Sem-scheme-syl-2018_19FinalVersion",
      year: "2018-2019",
    },
    {
      title: "B.E. IV-Semester Scheme of Instructions & Syllabus",
      year: "2019-2020",
    },
    {
      title: "B.E. III -Semester Scheme of Instructions & Syllabus",
      year: "2019-2020",
    },
    {
      title: "B.E. I and II-Semester Scheme of Instructions & Syllabus",
      year: "2018-2019",
    },
    {
      title: "B.E. VII & VIII-Semester Scheme of Instructions & Syllabus",
      year: "2021-2022",
    },
    {
      title: "B.E. V & VI-Semester Scheme of Instructions & Syllabus",
      year: "2020-2021",
    },
    { title: "M.Tech-(ESC) Scheme & Syllabus", year: "2017-2018" },
    { title: "M.Tech (PDS)- Scheme & Syllabus", year: "2017-2018" },
    { title: "M.Tech (CSE)- Scheme & Syllabus", year: "2017-2018" },
    { title: "B.E. First Year Syllabus for 2016-2017", year: "2016-2017" },
    { title: "B.E. Scheme of Instructions 2016-2017", year: "2016-2017" },
    { title: "B.E. First Year Syllabus for 2016-2017", year: "2016-2017" },
    { title: "B.E.I YEAR -II Semester", year: "2016-2017" },
    { title: "B.E.II YEAR -III Semester 2016-2017", year: "2016-2017" },
    { title: "B.E.II YEAR -IV Semester 2016-2017", year: "2016-2017" },
    { title: "B.E.III YEAR -I Semester", year: "2016-2017" },
    { title: "B.E.III YEAR -II Semester", year: "2016-2017" },
    { title: "B.E.IV YEAR -I Semester", year: "2016-2017" },
    { title: "B.E.IV YEAR -II Semester", year: "2016-2017" },
  ];

  // merge/append (avoid duplicates based on title)
  const toInsert = [];
  for (const s of syllabi) {
    const exists =
      dept.syllabi && dept.syllabi.find((x) => x.title === s.title);
    if (!exists) toInsert.push(s);
  }

  if (toInsert.length === 0) {
    console.log("No new syllabi to add.");
    process.exit(0);
  }

  dept.syllabi = (dept.syllabi || []).concat(toInsert);
  await dept.save();
  console.log(
    `Inserted ${toInsert.length} syllabi entries into '${dept.name}'.`
  );
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
