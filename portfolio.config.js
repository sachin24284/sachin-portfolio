/* All the text on the site lives in this file. Edit a value, save, and refresh the page. */
window.PORTFOLIO = {
  name: 'Sachin Barkade', firstName: 'SACHIN', role: 'Cloud · DevOps · SRE Engineer',
  tagline: 'CLOUD · DEVOPS · SRE',
  intro: 'Cloud, DevOps and SRE engineer with 4 years of experience building and operating automated infrastructure on Azure and AWS. I focus on Terraform, CI/CD, Kubernetes, observability and AI-assisted automation that removes manual work.',
  location: 'Hyderabad, India', email: 'sachinbarkade01@gmail.com',
  accent: '#ed2444', portrait: 'assets/portrait.jpg', alternatePortrait: '',
  links: {whatsapp:'',instagram:'',linkedin:'https://www.linkedin.com/in/sachin60',github:'https://github.com/sachin24284'},
  resume: 'assets/Sachin_Barkade_Resume.pdf',
  about: 'I am a Platform Engineer at Blackbaud in Hyderabad, where I automate cloud operations across Azure and AWS. I started in systems support, moved into Azure cloud engineering, and now lead cloud cost optimization and build automation that takes manual work out of platform operations.',
  services: [
    {title:'Cloud Infrastructure & IaC',detail:'Provisioning and operating Azure and AWS infrastructure with Terraform: virtual machines, networking, storage, VM Scale Sets, backup and site recovery.'},
    {title:'CI/CD & GitOps',detail:'Build and release pipelines in Azure DevOps, GitHub Actions and Jenkins, with Argo CD and Helm for Kubernetes deployments on AKS and EKS.'},
    {title:'Automation & AI Agents',detail:'PowerShell and Python automation for platform operations, including DNS automation with API integration, validation, backup and restore, and human-in-the-loop approval.'},
    {title:'Cloud Cost Optimization',detail:'Finding and removing waste such as unused disks, idle reserved instances and always-on dev/test resources, plus ownership tagging and right-sizing.'},
    {title:'Observability & Reliability',detail:'Dashboards and alerts in Splunk, SolarWinds, Azure Monitor and Grafana, incident response, root cause analysis, runbooks and 24x7 on-call.'},
    {title:'Security & Access Operations',detail:'Vulnerability remediation, certificate management, Active Directory and IAM administration, and privileged access onboarding with CyberArk.'}
  ],
  projects: [
    {title:'Azure Cost Optimization',category:'FinOps',description:'Analyzed Cost Management data across the top 20 highest-spend resources to build an optimization target list, and drove a 30% reduction in spend.',stack:['Azure Cost Management','Azure','FinOps'],features:['Reviewed storage accounts, data factories, firewalls, backup vaults, Databricks and Log Analytics','Removed unused disks and rationalized reserved instances','Scheduled dev/test resources that had been running 24x7'],demo:'',github:'',accent:'#6ee7b7'},
    {title:'Azure AI Cost Optimization Agent',category:'AI Automation',description:'A Python and Azure Functions agent that collects Azure cost, inventory and usage data and finds cost anomalies and waste such as idle, oversized and orphaned resources.',stack:['Python','Azure Functions','Bicep','pytest','GitHub Actions'],features:['Detection uses statistics and rules; an LLM only writes the explanations','Ranked recommendations need named human approval','Guarded remediation with dry-run and an audit trail'],demo:'',github:'https://github.com/sachin24284/azure-ai-cost-optimizer',accent:'#ffc078'},
    {title:'SRE Reference Platform for Payments',category:'Site Reliability',description:'A Dockerized payments platform (API, fraud service, async ledger, PostgreSQL, Redis, nginx) built with a full SRE toolchain around it.',stack:['Docker','Prometheus','Grafana','Loki','Tempo','k6','Argo CD','Kubernetes'],features:['Metrics, logs and traces with Prometheus, Grafana, Loki and Tempo','SLO burn-rate alerting through Alertmanager, tested with promtool','19 runbooks, chaos game days and k6 load tests','GitHub Actions CI/CD with Trivy scanning and Argo CD GitOps'],demo:'',github:'https://github.com/sachin24284/aurevia-sre',accent:'#c4a4ff'},
    {title:'DevSecOps & GitOps Pipeline',category:'CI/CD · Security',description:'An end-to-end CI/CD pipeline for a microservices e-commerce app, with security scanning built into every build.',stack:['Jenkins','SonarQube','Trivy','OWASP Dependency-Check','Docker','Argo CD','Kubernetes'],features:['Jenkins runs unit tests, OWASP Dependency-Check, SonarQube and Trivy scans','Builds the Docker image and pushes it to Docker Hub','Argo CD syncs updated manifests to Kubernetes','Monitoring with Prometheus, Grafana and Alertmanager email alerts'],demo:'',github:'https://github.com/sachin24284/EasyShop',accent:'#7cc4ff'},
    {title:'Kubernetes with Helm & Argo CD',category:'Kubernetes · GitOps',description:'Deployed and operated Kubernetes workloads on EKS and AKS using Helm charts and Argo CD GitOps workflows, with Grafana for monitoring.',stack:['Kubernetes','EKS','AKS','Helm','Argo CD','Grafana'],features:['Helm charts for workload packaging','Argo CD GitOps deployment workflows','Grafana monitoring'],demo:'',github:'https://github.com/sachin24284/k8s-argocd-cd',accent:'#ff9db0'},
    {title:'Terraform & CI/CD Infrastructure Automation',category:'Infrastructure as Code',description:'Automated the build and deployment pipeline and the full infrastructure lifecycle for zero-touch VM provisioning.',stack:['Terraform','Azure DevOps','Azure Site Recovery','Azure Backup'],features:['Azure DevOps CI/CD for infrastructure','Zero-touch VM provisioning','Site Recovery and Backup configured against RPO/RTO targets'],demo:'',github:'',accent:'#6ee7b7'},
    {title:'Terraform VM Deployment Automation',category:'Infrastructure as Code',description:'Provisioned and configured Azure VMs end to end with reusable Terraform configurations for production deployments.',stack:['Terraform','Azure Virtual Machines'],features:['Reusable Terraform configurations','Removed manual provisioning steps','Reduced deployment time'],demo:'',github:'',accent:'#ffc078'},
    {title:'Azure Subscription Migration',category:'Cloud Migration · In progress',description:'Building a new Azure subscription and migrating resources from an existing subscription as part of a production cloud migration. This work is ongoing.',stack:['Azure','Terraform','Cloud Migration'],features:['New subscription build','Infrastructure discovery and ownership identification','Dependency validation and stakeholder coordination'],demo:'',github:'',accent:'#c4a4ff'}
  ],
  skills: ['Microsoft Azure','AWS','Terraform','Kubernetes (AKS · EKS)','Docker & Helm','CI/CD: Azure DevOps, GitHub Actions, Jenkins','GitOps with Argo CD','PowerShell, Python & Bash','Observability: Splunk, Grafana, Azure Monitor','DNS & Certificate Management','Ansible & CloudFormation','AI-Assisted Automation'],
  journey: [
    {title:'Platform Engineer · Blackbaud',period:'May 2025 – Present · Hyderabad, India',detail:'Cloud Cost Optimization Lead. Wrote 20+ production PowerShell and Python scripts for logging, certificate, agent and security tooling work across the server fleet, and built an AI agent that cut manual DNS work by 90%. Delivered a 30% Azure cost reduction, migrated 200+ VMs to the Azure Monitor Agent, tagged 2,000+ AWS virtual machines for ownership through Terraform, removed 5,000+ dangling DNS records, and lead and mentor a team of 5.'},
    {title:'Technical Support Engineer, Azure Cloud · Adaequare Info Pvt Ltd',period:'Jul 2024 – Jan 2025 · Hyderabad, India',detail:'Maintained enterprise Azure infrastructure (VMs, VNets, NSGs, load balancers, VPN gateways, ExpressRoute) on a 24x7 on-call rotation. Automated provisioning with Terraform and Azure DevOps pipelines, configured Azure Backup and Site Recovery against RPO/RTO targets, and designed a secure multi-region VNet topology with centralized monitoring in Azure Log Analytics.'},
    {title:'System Engineer · Web Shark Web Services',period:'Nov 2022 – Jul 2024 · Bangalore, India',detail:'Delivered infrastructure and desktop support for 365+ users in a Windows domain environment. Managed on-premises Windows Server and Active Directory, resolved ServiceNow tickets and cleared the backlog, and coordinated backup and disaster-recovery escalations.'}
  ],
  milestones: [
    {title:'Azure Administrator Associate',organization:'MICROSOFT CERTIFIED',detail:'AZ-104'},
    {title:'DevOps Engineer Expert',organization:'MICROSOFT CERTIFIED',detail:'AZ-400'},
    {title:'Azure AI Engineer Associate',organization:'MICROSOFT CERTIFIED',detail:''},
    {title:'Solutions Architect – Associate',organization:'AWS CERTIFIED',detail:'SAA-C03'},
    {title:'DevOps Engineer – Professional',organization:'AWS CERTIFIED',detail:'DOP-C02'},
    {title:'Cloud Practitioner Essentials',organization:'AWS',detail:''}
  ],
  education: [
    {school:'JNTUH',degree:'B.Tech, Aeronautical Engineering',period:'2021'},
    {school:'SG Govt Polytechnic College',degree:'Diploma, Mechanical Engineering',period:'2018'}
  ],
  credentials: []
};
