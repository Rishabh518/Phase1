import * as lamda from 'aws-cdk-lib/aws-lambda'
import * as cdk from 'aws-cdk-lib'
import {Construct} from 'constructs'
import * as s3 from 'aws-cdk-lib/aws-s3'
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs'
import * as path from 'path'
import * as api from'aws-cdk-lib/aws-apigateway'
import * as db from 'aws-cdk-lib/aws-dynamodb'
import * as cognito from 'aws-cdk-lib/aws-cognito'




interface apilambdastackprops extends cdk.StackProps{
    userbucket:s3.Bucket,
    table : db.Table
}

export class apilambda extends cdk.Stack{
    constructor(scope:Construct,id:string,props:apilambdastackprops){
        super(scope,id,props)

        const fn = new NodejsFunction(this,'s3urluploader',{
            handler:'handler',
            entry: path.join(__dirname,"./lambda/uploaderurl.ts"),
            
            runtime:lamda.Runtime.NODEJS_22_X,
            environment:{
                BUCKET_NAME:props.userbucket.bucketName,
            }
        })


        props.userbucket.grantPut(fn)

        const dbfn = new NodejsFunction(this,'dbuploader',{
            handler:'handler',
            entry:path.join(__dirname,'./lambda/dbuploader.ts'),
            runtime:lamda.Runtime.NODEJS_22_X,
            environment:{
                TABLE_NAME:props.table.tableName
            }
        })
        props.table.grantFullAccess(dbfn)

        const getdbfn = new NodejsFunction(this,'getuploader',{
            handler:'handler',
            entry:path.join(__dirname,'./lambda/getdbdata.ts'),
            runtime:lamda.Runtime.NODEJS_22_X,
            environment:{
                TABLE_NAME:props.table.tableName
            }
        })
        props.table.grantFullAccess(getdbfn)



        const apgt = new api.RestApi(this,'phase1gateway',{
            restApiName:'uploadergateway',
            defaultCorsPreflightOptions:{
                allowOrigins:api.Cors.ALL_ORIGINS,
                allowMethods:api.Cors.ALL_METHODS,
                allowHeaders: ["Authorization", "Content-Type", "*"],
            }
        });



        const userpool = cognito.UserPool.fromUserPoolId(this,'existinguserpool','us-east-1_uZcHa2nat')

        const authorizer = new api.CognitoUserPoolsAuthorizer(this,'cognitoauth',{cognitoUserPools:[userpool]})

        



        const uploader = apgt.root.addResource('xuploadurl');
        uploader.addMethod("POST", new api.LambdaIntegration(fn,{
            proxy:true
        }))

        const dbuploader = apgt.root.addResource('xdbuploader');
        dbuploader.addMethod("POST",new api.LambdaIntegration(dbfn,{
            proxy:true
        }))

        const getdata = apgt.root.addResource('getdata');
        getdata.addMethod("POST",new api.LambdaIntegration(getdbfn,{
            proxy:true
        }),{
            authorizationType:api.AuthorizationType.COGNITO,
            authorizer:authorizer
        })

        new cdk.CfnOutput(this,'apigateway',{
            value:apgt.url
        })





    }
}