#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { MyCdkDemoAppStack } from '../lib/my_cdk_demo_app-stack';
import { getEnvironmentConfig, configureAWSEnvironment } from '../config/env';

const envConfig = getEnvironmentConfig();
configureAWSEnvironment(envConfig);

const app = new cdk.App();

new MyCdkDemoAppStack(app, 'MyCdkDemoAppStack', {
  env: envConfig.useLocalStack
    ? {
        account: '000000000000',
        region: envConfig.awsDefaultRegion,
      }
    : undefined,
  useLocalStack: envConfig.useLocalStack,
  localStackEndpoint: envConfig.localStackEndpoint,
});

app.synth();