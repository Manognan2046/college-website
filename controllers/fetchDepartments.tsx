// import dbConnect from "@/lib/dbConnect";
// import departmentModel from "@/models/departmentModel";
// import mongoose from "mongoose";
// import React from 'react'

// const fetchDepartments = async () => {
//     const dbConnection = await dbConnect()

//     //db not connected
//     if(!dbConnection){
//         return []
//     }

//     const departments = departmentModel.find({})

//     const departmentsArray = (await departments).map((dep)=>({
//         departmentId : dep.departmentId,
//         departmentBannerUrl : dep.departmentBannerUrl,
//         departmentImageUrl : dep.departmentImageUrl,
//         departmentDetails : dep.departmentDetails
//     }))

//     return departmentsArray
// }

// export default fetchDepartments