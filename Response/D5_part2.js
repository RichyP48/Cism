let questions = [
    { 
        question : '596 A root kit was used to capture detailed accounts receivable information. To ensure admissibility ofevidence from a legal standpoint, once the incident was identified and the server isolated, the nextstep should be to:',
        choice1 : 'document how the attack occurred.',
        choice2 : 'notify law enforcement.',
        choice3 : 'take an image copy of the media.',
        choice4 : 'close the accounts receivable system.',
        
        answer : 3 //<br>  Explanation:', Taking an image copy of the media is a recommended practice to ensure legal admissibility.', All ofthe other choices are subsequent and may be supplementary.',
        
    },{ 
        question : '597 When collecting evidence for forensic analysis, it is important to:',
        choice1 : 'ensure the assignment of qualified personnel.',
        choice2 : 'request the IT department do an image copy.',
        choice3 : 'disconnect from the network and isolate the affected devices.',
        choice4 : 'ensure law enforcement personnel are present before the forensic analysis commences.',
        
        answer : 1 //<br>  Explanation:', Without the initial assignment of forensic expertise, the required levels of evidence may not bepreservechoice4 : 'In choice choice2 : 'the IT department is unlikely to have that level of expertise and should,thus, be prevented from taking action.', Choice C may be a subsequent necessity that comes afterchoice choice1 : 'Choice D, notifying law enforcement, will likely occur after the forensic analysis has beencompleted.',
        
    },{ 
        question : '598 What is the BEST method for mitigating against network denial of service (DoS) attacks?',
        choice1 : 'Ensure all servers are up-to-date on OS patches',
        choice2 : 'Employ packet filtering to drop suspect packets',
        choice3 : 'Implement network address translation to make internal addresses nonroutable',
        choice4 : 'Implement load balancing for Internet facing devices',
        
        answer : 2 //<br>  Explanation:', Packet filtering techniques are the only ones which reduce network congestion caused by anetwork denial of service (DoS) attack.', Patching servers, in general, will not affect network traffic.',Implementing network address translation and load balancing would not be as effective inmitigating most network DoS attacks.',
        
    },{ 
        question : '599 To justify the establishment of an incident management team, an information security managerwould find which of the following to be the MOST effective?',
        choice1 : 'Assessment of business impact of past incidents',
        choice2 : 'Need of an independent review of incident causes',
        choice3 : 'Need for constant improvement on the security level',
        choice4 : 'Possible business benefits from incident impact reduction',
        
        answer : 4 //<br>  Explanation:', Business benefits from incident impact reduction would be the most important goal for establishingan incident management team.', The assessment of business impact of past incidents would needto be completed to articulate the benefits.', Having an independent review benefits the incidentmanagement process.', The need for constant improvement on the security level is a benefit to theorganization.',
    
},{ 
    question : '600A database was compromised by guessing the password for a shared administrative account andconfidential customer information was stolen.The information security manager was able to detectthis breach by analyzing which of the following?',
    choice1 : 'Invalid logon attempts',
    choice2 : 'Write access violations',
    choice3 : 'Concurrent logons',
    choice4 : 'Firewall logs',
    
    answer : 1 //<br>  Explanation:', Since the password for the shared administrative account was obtained through guessing, it isprobable that there were multiple unsuccessful logon attempts before the correct password wasdeducechoice4 : 'Searching the logs for invalid logon attempts could, therefore, lead to the discovery ofthis unauthorized activity.', Because the account is shared, reviewing the logs for concurrent logonswould not reveal unauthorized activity since concurrent usage is common in this situation.', Writeaccess violations would not necessarily be observed since the information was merely copied andnot alterechoice4 : 'Firewall logs would not necessarily contain information regarding logon attempts.',
    
},{ 
    question : '601 Which of the following is an example of a corrective control?',
    choice1 : 'Diverting incoming traffic upon responding to the denial of service (DoS) attack',
    choice2 : 'Filtering network traffic before entering an internal network from outside',
    choice3 : 'Examining inbound network traffic for viruses',
    choice4 : 'Logging inbound network traffic',
    
    answer : 1 //<br>  Explanation:', Diverting incoming traffic corrects the situation anchoice4 : 'therefore, is a corrective control.', Choice B is apreventive control.', Choices C and D are detective controls.',
    
},{ 
    question : '602 To determine how a security breach occurred on the corporate network, a security manager looks at the logs of various devices. Which of the following BEST facilitates the correlation and review ofthese logs?',
    choice1 : 'Database server',
    choice2 : 'Domain name server (DNS)',
    choice3 : 'Time server',
    choice4 : 'Proxy server',
    
    answer : 3 //<br>  Explanation:', To accurately reconstruct the course of events, a time reference is needed and that is provided bythe time server.', The other choices would not assist in the correlation and review1 of these logs.',
    
},{ 
    question : '603 An organization has been experiencing a number of network-based security attacks that all appearto originate internally.The BEST course of action is to:',
    choice1 : 'require the use of strong passwords.',
    choice2 : 'assign static IP addresses.',
    choice3 : 'implement centralized logging software.',
    choice4 : 'install an intrusion detection system (IDS).',
    
    answer : 4 //<br>  Explanation:', Installing an intrusion detection system (IDS) will allow the information security manager to betterpinpoint the source of the attack so that countermeasures may then be taken.', An IDS is not limitedto detection of attacks originating externally.', Proper placement of agents on the internal networkcan be effectively used to detect an internally based attack.', Requiring the use of strong passwordswill not be sufficiently effective against a network-based attack.', Assigning IP addresses would notbe effective since these can be spoofechoice4 : 'Implementing centralized logging software will notnecessarily provide information on the source of the attack.',
    
},{ 
    question : '604 A serious vulnerability is reported in the firewall software used by an organization. Which of thefollowing should be the immediate action of the information security manager?',
    choice1 : 'Ensure that all OS patches are up-to-date',
    choice2 : 'Block inbound traffic until a suitable solution is found',
    choice3 : 'Obtain guidance from the firewall manufacturer',
    choice4 : 'Commission a penetration test',
    
    answer : 3 //<br>  Explanation:', The best source of information is the firewall manufacturer since the manufacturer may have apatch to fix the vulnerability or a workaround solution.', Ensuring dial all OS patches are up-to-dateis a best practice, in general, but will not necessarily address the reported vulnerability.', Blockinginbound traffic may not be practical or effective from a business perspective.', Commissioning apenetration test will take too much time and will not necessarily provide a solution for correctiveactions.',
    
},{ 
    question : '605 An organization keeps backup tapes of its servers at a warm site.To ensure that the tapes areproperly maintained and usable during a system crash, the MOST appropriate measure theorganization should perform is to:',
    choice1 : 'use the test equipment in the warm site facility to read the tapes.',
    choice2 : 'retrieve the tapes from the warm site and test them.',
    choice3 : 'have duplicate equipment available at the warm site.',
    choice4 : 'inspect the facility and inventory the tapes on a quarterly basis.',
    
    answer : 2 //<br>  Explanation:', A warm site is not fully equipped with the company's main systems; therefore, the tapes should betested using the company's production systems.', Inspecting the facility and checking the tapeinventory does not guarantee that the tapes are usable.',
    
},{ 
    question : '606 Which of the following processes is critical for deciding prioritization of actions in a businesscontinuity plan?',
    choice1 : 'Business impact analysis (BIA)',
    choice2 : 'Risk assessment',
    choice3 : 'Vulnerability assessment',
    choice4 : 'Business process mapping',
    
    answer : 1 //<br>  Explanation:', A business impact analysis (BIA) provides results, such as impact from a security incident andrequired response times.', The BIA is the most critical process for deciding which part of theinformation system/ business process should be given prioritization in case of a security incident.',Risk assessment is a very important process for the creation of a business continuity plan.', Riskassessment provides information on the likelihood of occurrence of security incidence and assistsin the selection of countermeasures.', but not in the prioritization.', As in choice B, a vulnerabilityassessment provides information regarding the security weaknesses of the system, supporting therisk analysis process.', Business process mapping facilitates the creation of the plan by providingmapping guidance on actions after the decision on critical business processes has been made-translating business prioritization to IT prioritization.', Business process mapping does not help inmaking a decision, but in implementing a decision.',
    
},{
    question : '607 In addition to backup data, which of the following is the MOST important to store offsite in theevent of a disaster?',
    choice1 : 'Copies of critical contracts and service level agreements (SLAs)',
    choice2 : 'Copies of the business continuity plan',
    choice3 : 'Key software escrow agreements for the purchased systems',
    choice4 : 'List of emergency numbers of service providers',
    
    answer : 2 //<br>  Explanation:', Without a copy of the business continuity plan, recovery efforts would be severely hampered ormay not be effective.', All other choices would not be as immediately critical as the businesscontinuity plan itself.', The business continuity plan would contain a list of the emergency numbersof service providers.',
    
},{
    question : '608 An organization has learned of a security breach at another company that utilizes similar technology. The FIRST thing the information security manager should do is:',
    
    choice1 : 'assess the likelihood of incidents from the reported cause.',
    choice2 : 'discontinue the use of the vulnerable technology.',
    choice3 : 'report to senior management that the organization is not affected.',
    choice4 : 'remind staff that no similar security breaches have taken place.',
    
    answer : 1 //<br>  Explanation:', The security manager should first assess the likelihood of a similar incident occurring, based onavailable information.', Discontinuing the use of the vulnerable technology would not necessarily bepractical since it would likely be needed to support the business.', Reporting to senior managementthat the organization is not affected due to controls already in place would be premature until theinformation security manager can first assess the impact of the incident.', Until this has beenresearched, it is not certain that no similar security breaches have taken place.',
    
},{ 
    question : '609 Which of the following is the MOST important consideration for an organization interacting with themedia during a disaster?',
    choice1 : 'Communicating specially drafted messages by an authorized person',
    choice2 : 'Refusing to comment until recovery',
    choice3 : 'Referring the media to the authorities',
    choice4 : 'Reporting the losses and recovery strategy to the media',
    
    answer : 1 //<br> Explanation:', Proper messages need to be sent quickly through a specific identified person so that there are norumors or statements made that may damage reputation.', Choices B, C and D are notrecommended until the message to be communicated is made clear and the spokesperson hasalready spoken to the media.',
    
},{ 
    question : '610 During the security review of organizational servers it was found that a file server containing confidential human resources (HR) data was accessible to all user IDs. As a FIRST step, the security manager should:',
    choice1 : 'copy sample files as evidence.',
    choice2 : 'remove access privileges to the folder containing the data.',
    choice3 : 'report this situation to the data owner.',
    choice4 : 'train the HR team on properly controlling file permissions.',
    
    answer : 3 //<br>  Explanation:', The data owner should be notified prior to any action being taken.', Copying sample files asevidence is not advisable since it breaches confidentiality requirements on the file.', Removingaccess privileges to the folder containing the data should be done by the data owner or by thesecurity manager in consultation with the data owner, however, this would be done only afterformally reporting the incident.', Training the human resources (MR) team on properly controllingfile permissions is the method to prevent such incidents in the future, but should take place oncethe incident reporting and investigation activities are completed.',
    
},{ question : '611 If an organization considers taking legal action on a security incident, the information securitymanager should focus PRIMARILY on:',
    choice1 : 'obtaining evidence as soon as possible.',
    choice2 : 'preserving the integrity of the evidence.',
    choice3 : 'disconnecting all IT equipment involved.',
    choice4 : 'reconstructing the sequence of events.',
    
    answer : 2 //<br>  Explanation:', The integrity of evidence should be kept, following the appropriate forensic techniques to obtainthe evidence and a chain of custody procedure to maintain the evidence (in order to be acceptedin a court of law).', All other options are pan of the investigative procedure, but they are not asimportant as preserving the integrity of the evidence.',
    
},{ 
    question : '612 Which of the following has the highest priority when defining an emergency response plan?',
    choice1 : 'Critical data',
    choice2 : 'Critical infrastructure',
    choice3 : 'Safety of personnel',
    choice4 : 'Vital records',
    
    answer : 3 //<br>  Explanation:', The safety of an organization's employees should be the most important consideration givenhuman safety laws.', Human safety is considered first in any process or management practice.', Allof the other choices are secondary.',
    
},{ 
    question : '613 The PRIMARY purpose of involving third-party teams for carrying out post event reviews ofinformation security incidents is to:',
    choice1 : 'enable independent and objective review of the root cause of the incidents.',
    choice2 : 'obtain support for enhancing the expertise of the third-party teams.',
    choice3 : 'identify lessons learned for further improving the information security management process.',
    choice4 : 'obtain better buy-in for the information security program.',
    
    answer : 1 //<br>  Explanation:', It is always desirable to avoid the conflict of interest involved in having the information securityteam carries out the post event review.', Obtaining support for enhancing the expertise of the third-party teams is one of the advantages, but is not the primary driver.', Identifying lessons learned forfurther improving the information security management process is the general purpose of carryingout the post event review.', Obtaining better buy-in for the information security program is not avalid reason for involving third-party teams.',
    
},{ 
    question : '614 The MOST important objective of a post incident review is to:',
    choice1 : 'capture lessons learned to improve the process.',
    choice2 : 'develop a process for continuous improvement.',
    choice3 : 'develop a business case for the security program budget.',
    choice4 : 'identify new incident management tools.',
    
    answer : 1 //<br>  Explanation:', The main purpose of a post incident review is to identify areas of improvement in the process.',Developing a process for continuous improvement is not true in every case.', Developing abusiness case for the security program budget and identifying new incident management toolsmay come from the analysis of the incident, but are not the key objectives.',
    
},{ 
    question : '615 Which of the following is the BEST mechanism to determine the effectiveness of the incidentresponse process?',
    choice1 : 'Incident response metrics',
    choice2 : 'Periodic auditing of the incident response process',
    choice3 : 'Action recording and review',
    choice4 : 'Post incident review',
    
    answer : 4 //<br>  Explanation:', Post event reviews are designed to identify gaps and shortcomings in the actual incident responseprocess so that these gaps may be improved over time.', The other choices will not provide thesame level of feedback in improving the process.',
    
},{ 
    question : '616 The FIRST step in an incident response plan is to:',
    choice1 : 'notify- the appropriate individuals.',
    choice2 : 'contain the effects of the incident to limit damage.',
    choice3 : 'develop response strategies for systematic attacks.',
    choice4 : 'validate the incident.',
    
    answer : 4 //<br>  Explanation:', Appropriate people need to be notified; however, one must first validate the incident.', Containingthe effects of the incident would be completed after validating the incident.', Developing responsestrategies for systematic attacks should have already been developed prior to the occurrence of an incident.',
    
},{ 
    question : '617 An organization has verified that its customer information was recently exposed  Which of thefollowing is the FIRST step a security manager should take in this situation?',
    choice1 : 'Inform senior management.',
    choice2 : 'Determine the extent of the compromise.',
    choice3 : 'Report the incident to the authorities.',
    choice4 : 'Communicate with the affected customers.',
    
    answer : 2 //<br>  Explanation:', Before reporting to senior management, affected customers or the authorities, the extent of theexposure needs to be assessed.',
    
},{
     question : '618 A possible breach of an organization\'s IT system is reported by the project manager. What is theFIRST thing the incident response manager should do?',
    choice1 : 'Run a port scan on the system',
    choice2 : 'Disable the logon ID',
    choice3 : 'Investigate the system logs',
    choice4 : 'Validate the incident',
    
    answer : 4 //<br>  Explanation:', When investigating a possible incident, it should first be validatechoice4 : 'Running a port scan on thesystem, disabling the logon IDs and investigating the system logs may be required based onpreliminary forensic investigation, but doing so as a first step may destroy the evidence.',
    
},{
     question : '619 The PRIMARY consideration when defining recovery time objectives (RTOs) for informationassets is:',
    choice1 : 'regulatory requirements.',
    choice2 : 'business requirements.',
    choice3 : 'financial value.',
    choice4 : 'IT resource availability.',
    
    answer : 2 //<br>  Explanation:', The criticality to business should always drive the decision.', Regulatory requirements could bemore flexible than business needs.', The financial value of an asset could not correspond to itsbusiness value.', While a consideration, IT resource availability is not a primary factor.',
    
},{
     question : '620 What task should be performed once a security incident has been verified?',
    choice1 : 'Identify the incident.',
    choice2 : 'Contain the incident.',
    choice3 : 'Determine the root cause of the incident.',
    choice4 : 'Perform a vulnerability assessment.',
    
    answer : 2 //<br>  Explanation:', Identifying the incident means verifying whether an incident has occurred and finding out moredetails about the incident.', Once an incident has been confirmed (identified), the incidentmanagement team should limit further exposure.', Determining the root cause takes place after theincident has been containechoice4 : 'Performing a vulnerability assessment takes place after the rootcause of an incident has been determined, in order to find new vulnerabilities.',
    
},{ 
    question : '621 An information security manager believes that a network file server was compromised by a hacker.Which of the following should be the FIRST action taken?',
    choice1 : 'Unsure that critical data on the server are backed up.',
    choice2 : 'Shut down the compromised server.',
    choice3 : 'Initiate the incident response process.',
    choice4 : 'Shut down the network.',
    
    answer : 3 //<br>  Explanation:', The incident response process will determine the appropriate course of action.', If the data havebeen corrupted by a hacker, the backup may also be corruptechoice4 : 'Shutting down the server is likelyto destroy any forensic evidence that may exist and may be required by the investigation.', Shuttingdown the network is a drastic action, especially if the hacker is no longer active on the network.',
    
},{ 
    question : '622 An unauthorized user gained access to a merchant\'s database server and customer credit cardinformation. Which of the following would be the FIRST step to preserve and protect unauthorizedintrusion activities?',
    choice1 : 'Shut down and power off the server.',
    choice2 : 'Duplicate the hard disk of the server immediately.',
    choice3 : 'Isolate the server from the network.',
    choice4 : 'Copy the database log file to a protected server.',
    
    answer : 3 //<br>  Explanation:', Isolating the server will prevent further intrusions and protect evidence of intrusion activities left inmemory and on the hard drive.', Some intrusion activities left in virtual memory may be lost if thesystem is shut down.', Duplicating the hard disk will only preserve the evidence on the hard disk,not the evidence in virtual memory, and will not prevent further unauthorized access attempts.',Copying the database log file to a protected server will not provide sufficient evidence should theorganization choose to pursue legal recourse.',
    
},{ 
    question : '623 Which of the following would be a MAJOR consideration for an organization defining its businesscontinuity plan (BCP) or disaster recovery program (DRP)?',
    choice1 : 'Setting up a backup site',
    choice2 : 'Maintaining redundant systems',
    choice3 : 'Aligning with recovery time objectives (RTOs)',
    choice4 : 'Data backup frequency',
    
    answer : 3 //<br>  Explanation:', BCP.','DRP should align with business RTOs.', The RTO represents the amount of time allowed forthe recovery of a business function or resource after a disaster occurs.', The RTO must be takeninto consideration when prioritizing systems for recovery efforts to ensure that those systems thatthe business requires first are the ones that are recovered first.',
    
},{ 
    question : '624 Which of the following would be MOST appropriate for collecting and preserving evidence?',
    choice1 : 'Encrypted hard drives',
    choice2 : 'Generic audit software',
    choice3 : 'Proven forensic processes',
    choice4 : 'Log correlation software',
    
    answer : 3 //<br>  Explanation:', When collecting evidence about a security incident, it is very important to follow appropriateforensic procedures to handle electronic evidence by a method approved by local jurisdictions.', Allother options will help when collecting or preserving data about the incident; however these datamight not be accepted as evidence in a court of law if they are not collected by a method approvedby local jurisdictions.',
    
},{ 
    question : '625 Of the following, which is the MOST important aspect of forensic investigations?',
    choice1 : 'The independence of the investigator',
    choice2 : 'Timely intervention',
    choice3 : 'Identifying the perpetrator',
    choice4 : 'Chain of custody',
    
    answer : 4 //<br>  Explanation:', Establishing the chain of custody is one of the most important steps in conducting forensicinvestigations since it preserves the evidence in a manner that is admissible in court.', Theindependence of the investigator may be important, but is not the most important aspect.', Timelyintervention is important for containing incidents, but not as important for forensic investigation.',Identifying the perpetrator is important, but maintaining the chain of custody is more important inorder to have the perpetrator convicted in court.',
    
},{ 
    question : '626 In the course of examining a computer system for forensic evidence, data on the suspect mediawere inadvertently alterechoice4 : Which of the following should have been the FIRST course of action inthe investigative process?',
    choice1 : 'Perform a backup of the suspect media to new media.',
    choice2 : 'Perform a bit-by-bit image of the original media source onto new media.',
    choice3 : 'Make a copy of all files that are relevant to the investigation.',
    choice4 : 'Run an error-checking program on all logical drives to ensure that there are no disk errors.',
    
    answer : 2 //<br>  Explanation:', The original hard drive or suspect media should never be used as the source for analysis.', Thesource or original media should be physically secured and only used as the master to create a bit-by-bit image.', The original should be stored using the appropriate procedures, depending onlocation.', The image created for forensic analysis should be usechoice4 : 'A backup does not preserve 100percent of the data, such as erased or deleted files and data in slack space—which may be criticalto the investigative process.', Once data from the source are altered, they may no longer beadmissible in court.', Continuing the investigation, documenting the date, time and data altered, areactions that may not be admissible in legal proceedings.', The organization would need to know thedetails of collecting and preserving forensic evidence relevant to their jurisdiction.',
},{ 
    question : '627 Which of the following recovery strategies has the GREATEST chance of failure?',
    
    choice1 : 'Hot site',
    choice2 : 'Redundant site',
    choice3 : 'Reciprocal arrangement',
    choice4 : 'Cold site',
    
    answer : 3 //<br>  Explanation:', A reciprocal arrangement is an agreement that allows two organizations to back up each otherduring a disaster.', This approach sounds desirable, but has the greatest chance of failure due toproblems in keeping agreements and plans up to date.', A hot site is incorrect because it is a sitekept fully equipped with processing capabilities and other services by the vendor.', A redundant siteis incorrect because it is a site equipped and configured exactly like the primary site.', A cold site isincorrect because it is a building having a basic environment such as electrical wiring, airconditioning, flooring, etchoice3 : 'and is ready to receive equipment in order to operate.',
    
},{ 
    question : '628 Recovery point objectives (RPOs) can be used to determine which of the following?',
    choice1 : 'Maximum tolerable period of data loss',
    choice2 : 'Maximum tolerable downtime',
    choice3 : 'Baseline for operational resiliency',
    choice4 : 'Time to restore backups',
    
    answer : 1 //<br>  Explanation:', The RPO is determined based on the acceptable data loss in the case of disruption of operations.',It indicates the farthest point in time prior to the incident to which it is acceptable to recover thedatchoice1 : 'RPO effectively quantifies the permissible amount of data loss in the case of interruption.', Italso dictates the frequency of backups required for a given data set since the smaller theallowable gap in data, the more frequent that backups must occur.',
    
},{ 
    question : '629 Which of the following disaster recovery testing techniques is the MOST cost-effective way todetermine the effectiveness of the plan?',
    choice1 : 'Preparedness tests',
    choice2 : 'Paper tests',
    choice3 : 'Full operational tests',
    choice4 : 'Actual service disruption',
    
    answer : 1 //<br>  Explanation:', Preparedness tests would involve simulation of the entire test in phases and help the team betterunderstand and prepare for the actual test scenario.', Options B, C and D are not cost-effectiveways to establish plan effectiveness.', Paper tests in a walk-through do not include simulation and so there is less learning and it is difficult to obtain evidence that the team has understood the testplan.', Option D is not recommended in most cases.', Option C would require an approval frommanagement is not easy or practical to test in most scenarios and may itself trigger a disaster.',
    
},{ 
    question : '630 When electronically stored information is requested during a fraud investigation, which of thefollowing should be the FIRST priority?',
    choice1 : 'Assigning responsibility for acquiring the data',
    choice2 : 'Locating the data and preserving the integrity of the data',
    choice3 : 'Creating a forensically sound image',
    choice4 : 'Issuing a litigation hold to all affected parties',
    
    answer : 2 //<br>  Explanation:', Locating the data and preserving data integrity is the only correct answer because it representsthe primary responsibility of an investigator and is a complete and accurate statement of the firstpriority.', While assigning responsibility for acquiring the data is a step that should be taken, it is notthe first step or the highest priority.', Creating a forensically sound image may or may not be anecessary step, depending on the type of investigation, but it would never be the first priority.',Issuing a litigation hold to all affected parties might be a necessary step early on in aninvestigation of certain types, but not the first priority.',
    
},{ 
    question : '631 When creating a forensic image of a hard drive, which of the following should be the FIRST step?',
    choice1 : 'Identify a recognized forensics software tool to create the image.',
    choice2 : 'Establish a chain of custody log.',
    choice3 : 'Connect the hard drive to a write blocker.',
    choice4 : 'Generate a cryptographic hash of the hard drive contents.',
    
    answer : 2 //<br>  Explanation:', The first step in any investigation requiring the creation of a forensic image should always be tomaintain the chain of custody.', Identifying a recognized forensics software tool to create the imageis one of the important steps, but it should come after several of the other options.', Connecting thehard drive to a write blocker is an important step, but it must be done after the chain of custodyhas been establishechoice4 : 'Generating a cryptographic hash of the hard drive contents is anotherimportant step, but one that comes after several of the other options.',
    
}
]