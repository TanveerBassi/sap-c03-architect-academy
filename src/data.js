import extracted from './extracted.json';
import raw from './services.psv?raw';
import notesRaw from './skill-notes.psv?raw';
import scenariosRaw from './scenarios.psv?raw';
import multiRaw from './multi.psv?raw';
import fundamentalsRaw from './fundamentals.psv?raw';
export {architectures} from './architectures';
export const guideBase='https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/';
export const guide=guideBase+'solutions-architect-professional-03.html';
export const scopeUrl=guideBase+'sap-03-in-scope-services.html';
export const domainNames=['Cloud architecture','Security & governance','Cost optimisation','Resilience & migration','Operations & automation'];
export const domainFull=['Architecture Design and Implementation Built for the Cloud','Security, Compliance, and Governance','Cost-Optimized Architecture Design','Resilience, Migration, and Business Continuity','Operational Excellence and Automation'];
export const colors=['#417adc','#8c6ac8','#159d83','#d79731','#cb607c'];
export const weights=[25,25,15,15,20];
export const tasks={
'1.1':'Cloud-native application architecture','1.2':'AI and ML integration','1.3':'Hybrid cloud integration','1.4':'Network architecture','1.5':'Data, storage and databases',
'2.1':'Identity security','2.2':'Encryption and key management','2.3':'Multi-account governance','2.4':'Compliance architecture','2.5':'Responsible AI and security',
'3.1':'Pricing and purchasing models','3.2':'Network and transfer cost','3.3':'Cost allocation and visibility','3.4':'Storage and database cost',
'4.1':'Migration and modernisation','4.2':'Disaster recovery','4.3':'Business continuity and resilience',
'5.1':'Infrastructure as code','5.2':'CI/CD and DevSecOps','5.3':'Observability and monitoring','5.4':'Operational automation and resilience'};
const primary={ 'Cloud Financial Management':3,'Security, Identity, and Compliance':2,'Migration and Transfer':4,'Testing and Resilience':4,'Developer Tools':5,'Management and Governance':5};
const domainOverrides={'AWS CloudTrail':2,'AWS Config':2,'AWS Control Tower':2,'AWS Organizations':2,'AWS Resource Access Manager (AWS RAM)':2,'AWS Resilience Hub':4,'AWS Backup':4,'AWS Elastic Disaster Recovery':4,'AWS Compute Optimizer':3,'AWS Network Firewall':2,'AWS Directory Service':2,'AWS Secrets Manager':2};
const urls={'timestream':'https://docs.aws.amazon.com/timestream/','data-transfer-terminal':'https://aws.amazon.com/data-transfer-terminal/','transform':'https://aws.amazon.com/transform/','opensearch-service':'https://aws.amazon.com/opensearch-service/','clean-rooms':'https://aws.amazon.com/clean-rooms/','ec2/instance-types/local-zones':'https://aws.amazon.com/about-aws/global-infrastructure/localzones/','ec2/pricing/reserved-instances':'https://aws.amazon.com/ec2/pricing/reserved-instances/','dms/schema-conversion':'https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_Welcome.html','mgn':'https://docs.aws.amazon.com/mgn/latest/ug/what-is-application-migration-service.html','iam':'https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html','fargate':'https://aws.amazon.com/fargate/','otel':'https://aws-otel.github.io/','aws-cost-management':'https://docs.aws.amazon.com/cost-management/latest/userguide/what-is-costmanagement.html','vpn':'https://aws.amazon.com/vpn/','disaster-recovery':'https://aws.amazon.com/disaster-recovery/','cdk':'https://docs.aws.amazon.com/cdk/v2/guide/home.html','vpc/lattice':'https://aws.amazon.com/vpc/lattice/'};
export const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const split=s=>s.trim().split('\n').filter(Boolean).map(l=>l.split('|'));
export const services=split(raw).map(([name,product,summary,mechanics,scenario,tradeoff,related])=>{const category=extracted.services.find(x=>x.name===name).category;return {id:slug(name),name,product,summary,mechanics,scenario,tradeoff,related:related.split(';'),category,domain:domainOverrides[name]||primary[category]||1,source:urls[product]||'https://aws.amazon.com/'+product+'/',type:'service'}});
export const byName=Object.fromEntries(services.map(s=>[s.name,s]));
export const byId=Object.fromEntries(services.map(s=>[s.id,s]));
const aliases={'Amazon MSK':'Amazon Managed Streaming for Apache Kafka (Amazon MSK)','AWS IAM':'IAM','AWS Resource Access Manager (RAM)':'AWS Resource Access Manager (AWS RAM)','AWS Transit Gateway (TGW)':'AWS Transit Gateway','AWS Direct Connect (DX)':'AWS Direct Connect','AWS Database Migration Service (DMS)':'AWS DMS','AWS Schema Conversion Tool (SCT)':'AWS SCT','AWS Transform MGN':'AWS Transform MGN (previously known as AWS Application Migration Service)','AWS Cost and Usage Report (CUR)':'AWS Cost and Usage Report','AWS Elastic Disaster Recovery (DRS)':'AWS Elastic Disaster Recovery','AWS Fault Injection Service (FIS)':'AWS Fault Injection Service','AWS Distro for OpenTelemetry (ADOT)':'AWS Distro for OpenTelemetry','AWS Systems Manager (SSM)':'AWS Systems Manager','Reserved Instances (RIs)':'Reserved Instances'};
const catDomain=c=>/security|IAM|multi-account/i.test(c)?2:/cost/i.test(c)?3:/migration|disaster/i.test(c)?4:/automation|monitoring/i.test(c)?5:1;
const sourceForCategory=c=>({2:'https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html',3:'https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html',4:'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html',5:'https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/welcome.html'})[catDomain(c)]||'https://docs.aws.amazon.com/decision-guides/';
const clean=s=>s.replace(/Postg reSQL/g,'PostgreSQL').replace(/\s+/g,' ').trim();
const uniq=new Map();
for(const t of extracted.rows){
 if(byName[t.title]||aliases[t.title]||(t.exam===t.summary&&[12,20].includes(t.page)))continue;
 if(!uniq.has(t.title))uniq.set(t.title,{...t,summary:clean(t.summary),exam:clean(t.exam),id:'topic-'+slug(t.title),name:t.title,domain:catDomain(t.category),type:'concept',source:sourceForCategory(t.category)});
}
for(const [title,category,summary,exam] of split(fundamentalsRaw)){if(!uniq.has(title))uniq.set(title,{title,name:title,category,summary,exam,id:'topic-'+slug(title),domain:catDomain(category),type:'concept',source:sourceForCategory(category),page:null})}
export const concepts=[...uniq.values()];
export const categories=[...new Set(services.map(s=>s.category))];
export const conceptCategories=[...new Set(concepts.map(s=>s.category))];
const notes=Object.fromEntries(split(notesRaw));
export const skills=extracted.skills.map(s=>({...s,domain:+s.id[0],task:s.id.split('.').slice(0,2).join('.'),note:notes[s.id],name:s.text.split(/ \(for example| such as /)[0].replace(/\.$/,'')}));
export const keywords=[...extracted.keywords,...extracted.rows.filter(t=>t.exam===t.summary&&[12,20].includes(t.page)).map(t=>({clue:t.title,answer:t.summary}))];
export const outScope=['Amazon Managed Blockchain','Amazon Lightsail','Amazon RDS Custom for Oracle','AWS Device Farm','Amazon GameLift','Amazon Comprehend Medical','Amazon Transcribe Medical','AWS DeepComposer','AWS DeepRacer','Amazon Interactive Video Service','AWS Elemental MediaConvert','AWS Elemental MediaLive','Amazon Braket','AWS Ground Station'];
export const sources=[
['SAP-C03 official guide',guide,'Primary blueprint • five domains, task statements and scoring'],
['In-scope and out-of-scope list',scopeUrl,'Inventory of named AWS offerings; non-exhaustive'],
['AWS Decision Guides','https://docs.aws.amazon.com/decision-guides/','Compare services using architectural requirements'],
['AWS Well-Architected Framework','https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html','Six pillars and design best practices'],
['AWS Architecture Center','https://aws.amazon.com/architecture/','Reference designs and architecture patterns'],
['AWS Prescriptive Guidance','https://aws.amazon.com/prescriptive-guidance/','Practical implementation patterns and migration'],
['AWS service documentation','https://docs.aws.amazon.com/','Detailed service operation and configuration'],
['SQS, SNS and EventBridge decision guide','https://docs.aws.amazon.com/decision-guides/latest/decision-guides/sns-or-sqs-or-eventbridge.html','Message buffering, fan-out and event routing'],
['IAM policy evaluation','https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html','Explicit denies and effective permission boundaries'],
['Recovery strategy guidance','https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html','RTO/RPO-based DR strategy selection'],
['AWS pricing','https://aws.amazon.com/pricing/','Always verify regional prices and availability'],
['Certification page','https://aws.amazon.com/certification/certified-solutions-architect-professional/','Exam registration and preparation'],
];
export const comparisons=[
['Compute choices','Amazon EC2','AWS Lambda','AWS Fargate','AWS Elastic Beanstalk'],
['Container orchestration','Amazon ECS','Amazon EKS','Amazon ECR','AWS Fargate'],
['Queue, topic, bus and stream','Amazon SQS','Amazon SNS','Amazon EventBridge','Amazon Kinesis Data Streams','Amazon MSK'],
['Block, file and object storage','Amazon EBS','Amazon EFS','Amazon FSx','Amazon S3'],
['Transactional databases','Amazon RDS','Amazon Aurora','Amazon DynamoDB','Amazon DocumentDB'],
['In-memory data','Amazon ElastiCache','Amazon MemoryDB','Amazon DynamoDB'],
['Data lake and analytics','Amazon Athena','Amazon Redshift','AWS Glue','Amazon EMR','AWS Lake Formation'],
['Private networking','Amazon VPC','AWS Transit Gateway','AWS PrivateLink','Amazon VPC Lattice','AWS Cloud WAN'],
['Hybrid connectivity','AWS Direct Connect','AWS VPN','AWS Transit Gateway'],
['Global delivery','Amazon CloudFront','AWS Global Accelerator','Amazon Route 53'],
['API ingress','Elastic Load Balancing (ELB)','Amazon API Gateway','Amazon CloudFront'],
['Identity and authorization','IAM','Amazon Cognito','AWS Directory Service','Amazon Verified Permissions','AWS Verified Access'],
['Keys and certificates','AWS KMS','AWS CloudHSM','AWS Certificate Manager (ACM)','AWS Secrets Manager'],
['Traffic protection','AWS WAF','AWS Shield','AWS Network Firewall'],
['Security monitoring','Amazon GuardDuty','Amazon Inspector','AWS Security Hub','Amazon Security Lake'],
['Operational telemetry','Amazon CloudWatch','AWS CloudTrail','AWS Config','AWS X-Ray'],
['Multi-account governance','AWS Organizations','AWS Control Tower','AWS Resource Access Manager (AWS RAM)'],
['Data movement','AWS DataSync','AWS Storage Gateway','AWS Transfer Family','AWS Data Transfer Terminal'],
['Migration and recovery','AWS Transform MGN (previously known as AWS Application Migration Service)','AWS DMS','AWS SCT','AWS Elastic Disaster Recovery','AWS Transform'],
['Costs and commitment','AWS Cost Explorer','AWS Budgets','AWS Cost and Usage Report','Reserved Instances','Savings Plans'],
['Infrastructure and deployment','AWS CDK','AWS CloudFormation','AWS CodePipeline','AWS CodeBuild','AWS CodeDeploy'],
['GenAI and ML','Amazon Bedrock','Amazon SageMaker AI'],
['Resilience tools','AWS Backup','AWS Elastic Disaster Recovery','AWS Resilience Hub','AWS Fault Injection Service']
].map(([title,...names])=>({title,names:names.map(n=>aliases[n]||n).filter(n=>byName[n])}));
export const featureComparisons=[
['SQS delivery',['Amazon SQS Standard','Amazon SQS FIFO']],['Workflow execution',['AWS Step Functions Standard','AWS Step Functions Express','Lambda durable functions']],['Storage class',['S3 Standard','S3 Intelligent-Tiering','S3 Standard-IA','S3 One Zone-IA','Glacier Instant Retrieval','Glacier Flexible Retrieval','Glacier Deep Archive','S3 Express One Zone']],['EBS volumes',['gp3','gp2','io2 / io1','st1','sc1']],['High availability and read scaling',['RDS Multi-AZ','RDS read replicas','Aurora Global Database','DynamoDB global tables']],['Load balancing',['Application Load Balancer (ALB)','Network Load Balancer (NLB)','Gateway Load Balancer (GWLB)']],['Network security',['Security groups','Network ACLs','VPC Flow Logs']],['Endpoint types',['Gateway endpoints','Interface endpoints','VPC Peering']],['IAM policy boundaries',['Identity-based policy','Resource-based policy','Trust policy','Service Control Policy (SCP)','Resource Control Policy (RCP)','Permissions boundary','Session policy']],['DR strategies',['Backup and restore','Pilot light','Warm standby','Multi-site active/active']],['Migration 7 Rs',['Rehost','Replatform','Refactor','Repurchase','Relocate','Retain','Retire']],['Deployment strategies',['All-at-once','Rolling','Blue/green','Canary','Linear']],['Scaling strategies',['Target tracking','Scheduled scaling','Predictive scaling','Step scaling']],['Inference modes',['SageMaker real-time inference','SageMaker asynchronous inference','SageMaker serverless inference','SageMaker batch transform']]
].map(([title,names])=>({title,items:names.map(n=>concepts.find(c=>c.name===n)).filter(Boolean)})).filter(x=>x.items.length>=2);
const seeded=(a,seed)=>{let b=[...a];let n=seed+1;for(let i=b.length-1;i>0;i--){n=(n*9301+49297)%233280;let j=n%(i+1);[b[i],b[j]]=[b[j],b[i]]}return b};
const question=(id,domain,task,prompt,options,correct,expl,kind,lesson,source,seed)=>({id,domain,task,prompt,options:seeded(options.map((text,i)=>({text,correct:correct.includes(i),explanation:expl[i]})),seed),kind,lesson,source});
const scenarioQ=split(scenariosRaw).map(([task,prompt,...rest],i)=>question('scenario-'+i,+task[0],task,prompt,rest.slice(0,4),[0],rest.slice(4,8),'Architecture scenario',null,guideBase+'solutions-architect-professional-03-domain'+task[0]+'.html',i+1000));
const multiQ=split(multiRaw).map(([task,prompt,...rest],i)=>question('multiple-'+i,+task[0],task,prompt,rest.slice(0,5),[0,1],[rest[5],rest[5],...rest.slice(6,9)],'Multiple response',null,guideBase+'solutions-architect-professional-03-domain'+task[0]+'.html',i+700));
const svcQ=services.map((s,i)=>{const alternatives=s.related.map(n=>byName[n]).filter(Boolean); const choices=[s,...alternatives];for(const other of services.filter(x=>x.id!==s.id&&x.category===s.category))if(choices.length<4&&!choices.includes(other))choices.push(other);for(const other of services)if(choices.length<4&&!choices.includes(other))choices.push(other);return question('service-'+s.id,s.domain,null,s.scenario+' Which offering best matches the core requirement?',choices.map(x=>x.name),[0],choices.map((x,j)=>j===0?s.mechanics+' '+s.tradeoff:x.summary+' '+x.tradeoff),'Service selection',s.id,s.source,i+10)});
const topicQ=concepts.map((s,i)=>{const alternatives=seeded(concepts.filter(x=>x.id!==s.id&&x.category===s.category&&x.summary!==s.summary),i+77).slice(0,3);if(alternatives.length<3)return null;return question('recall-'+s.id,s.domain,null,'Which term matches this description? '+s.summary,[s,...alternatives].map(x=>x.name),[0],[s,...alternatives].map(x=>x.summary+' '+(x.exam!==x.summary?x.exam:'')),'Concept recall',s.id,s.source,i+900)}).filter(Boolean);
const skillQ=skills.map((s,i)=>{let alt=seeded(skills.filter(x=>x.id!==s.id&&x.task===s.task),i+3).slice(0,3); if(alt.length<3)alt=[...alt,...seeded(skills.filter(x=>x.domain===s.domain&&x.task!==s.task),i+6).slice(0,3-alt.length)];let arr=[s,...alt];return question('skill-'+s.id,s.domain,s.task,'Which design guidance addresses this exam objective most directly? '+s.name+'?',arr.map(x=>x.note),[0],arr.map(x=>x.id===s.id?'This matches skill '+s.id+'. '+s.note:'This primarily addresses '+x.name.toLowerCase()+'.'),'Skill check',null,guideBase+'solutions-architect-professional-03-domain'+s.domain+'.html',i+1100)});
export const questions=[...scenarioQ,...multiQ,...svcQ,...skillQ,...topicQ];
export const flashcards=[...services.map(s=>({id:'f-'+s.id,front:s.name,back:s.summary+'\n\n'+s.mechanics+'\n\nExam decision: '+s.tradeoff,domain:s.domain,lesson:s.id})),...concepts.map(c=>({id:'f-'+c.id,front:c.name,back:c.summary+(c.exam!==c.summary?'\n\nExam focus: '+c.exam:''),domain:c.domain,lesson:c.id})),...skills.map(s=>({id:'f-skill-'+s.id,front:s.name,back:s.note,domain:s.domain}))];
export const allLessons=[...services,...concepts,...skills.map(s=>({...s,id:'skill-'+s.id,type:'skill',summary:s.note}))];
export function linkedTopics(service){
 const key=service.name.replace(/^(Amazon|AWS) /,'').split(' (')[0].toLowerCase();
 const keys=service.name==='IAM'?['iam','policy','boundary','external id','saml','scim','oidc','abac','rbac']:service.name==='Amazon S3'?['s3','glacier','sse-','dsse-']:service.name==='AWS Step Functions'?['step functions','durable functions']:service.name==='Amazon Bedrock'?['bedrock','agentcore','rag','embeddings','vector database','foundation model','prompt caching']:service.name==='Amazon EC2'?['ec2','instance','placement group','graviton','capacity reservation']:service.name==='AWS KMS'?['kms','ml-dsa','ml-kem','envelope encryption']:service.name==='AWS Systems Manager'?['ssm','systems manager','session manager','runbook']:[key];
 return concepts.filter(t=>keys.some(k=>t.name.toLowerCase().includes(k))).slice(0,20);
}
