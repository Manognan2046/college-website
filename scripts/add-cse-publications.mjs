import dotenv from "dotenv";
// prefer .env
dotenv.config({ path: ".env" });

const { default: connect } = await import("../lib/mongoose.js");
const { default: Department } = await import("../models/Department.js");
const { default: Publication } = await import("../models/Publication.js");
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

  // SCOPUS list (2017-2021) provided by user
  const pubs = [
    {
      title:
        "Secure Encrypted Word Proximity Retrieval Framework for Outsourced Relational Database Backed Applications",
      year: 2022,
      venue: "Springer",
      index: "Scopus",
    },
    {
      title:
        "Privacy Preserving Semantic-Aware Multi-keyword Ranked Dynamic Search Over Encrypted Data",
      year: 2021,
      venue: "Springer",
      index: "Scopus",
    },
    {
      title:
        "Stateless Key Management Scheme for Proxy-Based Encrypted Databases",
      year: 2021,
      venue: "Springer",
      index: "Scopus",
    },
    {
      title:
        "Decentralized Privacy-Preserving Framework for Health Care Record-Keeping Over Hyperledger Fabric",
      year: 2021,
      venue: "Springer",
      index: "Scopus",
    },
    {
      title:
        "Conjunctive Keyword Forward Secure Ranked Dynamic Searchable Encryption Over Outsourced Encrypted Data",
      year: 2021,
      venue: "Springer",
      index: "Scopus",
    },
    {
      title:
        "A compact analytical survey on task scheduling in cloud computing environment",
      year: 2021,
      venue: "IJETT",
      index: "Scopus",
    },
    {
      title:
        "Cryptographic key management scheme for supporting multi-user SQL queries over encrypted databases",
      year: 2020,
      venue: "InderScience",
      index: "Scopus",
    },
    {
      title:
        "A secure, fast insert and efficient search order preserving encryption scheme for outsourced databases",
      year: 2019,
      venue: "InderScience",
      index: "Scopus",
    },
    {
      title:
        "Fuzzy-Based Integration of Security and Trust in Distributed Computing",
      year: 2019,
      venue: "Springer",
      index: "Scopus",
    },
    {
      title:
        "Privacy Preserving Dynamically Indexed Multi-Phrase Search over Encrypted Data",
      year: 2018,
      venue: "IEEE",
      index: "Scopus",
    },
    {
      title:
        "Usage of DHS and De-duplicating Encrypted Data using ABE & ECC for Secured Cloud Environment",
      year: 2018,
      venue: "IEEE",
      index: "Scopus",
    },
    {
      title:
        "A study on impact of untrustworthy and older recommendations over T-Grid computational model",
      year: 2018,
      venue: "Springer",
      index: "Scopus",
    },
    {
      title:
        "Parallel implementation of cryptographic algorithm: AES using OpenCL on GPUs",
      year: 2018,
      venue: "IEEE",
      index: "Scopus",
    },
    {
      title:
        "A survey on client side and server side approaches to secure web applications",
      year: 2017,
      venue: "IEEE",
      index: "Scopus",
    },
    {
      title:
        "Experimental results on multi-key searchable encryption technique with different elliptic curves and app designing",
      year: 2017,
      venue: "IJAIT",
      index: "Scopus",
    },
    {
      title:
        "A novel proximity based searchable encryption scheme using referential dissimilarity",
      year: 2017,
      venue: "IEEE",
      index: "Scopus",
    },
    {
      title:
        "Improving network lifetime in WSNs based on maximum residual energy",
      year: 2021,
      venue: "INCET",
      index: "Scopus",
    },
    {
      title:
        "Pulmonary CT Images Segmentation using CNN and UNet Models of Deep Learning",
      year: 2020,
      venue: "IEEE",
      index: "Scopus",
    },
    {
      title:
        "Analysis and implementation of a parallel computing cluster for solving computational problems in data analytics",
      year: 2020,
      venue: "ICCCS",
      index: "Scopus",
    },
    {
      title:
        "Energy efficient load balancing approach for multipath routing protocol in ad hoc network",
      year: 2019,
      venue: "ICACCP",
      index: "Scopus",
    },
    {
      title:
        "Comprehensive Review of Automatic Lung Segmentation Techniques on Pulmonary CT Images",
      year: 2019,
      venue: "ICISC",
      index: "Scopus",
    },
    {
      title:
        "Design and Implementation of ConvNet for Handwritten Digits Classification on Graphical Processing Unit",
      year: 2018,
      venue: "ICCSP",
      index: "Scopus",
    },
    {
      title:
        "Automatic Lung Segmentation on Thoracic CT Scans Using U-Net Convolutional Network",
      year: 2018,
      venue: "ICCSP",
      index: "Scopus",
    },
    {
      title:
        "Parallel implementation of cryptographic algorithm: AES using OpenCL on GPUs",
      year: 2018,
      venue: "ICISC",
      index: "Scopus",
    },
    {
      title:
        "Design and implementation of GPU-based matrix chain multiplication using C++AMP",
      year: 2017,
      venue: "ICECCT",
      index: "Scopus",
    },
    {
      title:
        "A Study of Automated Evaluation of Student's Examination Paper using Machine Learning Techniques",
      year: 2021,
      venue: "ICCCIS",
      index: "Scopus",
    },
    {
      title:
        "Feature Impact on Sentiment Extraction of TEnglish Code-Mixed Movie Tweets",
      year: 2021,
      venue: "SIST",
      index: "Scopus",
    },
    {
      title: "Heart Disease Prediction Using Extended KNN (E-KNN)",
      year: 2021,
      venue: "SIST",
      index: "Scopus",
    },
    {
      title: "Heart disease prediction using extended KNN(E-knn)",
      year: 2020,
      venue: "IJATCSE",
      index: "Scopus",
    },
    {
      title: "Sentiment Extraction from Bilingual Code Mixed Social Media Text",
      year: 2020,
      venue: "AISE",
      index: "Scopus",
    },
    {
      title:
        "Topical and trust based page ranking using automatic seed selection",
      year: 2017,
      venue: "IEEE",
      index: "Scopus",
    },
    {
      title:
        "A contextual deep clustering based intrusion detection method for cloud",
      year: 2019,
      venue: "IJAST",
      index: "Scopus",
    },
    {
      title:
        "Detection of intrusion using hybrid feature selection and flexible rule based machine learning",
      year: 2019,
      venue: "IJETT",
      index: "Scopus",
    },
    {
      title:
        "Analysis on Malware Issues in Online Social Networking Sites (SNS)",
      year: 2019,
      venue: "ICACCS",
      index: "Scopus",
    },
    {
      title:
        "Optimized key management scheme for sensor networks using genetic algorithm",
      year: 2019,
      venue: "Springer",
      index: "Scopus",
    },
    {
      title:
        "A review on application security management using web application security standards",
      year: 2019,
      venue: "AISC",
      index: "Scopus",
    },
    {
      title:
        "Survey on design challenges and analysis of service architecture of DRM",
      year: 2017,
      venue: "ICEI",
      index: "Scopus",
    },
    {
      title:
        "Prediction of epileptic seizure classification using third-order cumulants and sparse autoencoder",
      year: 2021,
      venue: "ITAIT",
      index: "Scopus",
    },
    {
      title:
        "Multi-Objective Feature Selection Method by Using ACO with PSO Algorithm for Breast Cancer Detection",
      year: 2021,
      venue: "IJIES",
      index: "Scopus",
    },
    {
      title:
        "Accurate and reliable detection of DDoS attacks based on ARIMA-SWGARCH model",
      year: 2021,
      venue: "IJICS",
      index: "Scopus",
    },
    {
      title:
        "Bat-Grey Wolf Optimizer and kernel mapping for automatic incremental clustering",
      year: 2020,
      venue: "IJMSSC",
      index: "Scopus",
    },
    {
      title:
        "An efficient cryptanalysis scheme for secure data storage system in cloud using optimal dual encryption algorithm",
      year: 2020,
      venue: "IJSOI",
      index: "Scopus",
    },
    {
      title:
        "Particle Grey Wolf Optimizer (PGWO) Algorithm and Semantic Word Processing for Automatic Text Clustering",
      year: 2019,
      venue: "IJUFKBS",
      index: "Scopus",
    },
    {
      title:
        "Design and implementation of a hacker detection scheme: A network security measure in heterogeneous WSN",
      year: 2019,
      venue: "Lecture Notes in Networks and Systems",
      index: "Scopus",
    },
    {
      title:
        "A secure and computational-efficient multicast key distribution for wireless networks",
      year: 2019,
      venue: "ICISC",
      index: "Scopus",
    },
    {
      title:
        "Approving Psycho-Neuro-Computer Systems to prevent (Systemic Vs Individualistic Perspective) Cybercrimes in Information Highway",
      year: 2018,
      venue: "ICCCS",
      index: "Scopus",
    },
    {
      title:
        "Estimating software reliability using ant colony optimization technique with salesman problem for software process",
      year: 2018,
      venue: "IJATCSE",
      index: "Scopus",
    },
    {
      title: "Attacker evidence system in WSN",
      year: 2018,
      venue: "CCIS",
      index: "Scopus",
    },
    {
      title: "Investigation on email text mining techniques and tools",
      year: 2018,
      venue: "IJMTT",
      index: "Scopus",
    },
    {
      title:
        "Automation of component selection process for designing of reusable components using drag and drop mechanism",
      year: 2017,
      venue: "ICISC",
      index: "Scopus",
    },
    {
      title: "Task-Scheduling Algorithms in Cloud Environment",
      year: 2017,
      venue: "Springer",
      index: "Scopus",
    },
  ];

  const created = [];
  for (const p of pubs) {
    const existing = await Publication.findOne({ title: p.title }).exec();
    if (existing) {
      created.push(existing);
      // link to department
      dept.publications = dept.publications || [];
      if (
        !dept.publications.find(
          (id) => id.toString() === existing._id.toString()
        )
      ) {
        dept.publications.push(existing._id);
      }
      continue;
    }

    // Attempt to match a faculty author by searching for known faculty last names present in title (best-effort)
    let facultyRefs = [];
    // not trying to parse authors from title; we will leave facultyRefs empty unless we can match common PI names
    // try to match Prof K Shyamala etc.
    const possiblePI = [
      "Shyamala",
      "Suresh",
      "Narsimha",
      "Sujatha",
      "Pragnavi",
      "Ramachandram",
      "Sudha",
      "Hameed",
    ];
    for (const token of possiblePI) {
      const f = await Faculty.findOne({ name: new RegExp(token, "i") }).exec();
      if (f) facultyRefs.push(f._id);
    }

    const doc = new Publication({
      ...p,
      facultyRefs,
      department: dept._id,
    });

    await doc.save();
    created.push(doc);
    dept.publications = dept.publications || [];
    dept.publications.push(doc._id);
  }

  await dept.save();
  console.log(
    `Inserted/verified ${created.length} publications and linked to department '${dept.name}'.`
  );
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
