/* All the text on the site lives in this file. Edit a value, save, and refresh the page. */
window.PORTFOLIO = {
  name: 'Sachin Barkade', firstName: 'SACHIN', role: 'DevOps Engineer',
  tagline: 'AWS · AZURE · DEVOPS',
  intro: 'DevOps engineer with 4 years of experience building and automating secure, scalable and reliable cloud infrastructure on AWS and Azure. I work with Terraform, CI/CD pipelines, Kubernetes and GitOps, and I have built 20+ production automation scripts and an AI agent that cut manual DNS work by 90%.',
  location: 'Hyderabad, India', email: 'sachinbarkade01@gmail.com',
  accent: '#ed2444', portrait: 'assets/portrait.jpg', alternatePortrait: '',
  links: {whatsapp:'',instagram:'',linkedin:'https://www.linkedin.com/in/sachin60',github:'https://github.com/sachin24284'},
  resume: 'assets/Sachin_Barkade_Resume.pdf',
  about: 'I am a DevOps Engineer at Blackbaud in Hyderabad, where I build CI/CD pipelines and automate cloud infrastructure across AWS and Azure. I started in systems support, moved into Azure cloud engineering, and now work on infrastructure as code with Terraform, containerized workloads on Kubernetes with Helm and Argo CD, scripting in Python, Bash and PowerShell, and monitoring with Grafana, Prometheus and Splunk. I also lead and mentor a team of 5 engineers.',
  services: [
    {title:'Cloud Infrastructure & IaC',detail:'Provisioning and operating AWS and Azure infrastructure with Terraform, Ansible, CloudFormation and Bicep: virtual machines, networking, storage, VM Scale Sets, backup and site recovery.'},
    {title:'CI/CD Pipelines',detail:'Build and release pipelines in GitHub Actions, Azure DevOps, GitLab CI/CD and Jenkins, with rolling, blue-green and canary deployments.'},
    {title:'Containers, Kubernetes & GitOps',detail:'Containerized workloads with Docker, deployed to Kubernetes on EKS and AKS using Helm charts and Argo CD GitOps workflows.'},
    {title:'Scripting & AI Automation',detail:'Python, Bash and PowerShell automation for platform operations, including DNS automation with API integration, validation, backup and restore, and human-in-the-loop approval.'},
    {title:'Monitoring & Observability',detail:'Dashboards and alerts in Grafana, Prometheus, Splunk, SolarWinds, Azure Monitor and CloudWatch, plus incident response, root cause analysis, runbooks and 24x7 on-call.'},
    {title:'Security, Reliability & Cost',detail:'Vulnerability remediation, certificate management, IAM and Active Directory administration, high availability and disaster recovery, and FinOps work that cut Azure spend by 30%.'}
  ],
  projects: [
    {title:'Kubernetes with Helm & Argo CD',category:'Kubernetes · GitOps',description:'Deployed and operated Kubernetes workloads on EKS and AKS using Helm charts and Argo CD GitOps workflows, with Grafana for monitoring.',stack:['Kubernetes','EKS','AKS','Helm','Argo CD','Grafana'],features:['Helm charts for workload packaging','Argo CD GitOps deployment workflows','Grafana monitoring'],demo:'',github:'https://github.com/sachin24284/k8s-argocd-cd',accent:'#ff9db0'},
    {title:'DevSecOps & GitOps Pipeline',category:'CI/CD · Security',description:'An end-to-end CI/CD pipeline for a microservices e-commerce app, with security scanning built into every build.',stack:['Jenkins','SonarQube','Trivy','OWASP Dependency-Check','Docker','Argo CD','Kubernetes'],features:['Jenkins runs unit tests, OWASP Dependency-Check, SonarQube and Trivy scans','Builds the Docker image and pushes it to Docker Hub','Argo CD syncs updated manifests to Kubernetes','Monitoring with Prometheus, Grafana and Alertmanager email alerts'],demo:'',github:'https://github.com/sachin24284/EasyShop',accent:'#7cc4ff'},
    {title:'SRE Reference Platform for Payments',category:'Site Reliability',description:'A Dockerized payments platform (API, fraud service, async ledger, PostgreSQL, Redis, nginx) built with a full SRE toolchain around it.',stack:['Docker','Prometheus','Grafana','Loki','Tempo','k6','Argo CD','Kubernetes'],features:['Metrics, logs and traces with Prometheus, Grafana, Loki and Tempo','SLO burn-rate alerting through Alertmanager, tested with promtool','19 runbooks, chaos game days and k6 load tests','GitHub Actions CI/CD with Trivy scanning and Argo CD GitOps'],demo:'',github:'https://github.com/sachin24284/aurevia-sre',accent:'#c4a4ff'},
    {title:'Terraform & CI/CD Infrastructure Automation',category:'Infrastructure as Code',description:'Automated the build and deployment pipeline and the full infrastructure lifecycle for zero-touch VM provisioning with reusable Terraform configurations.',stack:['Terraform','Azure DevOps','Azure Site Recovery','Azure Backup'],features:['Azure DevOps CI/CD for infrastructure','Zero-touch VM provisioning with reusable Terraform configurations','Site Recovery and Backup configured against RPO/RTO targets'],demo:'',github:'',accent:'#6ee7b7'},
    {title:'Azure AI Cost Optimization Agent',category:'AI Automation',description:'A Python and Azure Functions agent that collects Azure cost, inventory and usage data and finds cost anomalies and waste such as idle, oversized and orphaned resources.',stack:['Python','Azure Functions','Bicep','pytest','GitHub Actions'],features:['Detection uses statistics and rules; an LLM only writes the explanations','Ranked recommendations need named human approval','Guarded remediation with dry-run and an audit trail','Deployed with Bicep, tested with pytest and GitHub Actions'],demo:'',github:'https://github.com/sachin24284/azure-ai-cost-optimizer',accent:'#ffc078'},
    {title:'Azure Cost Optimization',category:'FinOps',description:'Analyzed Cost Management data across the top 20 highest-spend resources to build a $190K+ optimization target list, driving a 30% reduction in spend.',stack:['Azure Cost Management','Azure','FinOps'],features:['Built a $190K+ optimization target list from the top 20 highest-spend resources','Cleaned up unused disks and rationalized reserved instances','Scheduled dev/test resources that had been running 24x7'],demo:'',github:'',accent:'#6ee7b7'}
  ],
  skills: ['AWS','Microsoft Azure','Terraform','Kubernetes (EKS · AKS)','Docker & Helm','Argo CD & GitOps','CI/CD: GitHub Actions, Azure DevOps, Jenkins','Python, Bash & PowerShell','Ansible, CloudFormation & Bicep','Grafana, Prometheus & Splunk','Linux & Windows Server','AI-Assisted Automation'],
  toolkit: [
    {title:'Cloud (AWS & Azure)',items:['EC2','S3','IAM','VPC','EBS','RDS','Lambda','Route 53','Amazon EKS','AKS','Azure Virtual Machines','VNet','NSGs','Load Balancers','VPN Gateway','ExpressRoute','Azure Backup','Site Recovery','Cloud Migration']},
    {title:'Infrastructure as Code',items:['Terraform','Ansible playbooks','AWS CloudFormation','Bicep','ARM Templates','Configuration Management','VM Scale Sets']},
    {title:'Containers, Kubernetes & GitOps',items:['Docker','Kubernetes (EKS, AKS)','Helm charts','Argo CD','GitOps','kubectl','Docker Compose','Container Registry']},
    {title:'CI/CD & Build Automation',items:['GitHub Actions','Azure DevOps Pipelines','GitLab CI/CD','Jenkins','Rolling, Blue-Green and Canary Deployments']},
    {title:'Scripting & Automation',items:['Python','Bash','Shell Scripting','PowerShell','REST / NS1 API','YAML','JSON','pytest']},
    {title:'Version Control',items:['Git','GitHub','GitLab','Branching','Merging','Pull Requests']},
    {title:'Monitoring & Observability',items:['Grafana','Prometheus','Alertmanager','Loki','Tempo','Splunk','SolarWinds','Azure Monitor','Azure Log Analytics','CloudWatch']},
    {title:'Security & Reliability',items:['IAM','RBAC','Secrets Management','SSL/TLS','Certificate Management','Tenable Nessus','Tanium','CrowdStrike','SonarQube','Trivy','OWASP Dependency-Check','High Availability','Disaster Recovery','RPO/RTO']},
    {title:'Operating Systems & Networking',items:['Linux','Ubuntu','Unix','Windows Server','Active Directory','TCP/IP','DNS (NS1, Brandsight)','HTTP/HTTPS','SSH','Firewalls','Load Balancing']},
    {title:'DevOps Practices',items:['Agile','Scrum','Site Reliability Engineering','Incident Management','Root Cause Analysis','FinOps','Runbooks','Technical Documentation','24x7 On-Call']},
    {title:'Tools & Databases',items:['ServiceNow','Jira','Azure DevOps Boards','VMware vSphere','SQL Server','PostgreSQL','MySQL','Redis','Nginx']},
    {title:'AI Skills',items:['Claude','GitHub Copilot','Microsoft Copilot','ChatGPT','Gemini','AI-Assisted Coding and Scripting','Azure AI Services','Workflow Automation (n8n)']}
  ],
  journey: [
    {title:'DevOps Engineer · Blackbaud',period:'May 2025 – Present · Hyderabad, India',detail:'Building CI/CD pipelines and automating cloud infrastructure across AWS and Azure, while leading and mentoring a team of 5 engineers across automation, reliability, cost optimization and security.',highlights:[
      'Built and maintain production CI/CD pipelines in Azure DevOps and GitHub Actions for infrastructure and application deployments.',
      'Applied owner tags to 2,000+ AWS virtual machines across 80 accounts through Terraform, using the CMDB as the source of owner data.',
      'Standardized Azure provisioning with Terraform infrastructure as code, including VM Scale Set work, to eliminate configuration drift.',
      'Automated application upgrades across 400+ servers with an Ansible script.',
      'Wrote 20+ production PowerShell and Python scripts for Splunk logging-gap remediation, SSL certificate issuance, Splunk Forwarder upgrades, Nessus installation, CrowdStrike deployment and ICMP remediation.',
      'Built an AI agent that automates DNS configuration, cutting manual DNS work by 90%.',
      'Automated NS1 DNS record requests with API integration, validation, backup and restore, ServiceNow integration and a human-in-the-loop approval model that reviews every change before execution.',
      'Built a Grafana cluster-health dashboard for Luminate Online, from synthetic availability monitors down to JVM CPU, web-server CPU, NetScaler throughput and load-balancer availability.',
      'Cut Azure spend by 30% (~$25.5K/month) by removing unused disks and idle reserved instances, scheduling dev/test VMs and right-sizing disk SKUs.',
      'Removed 5,000+ dangling DNS records through automated cleanup, closing subdomain-takeover exposure.',
      'Built Splunk and SolarWinds dashboards and alerts to shorten time-to-detection, and closed logging gaps.',
      'Migrated 200+ VMs from the Microsoft Monitoring Agent to the Azure Monitor Agent, and migrated on-premises VMware servers to Azure.',
      'Supported Giving Tuesday cloud network readiness, Blackbaud’s busiest event, across the Azure and AWS environments.',
      'Resolved 1,500+ ServiceNow tickets, provided India on-call support and wrote SOPs for platform operations.'
    ]},
    {title:'Technical Support Engineer, Azure Cloud · Adaequare Info Pvt Ltd',period:'Jul 2024 – Jan 2025 · Hyderabad, India',detail:'Supported enterprise Azure infrastructure on a 24x7 on-call rotation.',highlights:[
      'Automated provisioning with Terraform and built Azure DevOps CI/CD pipelines to make deployments repeatable.',
      'Restored service within SLA for incidents across VMs, VNets, NSGs, load balancers, VPN gateways and ExpressRoute.',
      'Raised uptime and performance by resizing VMs, expanding disks and configuring Availability Sets/Zones and VM Scale Sets, with Azure Backup and Site Recovery against defined RPO/RTO targets.',
      'Designed a multi-region VNet topology connecting East US and Southeast Asia with VNet-to-VNet VPN Gateway and Azure Bastion, and centralized monitoring and alerting in Azure Log Analytics.'
    ]},
    {title:'System Engineer · Web Shark Web Services',period:'Nov 2022 – Jul 2024 · Bangalore, India',detail:'Infrastructure and desktop support in a Windows domain environment.',highlights:[
      'Kept 365+ users productive through infrastructure and desktop support.',
      'Administered on-premises Windows Server and Active Directory: user accounts, groups, group policies, DNS, file servers and permissions.',
      'Cleared the ServiceNow ticket backlog and coordinated on-premises backup and disaster-recovery escalations.'
    ]}
  ],
  milestones: [
    {title:'DevOps Engineer – Professional',organization:'AWS CERTIFIED',detail:'DOP-C02'},
    {title:'Solutions Architect – Associate',organization:'AWS CERTIFIED',detail:'SAA-C03'},
    {title:'Cloud Practitioner Essentials',organization:'AWS',detail:''},
    {title:'DevOps Engineer Expert',organization:'MICROSOFT CERTIFIED',detail:'AZ-400'},
    {title:'Azure Administrator Associate',organization:'MICROSOFT CERTIFIED',detail:'AZ-104'},
    {title:'Azure AI Engineer Associate',organization:'MICROSOFT CERTIFIED',detail:''}
  ],
  education: [
    {school:'JNTUH',degree:'B.Tech, Aeronautical Engineering',period:'2021'},
    {school:'SG Govt Polytechnic College',degree:'Diploma, Mechanical Engineering',period:'2018'}
  ],
  credentials: []
};
