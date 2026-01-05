import * as cdk from 'aws-cdk-lib'
import { Construct } from 'constructs'
import * as db from 'aws-cdk-lib/aws-dynamodb'


export class dbstack extends cdk.Stack{
    public readonly table:db.Table
    constructor(scope:Construct,id:string,props?:cdk.StackProps){
        super(scope,id,props)


        this.table = new db.Table(this,'dynamodbtable',{
            partitionKey:{
                name:'usersub',
                type:db.AttributeType.STRING
            },
            sortKey:{
                name:'objectid',
                type:db.AttributeType.STRING
            },
            removalPolicy: cdk.RemovalPolicy.DESTROY,
            billingMode:db.BillingMode.PAY_PER_REQUEST
        });
         


    }
}