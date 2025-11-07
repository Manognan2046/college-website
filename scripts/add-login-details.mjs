import dotenv from "dotenv";
// prefer .env.local
dotenv.config({ path: ".env" });

const { default: connect } = await import("../lib/mongoose.js");
const { default: StudentLoginDetails } = await import(
  "../models/StudentLoginDetails.js"
);
const { default: Student } = await import("../models/Student.js");

async function run() {
  await connect();

  const loginDetails = [
    {
      name: "Manognan",
      email: "manognan@uceou.edu",
      password: "123",
    },
    {
      name: "Student",
      email: "student@uceou.edu",
      password: "123",
    },
  ];
  try {
    for (const entry of loginDetails) {
      const { name, email, password } = entry;

      let student = await Student.findOne({ email }).exec();
      if (!student) {
        student = new Student({ name, email });
        await student.save();
        console.log(`Created Student: ${student._id} (${name})`);
      } else {
        console.log(`Found existing Student: ${student._id} (${student.name})`);
      }

      // find or create StudentLoginDetails
      let login = await StudentLoginDetails.findOne({ email }).exec();
      if (!login) {
        login = new StudentLoginDetails({
          email,
          password,
          student: [student._id],
        });
        await login.save();
        console.log(`Created StudentLoginDetails for ${email}`);
      } else {
        // ensure student id is referenced
        const hasRef = (login.student || []).some(
          (id) => id.toString() === student._id.toString()
        );
        if (!hasRef) {
          login.student = [...(login.student || []), student._id];
          await login.save();
          console.log(
            `Updated StudentLoginDetails for ${email} with student ${student._id}`
          );
        } else {
          console.log(
            `StudentLoginDetails for ${email} already linked to student ${student._id}`
          );
        }
      }
    }

    console.log("Done.");
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await import("../lib/mongoose.js")
      .then((m) => {
        if (m.default && m.default.disconnect) {
          try {
            m.default.disconnect();
          } catch (e) {}
        }
      })
      .catch(() => {});
    process.exit(0);
  }
}

run();
