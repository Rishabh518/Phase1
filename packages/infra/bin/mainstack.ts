import * as cdk from 'aws-cdk-lib'
import { Cognitostack } from '../lib/cognitostack'
import { Bucket } from '../lib/Bucket'
import { apilambda } from '../lib/apilambda'
import { dbstack } from '../lib/dynamodb'


const app = new cdk.App()

const dynamodbst = new dbstack(app,'testingdynamodbstack')
const bucketst = new Bucket(app,'testingbucket',{
    table:dynamodbst.table
})
const congnitost = new Cognitostack(app,'testingcognitostacl',{
    userbucket:bucketst.newbucket
})

const apilambdast = new apilambda(app,'testingapilambda',{
    userbucket:bucketst.newbucket,
    table :dynamodbst.table
})


