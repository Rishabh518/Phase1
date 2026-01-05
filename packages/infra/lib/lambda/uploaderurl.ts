import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";


const s3client = new S3Client({ region: 'us-east-1' });

export const handler=async(event:any)=>{
    const bucketname = process.env.BUCKET_NAME
     if (!bucketname) throw new Error('BUCKET_NAME environment variable is missing');

    const body = event.body ? JSON.parse(event.body) : {};
    const {foldername} = body
    console.log(foldername)

    const cmd = new PutObjectCommand({
        Bucket:bucketname,
        Key:foldername,
        ContentType:'application/octet-stream'
    })

    const url = await getSignedUrl(s3client,cmd,{expiresIn:3600})
    console.log("We have recieved the url ---",url)

    return{
    statusCode:200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': '*',
      'Access-Control-Allow-Methods': 'POST,OPTIONS',
    },
    body:JSON.stringify({url})
   }
    






}