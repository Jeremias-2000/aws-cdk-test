import * as cdk from 'aws-cdk-lib';
import { Bucket } from 'aws-cdk-lib/aws-s3';
import { Construct } from 'constructs';

export interface MyStackProps extends cdk.StackProps {
  readonly useLocalStack?: boolean;
  readonly localStackEndpoint?: string;
}

export class MyCdkDemoAppStack extends cdk.Stack {
  public readonly websiteBucket: Bucket;

  constructor(scope: Construct, id: string, props?: MyStackProps) {
    super(scope, id, props);

    console.log(`🚀 Creating the  stack with LocalStack: ${props?.useLocalStack}`);

    this.websiteBucket = new Bucket(this, 'WebsiteBucket', {
      bucketName: 'my-website-bucket',
      removalPolicy: cdk.RemovalPolicy.DESTROY
    });

    // Useful Outputs
    new cdk.CfnOutput(this, 'BucketName', {
      value: this.websiteBucket.bucketName,
    });


    if (props?.useLocalStack) {
      new cdk.CfnOutput(this, 'LocalStackEndpoint', {
        value: props.localStackEndpoint || 'http://localhost:4566',
      });
    }
  }
}

