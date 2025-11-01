import mongoose from "mongoose";

const DepartmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    code: { type: String },
    description: { type: String },
    courses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
    faculty: [{ type: mongoose.Schema.Types.ObjectId, ref: "Faculty" }],
    projects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Project" }],
    publications: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Publication" },
    ],
    researchAreas: [{ type: mongoose.Schema.Types.ObjectId, ref: "Research" }],
    publications: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Publication" },
    ],
    programs: [
      {
        name: String,
        mode: String,
        startYear: Number,
        duration: String,
        intake: String,
      },
    ],
    placements: [
      {
        company: String,
        packageLpa: String,
        placedCount: Number,
      },
    ],
    placementsStats: {
      year: String,
      branchStats: [
        {
          branch: String,
          totalStrength: Number,
          notPlaced: Number,
          percentPlaced: Number,
          singleJobs: Number,
          twoJobs: Number,
          threeJobs: Number,
          fourJobs: Number,
          internship: Number,
          overallOffersReceived: Number,
          avgCtc: Number,
        },
      ],
    },
    jobTypeStats: {
      year: String,
      branchStats: [
        {
          branch: String,
          totalStrength: Number,
          percentPlaced: Number,
          singleJobs: Number,
          singleJobSoftware: Number,
          singleJobSoftwarePercent: Number,
          overallOffersReceived: Number,
        },
      ],
    },
    peos: {
      ug: [String],
      pg: [String],
    },
    library: {
      totalVolumes: Number,
      referenceBooks: Number,
      acmJournals: Number,
      phdThesis: Number,
      meProjectReports: Number,
      beProjectReports: Number,
      journals: Number,
    },
    infrastructure: {
      servers: [
        {
          slot: Number,
          configuration: String,
          makeModel: String,
          qty: Number,
          osAndSoftware: String,
        },
      ],
      labs: [
        {
          name: String,
          make: String,
          qty: Number,
          osList: [String],
          description: String,
          software: [String],
          hardware: [String],
          kits: [
            {
              name: String,
              qty: Number,
            },
          ],
        },
      ],
      network: {
        lanDescription: String,
        wifiCost: String,
        campusEthernet: String,
      },
      softwareSummary: [String],
    },
    syllabi: [
      {
        title: String,
        year: String,
        note: String,
      },
    ],
    research: {
      areas: [String],
      resources: [String],
    },
  },
  { timestamps: true }
);

const Department =
  mongoose.models.Department || mongoose.model("Department", DepartmentSchema);

export default Department;
