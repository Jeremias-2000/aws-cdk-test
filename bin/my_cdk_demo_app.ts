#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { MyCdkDemoAppStack } from '../lib/my_cdk_demo_app-stack';

// Configurar variáveis de ambiente para LocalStack ANTES de qualquer import
const useLocalStack = process.env.USE_LOCALSTACK === 'true';
const localStackEndpoint = process.env.LOCALSTACK_ENDPOINT || 'http://localhost:4566';

if (useLocalStack) {
  console.log(`✅ Setting for LocalStack: ${localStackEndpoint}`);
  
  process.env.AWS_ACCESS_KEY_ID = 'test';
  process.env.AWS_SECRET_ACCESS_KEY = 'test';
  process.env.AWS_SESSION_TOKEN = 'test';
  process.env.AWS_DEFAULT_REGION = 'us-east-1';
  
  process.env.AWS_STS_ENDPOINT = localStackEndpoint; // ← Very important !
  process.env.AWS_S3_ENDPOINT = localStackEndpoint;
  process.env.AWS_LAMBDA_ENDPOINT = localStackEndpoint;
  process.env.AWS_CLOUDFORMATION_ENDPOINT = localStackEndpoint;
  process.env.AWS_IAM_ENDPOINT = localStackEndpoint;
  
  process.env.AWS_EC2_METADATA_SERVICE_ENDPOINT = localStackEndpoint;

  bootstrapLocalStack(localStackEndpoint);
}

const app = new cdk.App();

const env = useLocalStack 
  ? { 
      account: '000000000000',
      region: 'us-east-1'
    }
  : undefined;

new MyCdkDemoAppStack(app, 'MyCdkDemoAppStack', {
  useLocalStack,
  localStackEndpoint,
  env,
  description: 'Stack for CDK presentation with LocalStack',
});

function bootstrapLocalStack(endpoint: string) {
  const { execSync } = require('child_process');
  
  try {
    console.log('🔄 Verifying bootstrap...');
    
    // Verificar se o bucket já existe
    execSync(`aws --endpoint-url=${endpoint} s3 ls s3://cdk-hnb659fds-assets-000000000000-us-east-1`, { stdio: 'ignore' });
    console.log('📦 Assets bucket  already exists');
  } catch (error) {
    console.log('📦 Creating assets bucket...');
    execSync(`aws --endpoint-url=${endpoint} s3 mb s3://cdk-hnb659fds-assets-000000000000-us-east-1`, { stdio: 'inherit' });
  }

  try {
    // Verificar se o parâmetro SSM já existe
    execSync(`aws --endpoint-url=${endpoint} ssm get-parameter --name /cdk-bootstrap/hnb659fds/version`, { stdio: 'ignore' });
    console.log('🔧 Parâmetro SSM já existe');
  } catch (error) {
    console.log('🔧 Criando parâmetro SSM...');
    execSync(`aws --endpoint-url=${endpoint} ssm put-parameter --name /cdk-bootstrap/hnb659fds/version --value "12.0.0" --type String`, { stdio: 'inherit' });
  }
}