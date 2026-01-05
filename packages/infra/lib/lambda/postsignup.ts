import { S3 } from "aws-sdk";

const s3 = new S3()

export const handler=async(event:any)=>{

    const bucketname = process.env.BUCKET_NAME
    if (!bucketname) {
    throw new Error("BUCKET_NAME environment variable is missing");
  }

  const usersub = event.request.userAttributes["sub"]; 
  console.log(usersub)

  const foldername = `${usersub}/`

  try{
    await s3.putObject({
        Bucket:bucketname,
        Key:foldername
    }).promise()
  }catch(err){
    console.log(err)
  }
  return event
}