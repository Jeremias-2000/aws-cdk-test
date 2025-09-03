import { Construct } from 'constructs';
import * as cdk from 'aws-cdk-lib';

export interface LocalStackProps {
  readonly enabled: boolean;
  readonly endpoint?: string;
}

export class LocalStackConfig extends Construct {
  constructor(scope: Construct, id: string, props: LocalStackProps) {
    super(scope, id);

    if (props.enabled && props.endpoint) {
      // Set environment variables for all resources in this scope
      this.setLocalStackEnvironment(props.endpoint);
    }
  }

  private setLocalStackEnvironment(endpoint: string) {
    // Set environment variables that AWS SDK will pick up
    const envVars = {
      AWS_S3_ENDPOINT: endpoint,
      AWS_LAMBDA_ENDPOINT: endpoint,
      AWS_DYNAMODB_ENDPOINT: endpoint,
      AWS_IAM_ENDPOINT: endpoint,
      AWS_STS_ENDPOINT: endpoint,
      AWS_CLOUDWATCH_ENDPOINT: endpoint,
    };

    Object.entries(envVars).forEach(([key, value]) => {
      cdk.Tags.of(this).add(key, value);
    });
  }
}