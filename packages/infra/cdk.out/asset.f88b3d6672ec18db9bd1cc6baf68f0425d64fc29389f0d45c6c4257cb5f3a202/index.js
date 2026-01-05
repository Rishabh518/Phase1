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
  try {
    const claims = event.requestContext.authorizer.claims;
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
    const items = result.Items || [];
    console.log("items", items);
    let totalstorage = 0;
    let successcount = 0;
    let failedcount = 0;
    let totaluploadtime = 0;
    for (const i of items) {
      const status = i.status?.S;
      const filesize = Number(i.filesize.N || 0);
      const timetaken = Number(i.timetaken.N || 0);
      if (status === "Success") {
        successcount++;
        totalstorage += filesize;
        if (timetaken > 0) {
          totaluploadtime += timetaken;
        }
      } else {
        failedcount++;
      }
    }
    const avergatime = successcount > 0 ? totaluploadtime / successcount : 0;
    console.log("totalstorage", totalstorage);
    console.log("successcount", successcount);
    console.log("failedcount", failedcount);
    console.log("avergatime", avergatime);
    console.log("totaluploadtime", totaluploadtime);
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "*",
        "Access-Control-Allow-Methods": "*"
      },
      body: JSON.stringify({
        totalfiles: items.length,
        stoarge: totalstorage,
        sucesscount: successcount,
        failedcount,
        avergatime,
        totaluploadtime
      })
    };
  } catch (error) {
    console.log(error);
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  handler
});
