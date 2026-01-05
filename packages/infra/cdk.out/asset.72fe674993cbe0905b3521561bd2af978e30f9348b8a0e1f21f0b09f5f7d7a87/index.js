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

// packages/infra/lib/lambda/uploaderurl.ts
var uploaderurl_exports = {};
__export(uploaderurl_exports, {
  handler: () => handler
});
module.exports = __toCommonJS(uploaderurl_exports);
var import_client_s3 = require("@aws-sdk/client-s3");
var import_s3_request_presigner = require("@aws-sdk/s3-request-presigner");
var s3client = new import_client_s3.S3Client({ region: "us-east-1" });
var handler = async (event) => {
  const bucketname = process.env.BUCKET_NAME;
  if (!bucketname) throw new Error("BUCKET_NAME environment variable is missing");
  const body = event.body ? JSON.parse(event.body) : {};
  const { foldername } = body;
  console.log(foldername);
  const cmd = new import_client_s3.PutObjectCommand({
    Bucket: bucketname,
    Key: foldername,
    ContentType: "application/octet-stream"
  });
  const url = await (0, import_s3_request_presigner.getSignedUrl)(s3client, cmd, { expiresIn: 3600 });
  console.log("We have recieved the url ---", url);
  return {
    statusCode: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "*",
      "Access-Control-Allow-Methods": "POST,OPTIONS"
    },
    body: JSON.stringify({ url })
  };
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  handler
});
