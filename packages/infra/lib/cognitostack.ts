import * as cdk from 'aws-cdk-lib'
import { Construct } from 'constructs'
import * as cognito from 'aws-cdk-lib/aws-cognito'
import * as s3 from 'aws-cdk-lib/aws-s3'
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs'
import * as lambda from 'aws-cdk-lib/aws-lambda'
import * as path from 'path'

interface cognitoprops extends cdk.StackProps{
    userbucket:s3.Bucket
}

export class Cognitostack extends cdk.Stack{
    constructor(scope:Construct,id:string,props:cognitoprops){
        super(scope,id,props)

        const fn = new NodejsFunction(this,'signuptrigger',{
            handler:'handler',
            entry:path.join(__dirname,"./lambda/postsignup.ts"),
            runtime: lambda.Runtime.NODEJS_22_X,
            environment:{
                BUCKET_NAME:props.userbucket.bucketName
            }
        })

        props.userbucket.grantWrite(fn)


        const userpool = new cognito.UserPool(this,'phase1cognito',{
            userPoolName:'phase1-userpool',
            selfSignUpEnabled:true,
            signInAliases:{
                email:true,
                username:true
            },

            autoVerify:{
                email:true
            },

            standardAttributes:{
                givenName:{
                    required:true,
                    mutable:true
                },
                email:{
                    required:true,
                    mutable:true
                },
            },
            customAttributes:{
                age: new cognito.StringAttribute({mutable:true})
            },
            passwordPolicy:{
                minLength:6
            },
            lambdaTriggers:{
                postConfirmation:fn
            },
            

            removalPolicy:cdk.RemovalPolicy.DESTROY

        })

        const userpoolclient = new cognito.UserPoolClient(this,'phase1client',{
            userPool:userpool,
            authFlows:{
                userPassword:true,
                userSrp:true
            },
            generateSecret:false,
            preventUserExistenceErrors:true,
            enableTokenRevocation:true

        })

        new cdk.CfnOutput(this,"userpoolid",{
            value:userpool.userPoolId
        })

        new cdk.CfnOutput(this,"userpoolclientid",{
            value:userpoolclient.userPoolClientId
        })

    }
}