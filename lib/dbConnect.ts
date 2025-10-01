import departmentId from '@/app/academics/departments/[departmentId]/page'
import {MongoClient} from 'mongodb'

const MONGODB_URI = process.env.MONGODB_URI

if(!MONGODB_URI){
  throw new Error('MONGODB URI NOT FOUND')
}

const client = new MongoClient(MONGODB_URI)

async function getDb(dbName:string) {
  try{
      const connection = await client.connect()
      return connection.db(dbName)
  }catch(err){
      console.log('Data base connection failed')
  }
}

export default async function getCollection(collectionName:string) {
  try{
    const mydb = await getDb('College-Website')
    if(mydb){return mydb.collection(collectionName)}
    return null;
  }catch(err){
    console.log('Error in fetching collections')
  }
}