"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// packages/infra/lib/lambda/postbuckettriger.ts
var postbuckettriger_exports = {};
__export(postbuckettriger_exports, {
  handler: () => handler
});
module.exports = __toCommonJS(postbuckettriger_exports);
var import_client_dynamodb = require("@aws-sdk/client-dynamodb");
var db = new import_client_dynamodb.DynamoDBClient({});
var handler = async (event) => {
  try {
    const rec = event.Records[0];
    const bucketname = rec.s3.bucketName;
    const key = decodeURIComponent(rec.s3.object.key);
    console.log(rec);
    const [usersub, objectid] = key.split("/");
    console.log(usersub);
    console.log(objectid);
    const etag = rec.s3.object.eTag;
    const localip = rec.requestParameters.sourceIPAddress;
    const timest = rec.eventTime;
    const storageclass = rec.s3.object.storageClass || "STANDARD";
    console.log("etag->", etag, "localip -> ", localip, "Timestamp->", timest, "Storage class-> ", storageclass);
    const cmd = new import_client_dynamodb.UpdateItemCommand({
      TableName: process.env.TABLE_NAME,
      Key: {
        usersub: { S: usersub },
        objectid: { S: objectid }
      },
      UpdateExpression: "set etag=:etag,localip =:localip,storageclass=:storageclass,timestamp=:timestamp",
      ExpressionAttributeNames: {
        "#ts": "timestamp"
      },
      ExpressionAttributeValues: {
        ":etag": { S: etag },
        ":localip": { S: localip },
        ":storageclass": { S: storageclass },
        ":timest": { S: timest }
      }
    });
    await db.send(cmd);
    return { statusCode: 200, body: "OK" };
  } catch (err) {
    console.error("Error processing S3 event:", err);
    return { statusCode: 500, body: "Error" };
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  handler
});
