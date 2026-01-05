import { QueryCommand,DynamoDBClient } from "@aws-sdk/client-dynamodb";

const db = new DynamoDBClient({});

export const handler = async(event:any)=>{

    try {
        const claims = event.requestContext.authorizer.claims;
        const sub = claims.sub;
        console.log('usersub -----> ',sub);


        const cmd = new QueryCommand({
            TableName:process.env.TABLE_NAME,
            KeyConditionExpression:"usersub= :u",
            ExpressionAttributeValues:{
                ":u":{S:sub}
            }
        })

        const result = await db.send(cmd);
        const items =result.Items ||[];
        console.log('items',items)
        
        let totalstorage =0;
        let successcount =0;
        let failedcount =0;
        let totaluploadtime =0;

        for (const i of items){
            const status = i.status?.S;
            const filesize = Number(i.filesize.N || 0);
            const timetaken = Number(i.timetaken.N || 0);

            if(status==="Success"){
                successcount++;
                totalstorage += filesize;
                if (timetaken > 0) {
                totaluploadtime += timetaken;
                }
            }
            else{
                failedcount++;
            }

        }

        const avergatime = successcount > 0 ? totaluploadtime/successcount : 0;

        console.log('totalstorage',totalstorage)
        console.log('successcount',successcount)
        console.log('failedcount',failedcount)
        console.log('avergatime',avergatime)
        console.log('totaluploadtime', totaluploadtime)



    return {
      statusCode: 200,
      headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "*",
                "Access-Control-Allow-Methods": "*"
            },
      body: JSON.stringify({ 
        stoarge : totalstorage,
        sucesscount : successcount,
        failedcount: failedcount,
        avergatime : avergatime,
        totaluploadtime : totaluploadtime
       }),
    };
  } catch (error) {
        console.log(error);
    }

}