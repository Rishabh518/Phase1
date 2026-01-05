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

// packages/infra/lib/lambda/getdbdata.ts
var getdbdata_exports = {};
__export(getdbdata_exports, {
  handler: () => handler
});
module.exports = __toCommonJS(getdbdata_exports);
var import_client_dynamodb = require("@aws-sdk/client-dynamodb");
var db = new import_client_dynamodb.DynamoDBClient({});
var handler = async (event) => {
  console.log("Event:", JSON.stringify(event, null, 2));
  try {
    const claims = event.requestContext?.authorizer?.claims;
    if (!claims) {
      return {
        statusCode: 401,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Headers": "*",
          "Access-Control-Allow-Methods": "*"
        },
        body: JSON.stringify({ error: "Unauthorized" })
      };
    }
    const sub = claims.sub;
    console.log("usersub -----> ", sub);
    const cmd = new import_client_dynamodb.QueryCommand({
      TableName: process.env.TABLE_NAME,
      KeyConditionExpression: "usersub= :u",
      ExpressionAttributeValues: {
        ":u": { S: sub }
      }
    });
    const result = await db.send(cmd);
    const files = result.Items?.map((item) => ({
      objectid: item.objectid.S,
      filename: item.filename.S,
      filesize: Number(item.filesize.S),
      status: item.status.S,
      filetype: item.filetype.S,
      timetaken: item.timetaken.S,
      etag: item.etag?.S,
      storageclass: item.storageclass?.S,
      timestamp: item.timestamp?.S
    })) || [];
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "*",
        "Access-Control-Allow-Methods": "*"
      },
      body: JSON.stringify({ files })
    };
  } catch (error) {
    console.log(error);
    return {
      statusCode: 500,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "*",
        "Access-Control-Allow-Methods": "*"
      },
      body: JSON.stringify({ error: "Internal server error" })
    };
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  handler
});
