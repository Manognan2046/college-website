// import React from 'react'
// import mongoose from 'mongoose'
// import departmentModel from '@/models/departmentModel'
// import dbConnect from '@/lib/dbConnect'

// const insertDepartment = async () => {
//     const departmentId = 'Computer-Science'
//     const departmentBannerUrl = 'https://th.bing.com/th/id/OIP.GNtzkyyl_m3_2hDWSBzVyAHaCc?w=287&h=115&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'
//     const departmentImageUrl = 'https://th.bing.com/th/id/OIP.GNtzkyyl_m3_2hDWSBzVyAHaCc?w=287&h=115&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'
//     const departmentDetails = 'This is Cse Department'

//     try{
//         await dbConnect()

//         departmentModel.create({
//             departmentId:departmentId,
//             departmentBannerUrl:departmentBannerUrl,
//             departmentImageUrl:departmentImageUrl,
//             departmentDetails:departmentDetails
//         })


//     }catch(err){
//         console.log('Insertion failed')
//     }
// }

// export default insertDepartment