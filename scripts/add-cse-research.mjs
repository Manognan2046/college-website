import dotenv from "dotenv";
// load .env.local like Next.js (prefer .env.local)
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

  const areas = [
    "Artificial Intelligence",
    "Computer Graphics",
    "Computer Networks",
    "Cloud Computing",
    "Distributed Systems",
    "Fault Tolerant Systems",
  ];

  const resources = [
    "Research Areas",
    "Labs",
    "Projects",
    "Publications",
    "Patents",
    "Alumni",
    "Almanac",
  ];

  // Lab details provided by user
  const labs = [
    {
      name: "Research and Development Lab",
      make: "Hewlett Packard (HP)",
      qty: 15,
      osList: ["Centos 5.11", "Windows 7"],
      description:
        "Research & Development Lab with software and tools for simulations, modelling and data analysis.",
      software: [
        "Java 1.7",
        "Turbo C/C++ 4.5",
        "Matlab 8.0",
        "NS-3",
        "Microsoft Office 2007",
        "OpenOffice 3.1",
        "LaTeX 3.5",
        "IBM SPSS Modeler 15.0",
        "IBM SPSS Statistics 22.0",
        "Hadoop 2.6",
        "Scilab 5.5",
        "Adobe Acrobat Reader 9",
      ],
      hardware: ["CISCO switches"],
    },
    {
      name: "Embedded Systems Lab",
      make: "Hewlett Packard (HP)",
      qty: 20,
      osList: ["Windows 7", "Redhat Linux"],
      description:
        "Embedded systems lab with microcontroller and FPGA development kits.",
      software: [
        "Java 1.7",
        "Turbo C/C++ 4.5",
        "MS-Office",
        "SPJ Compiler",
        "Xilinx tools",
        "Keil",
        "Icarus Verilog",
        "LaTeX",
      ],
      hardware: ["LED Monitors", "CISCO switches"],
      kits: [
        { name: "8085 Based Micro-processor Kits", qty: 20 },
        { name: "8051 Based Micro-controller Kits", qty: 30 },
        { name: "FPGA", qty: 20 },
        { name: "ARM Kits", qty: 20 },
        { name: "Zedboards", qty: 2 },
      ],
    },
    {
      name: "Cloud Computing Lab",
      make: "VMware / RHEL Virtual",
      qty: 1,
      osList: ["RHEL (virtual datacenters)", "VMware vSphere/vCenter"],
      description:
        "Cloud computing lab with VMware vCloud Suite and RHEL virtual datacenter licenses / infrastructure.",
      software: [
        "VMware vCloud Suite",
        "VMware vCenter Server",
        "Red Hat Enterprise Linux for Virtual Datacenters",
      ],
    },
  ];

  // Merge without duplicating
  dept.research = dept.research || { areas: [], resources: [] };

  dept.infrastructure = dept.infrastructure || {
    servers: [],
    labs: [],
    network: {},
    softwareSummary: [],
  };

  for (const a of areas) {
    if (!dept.research.areas.includes(a)) dept.research.areas.push(a);
  }
  for (const r of resources) {
    if (!dept.research.resources.includes(r)) dept.research.resources.push(r);
  }

  // Merge lab entries into infrastructure.labs without duplicates (by name)
  for (const lab of labs) {
    const existing = (dept.infrastructure.labs || []).find(
      (l) => l.name && l.name.toLowerCase() === lab.name.toLowerCase()
    );
    if (existing) {
      // update basic fields if missing
      existing.make = existing.make || lab.make;
      existing.qty = existing.qty || lab.qty;
      existing.osList = Array.from(
        new Set([...(existing.osList || []), ...(lab.osList || [])])
      );
      existing.description = existing.description || lab.description;
      existing.software = Array.from(
        new Set([...(existing.software || []), ...(lab.software || [])])
      );
      existing.hardware = Array.from(
        new Set([...(existing.hardware || []), ...(lab.hardware || [])])
      );
      if (lab.kits && lab.kits.length) {
        existing.kits = existing.kits || [];
        for (const kit of lab.kits) {
          const exKit = existing.kits.find((k) => k.name === kit.name);
          if (exKit) exKit.qty = exKit.qty || kit.qty;
          else existing.kits.push(kit);
        }
      }
    } else {
      dept.infrastructure.labs.push(lab);
    }
  }

  // Add software items into softwareSummary too (avoid duplicates)
  for (const lab of labs) {
    if (lab.software && lab.software.length) {
      dept.infrastructure.softwareSummary =
        dept.infrastructure.softwareSummary || [];
      for (const s of lab.software) {
        if (!dept.infrastructure.softwareSummary.includes(s))
          dept.infrastructure.softwareSummary.push(s);
      }
    }
  }

  await dept.save();
  console.log(
    `Updated department '${dept.name}' with ${dept.research.areas.length} research areas and ${dept.research.resources.length} research resources.`
  );
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
