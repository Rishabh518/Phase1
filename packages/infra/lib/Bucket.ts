import * as cdk from 'aws-cdk-lib'
import { Construct } from 'constructs'
import * as s3 from 'aws-cdk-lib/aws-s3'
import * as db from 'aws-cdk-lib/aws-dynamodb'
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs'
import * as path from 'path'
import * as lambda from 'aws-cdk-lib/aws-lambda'
import * as s3n from 'aws-cdk-lib/aws-s3-notifications'

interface bucketstackprops extends cdk.StackProps{
    table:db.Table
}

export class Bucket extends cdk.Stack{
    public readonly newbucket:s3.Bucket
    constructor(scope:Construct,id:string,prop:bucketstackprops){
        super(scope,id,prop)

        const fn = new NodejsFunction(this,'postbuckettriger',{
            handler:'handler',
            entry:path.join(__dirname,'./lambda/postbuckettriger.ts'),
            runtime:lambda.Runtime.NODEJS_22_X,
            environment:{
                TABLE_NAME:prop.table.tableName
            }
        })

        this.newbucket=new s3.Bucket(this,'phase1testing',{
            bucketName:"phase11111121212121",
            removalPolicy:cdk.RemovalPolicy.DESTROY,
            autoDeleteObjects:true,
            
            cors:[{
                allowedMethods:[s3.HttpMethods.GET,s3.HttpMethods.POST,s3.HttpMethods.PUT],
                allowedOrigins:["*"],
                allowedHeaders:["*"]
            }]
        })

        this.newbucket.addEventNotification(
            s3.EventType.OBJECT_CREATED,
            new s3n.LambdaDestination(fn)
        )

        prop.table.grantReadWriteData(fn)
        this.newbucket.grantRead(fn)

    }
}