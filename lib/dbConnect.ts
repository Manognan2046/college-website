'use server';
import {MongoClient} from 'mongodb'

const MONGODB_URI = process.env.MONGODB_URI

if(!MONGODB_URI){
  throw new Error('MONGODB URI NOT FOUND')
}

const client = new MongoClient(MONGODB_URI)

if(!client){throw new Error('Client Error')}

export default async function getDb(dbName) {
  try{
      await client.connect()
      console.log('Database connection success')
      return await client.db(dbName)
  }catch(err){
      console.log('Data base connection failed')
  }
}