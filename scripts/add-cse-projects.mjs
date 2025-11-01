import dotenv from "dotenv";
// prefer .env.local
dotenv.config({ path: ".env" });

const { default: connect } = await import("../lib/mongoose.js");
const { default: Department } = await import("../models/Department.js");
const { default: Project } = await import("../models/Project.js");
const { default: Faculty } = await import("../models/Faculty.js");

async function run() {
  await connect();

  const dept = await Department.findOne({
    $or: [{ code: "CSE" }, { name: /CSE/i }, { name: /Computer\s*Science/i }],
  }).exec();
  if (!dept) {
    console.error(
      "CSE Department not found. Ensure a Department with code or name 'CSE' exists."
    );
    process.exit(1);
  }

  // Projects extracted from the user's input
  const projects = [
    {
      title:
        "Power and Energy Aware Secure Routing Protocol in Wireless Sensor Networks",
      principalInvestigator: "Prof K. Shyamala",
      fundingAgency: "SERB-DST",
      amount: 26.39,
      amountCurrency: "Lakh",
      startYear: 2018,
      endYear: 2021,
      description:
        "Power and Energy Aware Secure Routing Protocol in Wireless Sensor Networks",
    },
    {
      title: "Secure Routing in Mobile Adhoc Networks",
      principalInvestigator: "Mr. L.K. Suresh Kumar",
      fundingAgency: "UGC",
      amount: 3.8,
      amountCurrency: "Lakh",
      description: "Secure Routing in Mobile Adhoc Networks",
    },
    {
      title:
        "Impact of Machine Learning and Term Weighting approaches on short documents for Text Mining",
      principalInvestigator: "Dr. V. B. Narsimha",
      fundingAgency: "UGC",
      amount: 1.4,
      amountCurrency: "Lakh",
    },
    {
      title:
        "FOL based Intelligent Natural Language Interface to Knowledge Base",
      principalInvestigator: "Dr. B. Sujatha",
      fundingAgency: "UGC",
      amount: 2.01,
      amountCurrency: "Lakh",
    },
    {
      title:
        "A Security Framework for SaaS Services in Cloud using SQUARE methodology",
      principalInvestigator: "Mrs. E. Pragnavi",
      fundingAgency: "UGC",
      amount: 1.9,
      amountCurrency: "Lakh",
    },
    {
      title:
        "Building an adaptive resource provisioning framework for applications with multiple constraints in Cloud environments",
      principalInvestigator: "Prof S. Ramachandram",
      fundingAgency: "UGC",
      amount: 6.04,
      amountCurrency: "Lakh",
      startYear: 2013,
      endYear: 2016,
    },
    {
      title: "Security in mobile ad-hoc networks",
      principalInvestigator: "Mr L. K. Suresh Kumar",
      fundingAgency: "UGC",
      amount: 0,
      amountCurrency: "Lakh",
      startYear: 2014,
      endYear: 2017,
    },
    {
      title:
        "Parallel implementation of minimum spanning tree for large graphs on GPU",
      principalInvestigator: "Dr K. Shyamala",
      fundingAgency: "TEQIP-II",
      amount: 1.0,
      amountCurrency: "Lakh",
      startYear: 2015,
      endYear: 2016,
    },
    {
      title:
        "Implementing Energy Management using Software Defined Networks for Cloud environment",
      principalInvestigator: "Dr. P V Sudha",
      fundingAgency: "TEQIP-II",
      amount: 1.0,
      amountCurrency: "Lakh",
      startYear: 2015,
      endYear: 2016,
    },
    {
      title: "Creating a social network dataset excluding bots contribution",
      principalInvestigator: "Dr. A. Hameed",
      fundingAgency: "TEQIP-II",
      amount: 1.0,
      amountCurrency: "Lakh",
      startYear: 2015,
      endYear: 2016,
    },
  ];

  const created = [];
  for (const p of projects) {
    // try to find PI in Faculty collection
    let piRef = null;
    if (p.principalInvestigator) {
      const name = p.principalInvestigator
        .replace(/Prof\.?\s*/i, "")
        .replace(/Dr\.?\s*/i, "")
        .trim();
      const f = await Faculty.findOne({
        name: new RegExp(name.split(" ")[0], "i"),
      }).exec();
      if (f) piRef = f._id;
    }

    const existing = await Project.findOne({ title: p.title }).exec();
    if (existing) {
      created.push(existing);
      continue;
    }

    const doc = new Project({
      ...p,
      principalInvestigatorRef: piRef,
      department: dept._id,
    });
    await doc.save();
    created.push(doc);
    // add to department.projects if not present
    dept.projects = dept.projects || [];
    if (!dept.projects.find((id) => id.toString() === doc._id.toString())) {
      dept.projects.push(doc._id);
    }
  }

  await dept.save();

  console.log(
    `Inserted/verified ${created.length} projects and linked to department '${dept.name}'.`
  );
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
