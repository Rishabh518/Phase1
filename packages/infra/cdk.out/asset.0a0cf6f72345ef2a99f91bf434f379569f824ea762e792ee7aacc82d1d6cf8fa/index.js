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

// packages/infra/lib/lambda/dbuploader.ts
var dbuploader_exports = {};
__export(dbuploader_exports, {
  handler: () => handler
});
module.exports = __toCommonJS(dbuploader_exports);
var import_client_dynamodb = require("@aws-sdk/client-dynamodb");
var db = new import_client_dynamodb.DynamoDBClient();
var handler = async (event) => {
  console.log("DB Uploader Lambda Invoked");
  const tablename = process.env.TABLE_NAME;
  const objectid = event.request.userAttributes["objectid"];
  const sub = event.request.userAttributes["usersub"];
  const filename = event.request.userAttributes["filename"];
  const filesize = event.request.userAttributes["filesize"];
  const timetaken = event.request.userAttributes["timetaken"];
  const filetype = event.request.userAttributes["filetype"];
  const status = event.request.userAttributes["status"];
  if (!tablename) {
    throw new Error("TABLE_NAME environment variable is missing");
  }
  try {
    const cmd = new import_client_dynamodb.PutItemCommand({
      TableName: tablename,
      Item: {
        objectid: { S: objectid },
        usersub: { S: sub },
        filename: { S: filename },
        filesize: { N: filesize.toString() },
        timetaken: { N: timetaken.toString() },
        filetype: { S: filetype },
        status: { S: status }
      }
    });
    await db.send(cmd);
  } catch (error) {
    console.log(error);
  }
  return event;
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  handler
});
