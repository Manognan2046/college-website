import dotenv from "dotenv";
// prefer .env if present
dotenv.config({ path: ".env" });

// dynamic import so dotenv runs first
const { default: connect } = await import("../lib/mongoose.js");
const { default: Department } = await import("../models/Department.js");

async function run() {
  await connect();

  const dept = await Department.findOne({
    $or: [{ code: "cse" }, { name: /CSE/i }],
  }).exec();
  if (!dept) {
    console.error(
      "CSE Department not found. Please ensure a Department with code or name 'CSE' exists."
    );
    process.exit(1);
  }

  dept.programs = [
    {
      name: "B.E (CSE)",
      mode: "Full-time",
      startYear: 1985,
      duration: "4 years",
      intake: "60",
    },
    {
      name: "B.E (AI & ML)",
      mode: "Full-time",
      startYear: 2021,
      duration: "4 years",
      intake: "60",
    },
    {
      name: "M.Tech (CSE)",
      mode: "Full-time",
      startYear: 1981,
      duration: "2 years",
      intake: "20",
    },
    {
      name: "M.Tech (CSE)",
      mode: "Part-time",
      startYear: 1991,
      duration: "3 years",
      intake: "30",
    },
    {
      name: "MCA",
      mode: "Full-time",
      startYear: 1990,
      duration: "3 years",
      intake: "60",
    },
    {
      name: "Ph.D (CSE)",
      mode: "Full-time",
      startYear: 1987,
      duration: "-",
      intake: "-",
    },
    {
      name: "M.Tech (AI & ML)",
      mode: "Full-time",
      startYear: 2013,
      duration: "2 years",
      intake: "18",
    },
    {
      name: "M.Tech (Cyber Security)",
      mode: "Full-time",
      startYear: 2023,
      duration: "2 years",
      intake: "15",
    },
  ];

  // Build placements, combining duplicates where reasonable
  const rawPlacements = [
    ["Pal Tech", "6 lakhs", 3],
    ["Accenture", "4.6 lakhs", 2],
    ["Deloitte Consulting India Pvt. Ltd.", "7.6 lakhs", 3],
    ["Eastmane", "5 lakhs", 5],
    ["Digitalinterakt", "7 lakhs", 5],
    ["OSI Digital Pvt Ltd", "7 lakhs", 3],
    ["Opt Culture", "7 lakhs", 1],
    ["Darwinbox Digital Solutions", "16.3 lakhs", 2],
    ["Magnaquest", "5 lakhs", 1],
    ["Zessta", "5 lakhs", 1],
    ["omnicloudconsulting.com", "5 lakhs", 5],
    ["ABB", "8.5 lakhs", 2],
    ["Unistring Tech Solutions", "5 lakhs", 2],
    ["Movidu", "7 lakhs", 2],
    ["K&S Partners | Intellectual Property Attorneys", "6 lakhs", 1],
    ["Tejas Network Ltd", "10 lakhs", 2],
    ["ctrIS", "4 lakhs", 3],
    ["icsglobal", "6.25 lakhs", 3],
    ["DeltaX", "7 lakhs", 1],
    ["Hackett", "10 lakhs", null],
  ];

  dept.placements = rawPlacements.map(([company, pkg, count]) => ({
    company,
    packageLpa: pkg,
    placedCount: count,
  }));

  dept.peos = {
    ug: [
      "PEO-1:To provide the necessary background in Basic Sciences and Humanities to build creative Engineering solutions.",
      "PEO-2:To train students to acquire problem solving skills in the three major areas of Computer Science and Engineering, namely, Systems, Theory and Applications in order to pursue higher studies and to be successful in their career.",
      "PEO-3:To expose the students to industry practices for building practical applications using software tools and programming languages.",
      "PEO-4:To provide students with soft skills, managerial skills, high standards of ethics, and life-long learning capabilities.",
    ],
    pg: [
      "PEO-1: To impart concept-based theoretical knowledge and to develop problem solving skills.",
      "PEO-2: To understand the techniques, approaches and its application for design and usage of tools through illustration of Case Studies and simulations.",
      "PEO-3: To empower critical thinking to enable innovative research in core and multidisciplinary areas and involve in lifelong learning process to solve real world engineering problems.",
    ],
  };

  // Library facility details
  dept.library = {
    totalVolumes: 7633,
    referenceBooks: 1500,
    acmJournals: 200,
    phdThesis: 19,
    meProjectReports: 200,
    beProjectReports: 125,
    journals: 200,
  };

  // Infrastructure / computing resources
  dept.infrastructure = {
    servers: [
      {
        slot: 1,
        configuration:
          "Intel Xeon E5-2420,@ 1.90 GHz Processor ,16GB RAM, 2x300GB 6G SAS HDD,SMART ARAY with 1GB FBWC 460W HOTPLUG AC POWER SUPPLY",
        makeModel: "HP Proliant DL380 GEN8",
        qty: 1,
        osAndSoftware: "CentOS 8.10, FTP",
      },
      {
        slot: 2,
        configuration:
          "Intel Xeon E5-2420 @ 1.90 GHz Processor,16GB RAM, 3x300GB 6G SAS HDD SMART ARAY with 1GB FBWC 460W",
        makeModel: "HP Proliant DL380 GEN8",
        qty: 2,
        osAndSoftware:
          "OL 8.10/Alma Linux 8.8, Python 3.9, Jupyter Notebook 7.1, DHCP, FTP",
      },
      {
        slot: 3,
        configuration:
          "Intel Xeon E5-2640 @ 2.00 GHz x 2 Processor,128 GB RAM, 4x600GB 6G SAS HDD SMART ARAY with 1GB FBWC 750W",
        makeModel: "HP Proliant DL380 GEN8",
        qty: 1,
        osAndSoftware: "Oracle Database 12C",
      },
      {
        slot: 4,
        configuration:
          "Intel Xeon E5-2640 @ 2.00 GHz x 2 Processor 16GB RAM , 4x300GB 6G SAS HDD SMART ARAY with 1GB FBWC 460W",
        makeModel: "HP Proliant DL380 GEN8",
        qty: 1,
        osAndSoftware: "CentOS 7, Oracle Database 12C Std Edition",
      },
      {
        slot: 5,
        configuration:
          "Intel Xeon E5-2640 @ 2.00 GHz Processor,16GB RAM , 4x300GB 6G SAS HDD SMART ARAY with 1GB FBWC 460W",
        makeModel: "HP Proliant DL380 GEN8",
        qty: 1,
        osAndSoftware:
          "CentOS 8 Stream, Python 3.9, Jupyter Notebook 7.1, Apache 2.0 Web Server",
      },
      {
        slot: 6,
        configuration:
          "Intel Xeon E3-1280 @ 3.10 GHz Processor 8GB RAM, 4x300 GB 6G SAS HDD",
        makeModel: "HP Proliant ML110 GEN7",
        qty: 2,
        osAndSoftware: "Scientific Linux 6.10/OL 6.10, Apache 2.0 Web Server",
      },
      {
        slot: 7,
        configuration:
          "Intel Xeon E5-2600 @ 3.5 GHz Processor 32 GB RAM , 5x600GB 6G SAS HDD SMART ARAY, Intel Xeon Phi Coprocessor 7120p",
        makeModel: "HP Proliant DL380 GEN9",
        qty: 2,
        osAndSoftware: "Windows 2012 Server / CentOS 7.2 LAMP Stack",
      },
      {
        slot: 8,
        configuration:
          "Intel Xeon E5-2600 @ 3.5 GHz Processor 32 GB RAM , 3x600 GB 6G SAS HDD SMART ARAY",
        makeModel: "HP Proliant DL380 GEN9",
        qty: 3,
        osAndSoftware:
          "VMware ESXi 7, VMware vCenter 7, VSphere 7, VMware VCloud Suite 2017, Veeam Backup",
      },
      {
        slot: 9,
        configuration:
          "Intel Xeon Gold- 6130 @ 2.10 GHz Processor , 128 GB RAM, 4x600GB SAS HDD",
        makeModel: "Tyrone AD400TR-28",
        qty: 1,
        osAndSoftware:
          "CentOS Stream 9, Python 3.9, Jupyter Notebook 7.1, LAMP Stack, R-Studio 4.3",
      },
      {
        slot: 10,
        configuration:
          "Intel Xeon Gold- 5215 @ 2.50 GHz Processor , 256 GB RAM, 3x1TB SSD HDD",
        makeModel: "Dell EMC PowerEdge R940",
        qty: 1,
        osAndSoftware:
          "CentOS Stream 9, Python 3.9, R-Studio 4.3, Jupyter Notebook 7.1",
      },
    ],
    labs: [
      {
        name: "Software Labs",
        make: "HP & Dell",
        qty: 223,
        osList: ["Linux Mint", "Ubuntu", "Kali Linux", "Windows"],
      },
      {
        name: "Cyber Security Lab",
        make: "Dell",
        qty: 29,
        osList: ["Ubuntu", "Kali Linux"],
      },
    ],
    network: {
      lanDescription:
        "9 servers and 239 nodes connected on a high-speed LAN spread over seven labs",
      wifiCost: "Rs.12.00 Lakhs",
      campusEthernet: "1GB Ethernet",
    },
    softwareSummary: [
      "Operating Systems: Linux, MSDN",
      "Databases: Oracle & MySQL",
      "Compilers: GCC, Java, Python",
      "Packages: Jupyter Notebook, Umberallo, Scilab, Webserver, VMware, SPSS Modular",
      "Anti Virus: 360 Total Security",
    ],
  };

  // Placements statistics for 2023-24
  dept.placementsStats = {
    year: "2023-24",
    branchStats: [
      {
        branch: "BE/CSE",
        totalStrength: 87,
        notPlaced: 31,
        percentPlaced: 63.0,
        singleJobs: 50,
        twoJobs: 4,
        threeJobs: 1,
        fourJobs: 8,
        internship: 28,
        overallOffersReceived: 55,
        avgCtc: 614900,
      },
    ],
  };

  // Job type placements statistics for 2023-24
  dept.jobTypeStats = {
    year: "2023-24",
    branchStats: [
      {
        branch: "BE/CSE",
        totalStrength: 87,
        percentPlaced: 63.0,
        singleJobs: 50,
        singleJobSoftware: 35,
        singleJobSoftwarePercent: 70.0,
        overallOffersReceived: 55,
      },
    ],
  };

  await dept.save();
  console.log(
    `Updated department '${dept.name}' with programs (${dept.programs.length}), placements (${dept.placements.length}) and PEOs.`
  );
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
