import { DynamoDBClient, PutItemCommand, UpdateItemCommand } from "@aws-sdk/client-dynamodb";


const db = new DynamoDBClient()

export const handler = async (event:any)=>{
    console.log("DB Uploader Lambda Invoked");

    const tablename = process.env.TABLE_NAME;

    const body = event.body?JSON.parse(event.body) : {};

    const {objectid,usersub,filename,filesize,filetype,status,timetaken,updateonly} = body
    

   
    if (!tablename) {
        throw new Error("TABLE_NAME environment variable is missing");
    }

    try {

        if(updateonly===true){
            const cmd = new UpdateItemCommand({
                TableName:tablename,
                Key:{
                    usersub:{S:usersub},
                    objectid:{S:objectid}
                },
                UpdateExpression:`
                SET
                #status = :status,
                timetaken=:timetaken
                `,
                ExpressionAttributeNames:{
                    "#status":"status"
                },
                ExpressionAttributeValues:{
                    ":status":{S:status},
                    ":timetaken":{N:timetaken}
                }
            });

            await db.send(cmd);
            return {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "*",
                "Access-Control-Allow-Methods": "*"
            },
            body: JSON.stringify({ message: "Item updated successfully" }),
      };

    }


        const cmd = new PutItemCommand({
            TableName:tablename,
            Item:{
                usersub:{S:usersub},
                objectid:{S:objectid},
                filename:{S:filename},
                filesize:{N:filesize.toString()},
                timetaken:{N:timetaken.toString()},
                filetype:{S:filetype},
                status:{S:status}
            }
        });
        await db.send(cmd);
        return {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "*",
                "Access-Control-Allow-Methods": "*"
            },
            body: JSON.stringify({ message: "Item stored successfully" })
        };
    } catch (error) {
        console.log(error)
    }
    return {
    statusCode: 200,
    headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "*",
        "Access-Control-Allow-Methods": "*"
    },
    body: JSON.stringify({ message: "success", input: event })
};
}