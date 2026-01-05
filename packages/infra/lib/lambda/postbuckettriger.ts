import { DynamoDBClient, UpdateItemCommand } from "@aws-sdk/client-dynamodb";

const db = new DynamoDBClient({});

export const handler=async(event:any)=>{
    try{
    
    const rec = event.Records[0];
    const bucketname = rec.s3.bucketName;
    const key = decodeURIComponent(rec.s3.object.key);

    console.log(rec)


    const [usersub,objectid]= key.split('/');

    console.log(usersub);
    console.log(objectid);

    const etag = rec.s3.object.eTag;
    const localip = rec.requestParameters.sourceIPAddress;
    const timest = rec.eventTime;
    const storageclass = rec.s3.object.storageClass || "STANDARD";

    console.log('etag->',etag,"localip -> ",localip,"Timestamp->",timest,'Storage class-> ',storageclass);


    const cmd = new UpdateItemCommand({
        TableName:process.env.TABLE_NAME,
        Key:{
            usersub:{S:usersub},
            objectid:{S:objectid}
        },
        UpdateExpression:"set etag=:etag,localip =:localip,storageclass=:storageclass,#ts=:timest",
        ExpressionAttributeNames: {
             "#ts": "timestamp"
        },
        ExpressionAttributeValues:{
            ":etag":{S:etag},
            ":localip":{S:localip},
            ":storageclass":{S:storageclass},
            ":timest":{S:timest}
        }

    });

    await db.send(cmd)

    return { statusCode: 200, body: "OK" };

    }catch(err){
        console.error("Error processing S3 event:", err);
        return { statusCode: 500, body: "Error" };
    }


}