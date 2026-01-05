import { Amplify } from "aws-amplify";

Amplify.configure({
    Auth:{
        Cognito:{
            userPoolClientId : "8krs5lf9nftfkih1dhjevmc9u",
            userPoolId:"us-east-1_uZcHa2nat",
            loginWith:{
                username:true,
                email:true
            }
        }
    }
})