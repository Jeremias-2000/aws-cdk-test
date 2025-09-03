import * as cdk from 'aws-cdk-lib';
import { Bucket, CfnBucket } from 'aws-cdk-lib/aws-s3';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';


export interface MyStackProps extends cdk.StackProps {
  readonly useLocalStack?: boolean;
  readonly localStackEndpoint?: string;
}

export class MyCdkDemoAppStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: MyStackProps) {
    super(scope, id, props);


    if (props?.useLocalStack && props.localStackEndpoint) {
      console.log(`Using LocalStack at ${props.localStackEndpoint}`);
      this.configureLocalStack(props.localStackEndpoint);
    }

    const websiteBucket = new Bucket(this, 'WebsiteBucket', {
        websiteIndexDocument: 'index.html',
        publicReadAccess: true,
        removalPolicy: cdk.RemovalPolicy.DESTROY
      });

      const myFunction = new lambda.Function(this, "HelloWorldFunction", {
        runtime: lambda.Runtime.NODEJS_20_X, // Provide any supported Node.js runtime
        handler: "index.handler",
        code: lambda.Code.fromInline(`
        exports.handler = async function(event) {
          return {
            statusCode: 200,
            body: JSON.stringify('Hello World!'),
          };
        };
      `),
      });

  }

    private configureLocalStack(endpoint: string) {
    // This sets up the AWS SDK to use LocalStack endpoints
    process.env.AWS_S3_ENDPOINT = endpoint;
    process.env.AWS_LAMBDA_ENDPOINT = endpoint;
    process.env.AWS_DYNAMODB_ENDPOINT = endpoint;
    process.env.AWS_STS_ENDPOINT = endpoint;
    
    // For Node.js AWS SDK
    process.env.AWS_NODEJS_CONNECTION_REUSE_ENABLED = '1';
  }

}
