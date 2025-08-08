# Advanced AWS Compute Lab: Secure, Scalable 3-Tier App with Lizo File Server

## Application Overview
**Open-source app:** Lizo File Server – a PERN (PostgreSQL, Express, React, Node.js) application for file upload, download, and management.

**GitHub Repository:** https://github.com/jsabrokwah/lizo_file_server.git

## Lab Objective
Deploy a secure, scalable three-tier web application using:
- AWS Compute (EC2, Auto-Scaling, ALB)
- Networking (VPC, Public/Private Subnets, NAT Gateway)
- Security (IAM Roles, Security Groups, Bastion)
- Storage & Backend (S3, PostgreSQL on RDS or EC2)
- Monitoring (CloudWatch)
- Application: Lizo File Server

## Lab Tasks

### 1. VPC Setup
- **CIDR:** 10.0.0.0/16
- **Public Subnets:** 10.0.1.0/24, 10.0.2.0/24
- **Private Subnets:** 10.0.3.0/24, 10.0.4.0/24
- Attach Internet Gateway
- Deploy NAT Gateway in a public subnet

### 2. Bastion Host
- Deploy in public subnet
- Secure SSH to your IP only
- **Tag:** Name=BastionHost

### 3. Web Tier
- Launch Template + Auto Scaling Group (private subnets)
- Amazon Linux 2 with Nginx via User Data
- IAM Role for S3 access
- ALB (internet-facing) fronting the Web tier
- Target Group with health checks

### 4. App Tier
- Launch Lizo File Server backend (PostgreSQL + Express)
- EC2 in private subnet or use RDS for PostgreSQL
- Only allow access from Web tier via Security Groups

### 5. S3 for Static Assets
- Create S3 bucket
- EC2 Role to fetch assets
- Use User Data to download assets at boot for Web tier

### 6. IAM Role
- Allow read-only access to S3
- Permit CloudWatch Logs (putLogEvents)

### 7. Deploy the Lizo App
- Pull from GitHub: Calebosam/aws-hackathon
- Build and run (Docker or Node.js)
- Backend runs in App tier; Web tier proxies via Nginx

### 8. Monitoring & Alarms
- Install CloudWatch Agent
- Send OS and custom metrics (e.g., memory)
- Alarm on CPU > 70%

### 9. Validation
- Access the app via ALB
- Upload/download/delete files
- Static assets from S3 load properly
- Logs visible in CloudWatch
- SSH only via Bastion host

### 10. Cleanup
- Remove all AWS resources to prevent charges

## Success Criteria
- ALB accesses the Lizo File Server via a secure three-tier setup
- EC2 instances communicate securely through proper Security Groups
- S3-hosted assets load and are accessed by the Web tier
- CloudWatch collects logs/metrics and triggers alarms
- No direct internet access to App tier or databases
- Bastion is the only admin-access point