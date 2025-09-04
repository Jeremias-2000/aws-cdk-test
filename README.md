# AWS CDK TypeScript Project with LocalStack Integration

This is a CDK TypeScript project configured for local development with LocalStack.

## Prerequisites

- Node.js (v18 or higher)
- AWS CDK CLI
- Docker
- LocalStack
- AWS CLI

## Project Structure

```
myCDKDemoApp/
├── bin/
│   └── my_cdk_demo_app.ts      # CDK app entry point
├── lib/
│   └── my_cdk_demo_app-stack.ts # Main stack definition
├── cdk.out/                    # Generated CloudFormation templates
├── docker-compose.yml          # LocalStack configuration
└── package.json
```

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start LocalStack

```bash
docker-compose up -d
```

### 3. Deploy to LocalStack

```bash
# Synthesize CloudFormation template
npx cdk synth

# Copy template to LocalStack container
docker cp cdk.out/MyCdkDemoAppStack.template.json localstack-main:/tmp/

# Deploy using CloudFormation
docker exec -it localstack-main awslocal cloudformation deploy \
  --template-file /tmp/MyCdkDemoAppStack.template.json \
  --stack-name MyCdkDemoAppStack \
  --capabilities CAPABILITY_IAM
```

### 4. Test Resources

```bash
# List S3 buckets
aws --endpoint-url=http://localhost:4566 s3 ls
```

## Useful Commands

### CDK Commands
```bash
npm run build          # Compile TypeScript to JavaScript
npm run watch          # Watch for changes and compile
npm run test           # Run unit tests
npx cdk synth          # Generate CloudFormation template
npx cdk diff           # Compare deployed stack with current state
npx cdk deploy         # Deploy to default AWS account/region
```

### LocalStack Commands
```bash
npm run start:localstack    # Start LocalStack container
npm run stop:localstack     # Stop LocalStack container
npm run test:credentials    # Test LocalStack credentials
npm run list:buckets        # List S3 buckets in LocalStack
```

### Docker Commands
```bash
docker-compose up -d        # Start LocalStack
docker-compose down         # Stop LocalStack
docker exec -it localstack-main bash  # Access LocalStack container
```

## Configuration

### Environment Variables
Create a `.env` file for local development:
```env
USE_LOCALSTACK=true
LOCALSTACK_ENDPOINT=http://localhost:4566
AWS_ACCESS_KEY_ID=test
AWS_SECRET_ACCESS_KEY=test
AWS_DEFAULT_REGION=us-east-1
```

### Docker Compose
The `docker-compose.yml` file configures LocalStack with essential services:
- S3 (Simple Storage Service)
- Lambda (Serverless Functions)
- CloudFormation (Infrastructure as Code)
- IAM (Identity and Access Management)
- SSM (Systems Manager Parameter Store)

## Features

- ✅ Local development with LocalStack
- ✅ S3 bucket creation
- ✅ CloudFormation stack management
- ✅ IAM role configuration
- ✅ Environment-based configuration

## Troubleshooting

### Common Issues

1. **Credentials Error**: Ensure AWS credentials are configured:
   ```bash
   aws configure set aws_access_key_id test
   aws configure set aws_secret_access_key test
   aws configure set region us-east-1
   ```

2. **LocalStack Not Responding**: Restart the container:
   ```bash
   docker-compose down
   docker-compose up -d
   ```

3. **Template Not Found**: Regenerate the template:
   ```bash
   npx cdk synth
   ```

### Checking Logs

```bash
# View LocalStack logs
docker logs localstack-main

# Check container status
docker ps

# Test LocalStack health
curl http://localhost:4566/_localstack/health
```

## Resources

- [AWS CDK Documentation](https://docs.aws.amazon.com/cdk/)
- [LocalStack Documentation](https://docs.localstack.cloud/)
- [AWS CloudFormation](https://aws.amazon.com/cloudformation/)

## License

This project is licensed under the MIT License.