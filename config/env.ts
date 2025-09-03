import * as dotenv from 'dotenv';
import * as path from 'path';

const envFile = process.env.NODE_ENV === 'production'
 ? '.env.production' : '.env';

dotenv.config({path: path.resolve(__dirname, `../../${envFile}`)})

export interface EnvironmentConfig {
  useLocalStack: boolean;
  awsAccessKeyId: string;
  awsSecretAccessKey: string;
  awsDefaultRegion: string;
  localStackEndpoint: string;
}


export function getEnvironmentConfig(): EnvironmentConfig {
  return {
    useLocalStack: process.env.USE_LOCALSTACK === 'true',
    awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID || 'test',
    awsSecretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || 'test',
    awsDefaultRegion: process.env.AWS_DEFAULT_REGION || 'us-east-1',
    localStackEndpoint: process.env.LOCALSTACK_ENDPOINT || 'http://localhost:4566',
  };
}


export function configureAWSEnvironment(config: EnvironmentConfig) {
  if (config.useLocalStack) {
    process.env.AWS_ACCESS_KEY_ID = config.awsAccessKeyId;
    process.env.AWS_SECRET_ACCESS_KEY = config.awsSecretAccessKey;
    process.env.AWS_DEFAULT_REGION = config.awsDefaultRegion;
  }
}