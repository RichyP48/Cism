window.questions = [
    { 
        question : '545 Which of the following should be determined FIRST when establishing a business continuityprogram?',
        choice1 : 'Cost to rebuild information processing facilities',
        choice2 : 'Incremental daily cost of the unavailability of systems',
        choice3 : 'Location and cost of offsite recovery facilities',
        choice4 : 'Composition and mission of individual recovery teams',
        
        answer : 2 //<br>  Explanation:', Prior to creating a detailed business continuity plan, it is important to determine the incremental daily cost of losing different systems.', This will allow recovery time objectives to be determinedwhich, in turn, affects the location and cost of offsite recovery facilities, and the composition andmission of individual recovery teams.', Determining the cost to rebuild information processingfacilities would not be the first thing to determine.',
        
    },{ 
        question : '546 A desktop computer that was involved in a computer security incident should be secured asevidence by:',
        choice1 : 'disconnecting the computer from all power sources.',
        choice2 : 'disabling all local user accounts except for one administrator.',
        choice3 : 'encrypting local files and uploading exact copies to a secure server.',
        choice4 : 'copying all files using the operating system (OS) to write-once media.',
        
        answer : 1 //<br>  Explanation:', To preserve the integrity of the desktop computer as an item of evidence, it should be immediatelydisconnected from all sources of power.', Any attempt to access the information on the computer bycopying, uploading or accessing it remotely changes the operating system (OS) and temporaryfiles on the computer and invalidates it as admissible evidence.',
        
    },{ 
        question : '547 A company has a network of branch offices with local file/print and mail servers; each branchindividually contracts a hot site. Which of the following would be the GREATEST weakness inrecovery capability?',
        choice1 : 'Exclusive use of the hot site is limited to six weeks',
        choice2 : 'The hot site may have to be shared with other customers',
        choice3 : 'The time of declaration determines site access priority',
        choice4 : 'The provider services all major companies in the area',
        
        answer : 4 //<br>  Explanation:', Sharing a hot site facility is sometimes necessary in the case of a major disaster.', Also, first come,first served usually determines priority of access based on general industry practice.', Access to a hot site is not indefinite; the recovery plan should address a long-term outage.', In case of adisaster affecting a localized geographical area, the vendor's facility and capabilities could beinsufficient for all of its clients, which will all be competing for the same resource.', Preference willlikely be given to the larger corporations, possibly delaying the recovery of a branch that will likelybe smaller than other clients based locally.',
        
    },{ 
        question : '548 Which of the following actions should be taken when an online trading company discovers anetwork attack in progress?',
        choice1 : 'Shut off all network access points',
        choice2 : 'Dump all event logs to removable media',
        choice3 : 'Isolate the affected network segment',
        choice4 : 'Enable trace logging on all event',
        
        answer : 3 //<br>  Explanation:', Isolating the affected network segment will mitigate the immediate threat while allowing unaffectedportions of the business to continue processing.', Shutting off all network access points wouldcreate a denial of service that could result in loss of revenue.', Dumping event logs and enablingtrace logging, while perhaps useful, would not mitigate the immediate threat posed by the networkattack.',
    
},{ 
    question : '549 The BEST method for detecting and monitoring a hacker\'s activities without exposing informationassets to unnecessary risk is to utilize:',
    choice1 : 'firewalls.',
    choice2 : 'bastion hosts.',
    choice3 : 'decoy files.',
    choice4 : 'screened subnets.',
    
    answer : 3 //<br>  Explanation:', Decoy files, often referred to as honcypots, are the best choice for diverting a hacker away from critical files and alerting security of the hacker's presence.', Firewalls and bastion hosts attempt tokeep the hacker out, while screened subnets or demilitarized zones (DM/.',s) provide a middle ground between the trusted internal network and the external untrusted Internet.',
    
},{ 
    question : '550 The FIRST priority when responding to a major security incident is:',
    choice1 : 'documentation.',
    choice2 : 'monitoring.',
    choice3 : 'restoration.',
    choice4 : 'containment.',
    
    answer : 4 //<br>  Explanation:', The first priority in responding to a security incident is to contain it to limit the impact.',Documentation, monitoring and restoration are all important, but they should follow containment.',
    
},{ 
    question : '551 Which of the following is the MOST important to ensure a successful recovery?',
    choice1 : 'Backup meda is stored offsite', 
    choice2 : 'Recovery location is scure and accessible', 
    choice3 : 'More than one ht site is available', 
    choice4 : 'Network alternate links re regularly tested', 
    
    answer : 1 //<br>  Explanation:', Unless backup media are available, all other preparations become meaningless.', Recovery sitelocation and security are important, but would not prevent recovery in a disaster situation.', Havinga secondary hot site is also important, but not as important as having backup media available.',Similarly, alternate data communication lines should be tested regularly and successfully but,again, this is not as critical.',
    
},{ 
    question : '552 Which of the following is the MOST important element to ensure the success of a disasterrecovery test at a vendor-provided hot site?',
    choice1 : 'Tests are sheduled on weekends', 
    choice2 : 'Network IP addrsses are predefined', 
    choice3 : 'Equipment at the ht site is identical', 
    choice4 : 'Business management atively participates', 
    
    answer : 4 //<br>  Explanation:', Disaster recovery testing requires the allocation of sufficient resources to be successful.', Withoutthe support of management, these resources will not be available, and testing will suffer as aresult.', Testing on weekends can be advantageous but this is not the most important choice.', As vendor-provided hot sites are in a state of constant change, it is not always possible to havenetwork addresses defined in advance.', Although it would be ideal to provide for identicalequipment at the hot site, this is not always practical as multiple customers must be served andequipment specifications will therefore vary.',
    
},{ 
    question : '553 At the conclusion of a disaster recovery test, which of the following should ALWAYS be performedprior to leaving the vendor\'s hot site facility?',
    choice1 : 'Erase data and software from devices',
    choice2 : 'Conduct a meeting to evaluate the test',
    choice3 : 'Complete an assessment of the hot site provider',
    choice4 : 'Evaluate the results from all test scripts',
    
    answer : 1 //<br>  Explanation:', For security and privacy reasons, all organizational data and software should be erased prior todeparture.', Evaluations can occur back at the office after everyone is rested, and the overall resultscan be discussed and compared objectively.',
    
},{ 
    question : '554 An incident response policy must contain:',
    choice1 : 'updated call trees.',
    choice2 : 'escalation criteria.',
    choice3 : 'press release templates.',
    choice4 : 'critical backup files inventory.',
    answer : 2 //<br>  Explanation:', Escalation criteria, indicating the circumstances under which specific actions are to be undertaken,should be contained within an incident response policy.', Telephone trees, press release templatesand lists of critical backup files are too detailed to be included in a policy document.',
    
},{ 
    question : '555 The BEST approach in managing a security incident involving a successful penetration should beto:',
    choice1 : 'allow business processes to continue during the response.',
    choice2 : 'allow the security team to assess the attack profile.',
    choice3 : 'permit the incident to continue to trace the source.',
    choice4 : 'examine the incident response process for deficiencies.',
    
    answer : 1 //<br>  Explanation:', Since information security objectives should always be linked to the objectives of the business, it isimperative that business processes be allowed to continue whenever possible.', Only when there isno alternative should these processes be interruptechoice4 : 'Although it is important to allow the securityteam to assess the characteristics of an attack, this is subordinate to the needs of the business.',Permitting an incident to continue may expose the organization to additional damage.', Evaluatingthe incident management process for deficiencies is valuable but it, too.', is subordinate to allowingbusiness processes to continue.',
    
    },{ question : '556 A post-incident review should be conducted by an incident management team to determine:',
    choice1 : 'relevant electronic evidence.',
    choice2 : 'lessons learned.',
    choice3 : 'hacker\'s identity.',
    choice4 : 'areas affected.',
    
    answer : 2 //<br>  Explanation:', Post-incident reviews are beneficial in determining ways to improve the response process throughlessons learned from the attack.', Evaluating the relevance of evidence, who launched the attack orwhat areas were affected are not the primary purposes for such a meeting because these shouldhave been already established during the response to the incident.',
    
},{ 
    question : '557 An organization with multiple data centers has designated one of its own facilities as the recoverysite.The MOST important concern is the:',
    choice1 : 'communication line capacity between data centers.',
    choice2 : 'current processing capacity loads at data centers.',
    choice3 : 'differences in logical security at each center.',
    choice4 : 'synchronization of system software release versions.',
    
    answer : 2 //<br>  Explanation:', If data centers are operating at or near capacity, it may prove difficult to recover critical operationsat an alternate data center.', Although line capacity is important from a mirroring perspective, this issecondary to having the necessary capacity to restore critical systems.', By comparison, differencesin logical and physical security and synchronization of system software releases are much easierissues to overcome and are, therefore, of less concern.',
    
},{ 
    question : '558 Which of the following is MOST important in determining whether a disaster recovery test issuccessful?',
    choice1 : 'Only business data files from offsite storage are used',
    choice2 : 'IT staff fully recovers the processing infrastructure',
    choice3 : 'Critical business processes are duplicated',
    choice4 : 'All systems are restored within recovery time objectives (RTOs)',
    
    answer : 3 //<br>  Explanation:', To ensure that a disaster recovery test is successful, it is most important to determine whether allcritical business functions were successfully recovered and duplicatechoice4 : 'Although ensuring thatonly materials taken from offsite storage are used in the test is important, this is not as critical indetermining a test's success.', While full recovery of the processing infrastructure is a key recoverymilestone, it does not ensure the success of a test.', Achieving the RTOs is another importantmilestone, but does not necessarily prove that the critical business functions can be conducted,due to interdependencies with other applications and key elements such as data, staff, manualprocesses, materials and accessories, etc.',
    
},{ 
    question : '559 Which of the following is MOST important when deciding whether to build an alternate facility orsubscribe to a third-party hot site?',
    choice1 : 'Cost to build a redundant processing facility and invocation',
    choice2 : 'Daily cost of losing critical systems and recovery time objectives (RTOs)',
    choice3 : 'Infrastructure complexity and system sensitivity',
    choice4 : 'Criticality results from the business impact analysis (BIA)',
    
    answer : 3 //<br>  Explanation:', The complexity and business sensitivity of the processing infrastructure and operations largelydetermines the viability of such an option; the concern is whether the recovery site meets theoperational and security needs of the organization.', The cost to build a redundant facility is notrelevant since only a fraction of the total processing capacity is considered critical at the time ofthe disaster and recurring contract costs would accrue over time.', Invocation costs are not a factorbecause they will be the same regardless.', The incremental daily cost of losing different systemsand the recovery time objectives (RTOs) do not distinguish whether a commercial facility ischosen.', Resulting criticality from the business impact analysis (BIA) will determine the scope andtimeline of the recovery efforts, regardless of the recovery location.',
    
},{ 
    question : '560 A new e-mail virus that uses an attachment disguised as a picture file is spreading rapidly over theInternet. Which of the following should be performed FIRST in response to this threat?',
    choice1 : 'Quarantine all picture files stored on file servers',
    choice2 : 'Block all e-mails containing picture file attachments',
    choice3 : 'Quarantine all mail servers connected to the Internet',
    choice4 : 'Block incoming Internet mail, but permit outgoing mail',
    
    answer : 2 //<br>  Explanation:', Until signature files can be updated, incoming e-mail containing picture file attachments should beblockechoice4 : 'Quarantining picture files already stored on file servers is not effective since these filesmust be intercepted before they are openechoice4 : 'Quarantine of all mail servers or blocking allincoming mail is unnecessary overkill since only those e-mails containing attached picture files arein question.',
},{ 
    question : '561 When a large organization discovers that it is the subject of a network probe, which of thefollowing actions should be taken?',
    choice1 : 'Reboot the router connecting the DMZ to the firewall',
    choice2 : 'Power down all servers located on the DMZ segment',
    choice3 : 'Monitor the probe and isolate the affected segment',
    choice4 : 'Enable server trace logging on the affected segment',
    
    answer : 3 //<br>  Explanation:', In the case of a probe, the situation should be monitored and the affected network segmentisolatechoice4 : 'Rebooting the router, powering down the demilitarized zone (DMZ) servers and enablingserver trace routing are not warranted.',
    
},{ 
    question : '562 Which of the following terms and conditions represent a significant deficiency if included in acommercial hot site contract?',
    choice1 : 'A hot site facility will be shared in multiple disaster declarations',
    choice2 : 'All equipment is provided "at time of disaster, not on floor"',
    choice3 : 'The facility is subject to a "first-come, first-served" policy',
    choice4 : 'Equipment may be substituted with equivalent model',
    
    answer : 2 //<br>  Explanation:', Equipment provided "at time of disaster (ATOD), not on floor" means that the equipment is notavailable but will be acquired by the commercial hot site provider ON a best effort basis.', Thisleaves the customer at the mercy of the marketplace.', If equipment is not immediately available,the recovery will be delayechoice4 : 'Many commercial providers do require sharing facilities in caseswhere there are multiple simultaneous declarations, and that priority may be established on a first-come, first-served basis.', It is also common for the provider to substitute equivalent or betterequipment, as they are frequently upgrading and changing equipment.',
    
},{ 
    question : '563 Which of the following should be performed FIRST in the aftermath of a denial-of-service attack?',
    choice1 : 'Restore servers from backup media stored offsite',
    choice2 : 'Conduct an assessment to determine system status',
    choice3 : 'Perform an impact analysis of the outage',
    choice4 : 'Isolate the screened subnet',
    
    answer : 2 //<br>  Explanation:', An assessment should be conducted to determine whether any permanent damage occurred andthe overall system status.', It is not necessary at this point to rebuild any servers.', An impactanalysis of the outage or isolating the demilitarized zone (DMZ) or screen subnet will not provideany immediate benefit.',
    
},{ 
    question : '564 Which of the following is the MOST important element to ensure the successful recovery of abusiness during a disaster?',
    choice1 : 'Detailed technical recovery plans are maintained offsite',
    choice2 : 'Network redundancy is maintained through separate providers',
    choice3 : 'Hot site equipment needs are recertified on a regular basis',
    choice4 : 'Appropriate declaration criteria have been established',
    
    answer : 1 //<br>  Explanation:', In a major disaster, staff can be injured or can be prevented from traveling to the hot site, sotechnical skills and business knowledge can be lost.', It is therefore critical to maintain an updatedcopy of the detailed recovery plan at an offsite location.', Continuity of the business requiresadequate network redundancy, hot site infrastructure that is certified as compatible and clearcriteria for declaring a disaster.', Ideally, the business continuity program addresses all of thesesatisfactorily.', However, in a disaster situation, where all these elements are present, but withoutthe detailed technical plan, business recovery will be seriously impaired.',
    
},{ 
    question : '565 The business continuity policy should contain which of the following?',
    choice1 : 'Emergency call trees',
    choice2 : 'Recovery criteria',
    choice3 : 'Business impact assessment (BIA)',
    choice4 : 'Critical backups inventory',
    
    answer : 2 //<br>  Explanation:', Recovery criteria, indicating the circumstances under which specific actions are undertaken,should be contained within a business continuity policy.', Telephone trees, business impactassessments (BIAs) and listings of critical backup files are too detailed to include in a policydocument.',
    
},{ 
    question : '566 The PRIMARY purpose of installing an intrusion detection system (IDS) is to identify:',
    choice1 : 'weaknesses in network security.',
    choice2 : 'patterns of suspicious access.',
    choice3 : 'how an attack was launched on the network.',
    choice4 : 'potential attacks on the internal network.',
    
    answer : 4 //<br>  Explanation:', The most important function of an intrusion detection system (IDS) is to identify potential attackson the network.', Identifying how the attack was launched is secondary.', It is not designedspecifically to identify weaknesses in network security or to identify patterns of suspicious logonattempts.',
    
},{ 
    question : '567 When an organization is using an automated tool to manage and house its business continuityplans, which of the following is the PRIMARY concern?',
    choice1 : 'Ensuring accessibility should a disaster occur',
    choice2 : 'Versioning control as plans are modified',
    choice3 : 'Broken hyperlinks to resources stored elsewhere',
    choice4 : 'Tracking changes in personnel and plan assets',
    
    answer : 1 //<br>  Explanation:', If all of the plans exist only in electronic form, this presents a serious weakness if the electronicversion is dependent on restoration of the intranet or other systems that are no longer available.',Versioning control and tracking changes in personnel and plan assets is actually easier with anautomated system.', Broken hyperlinks are a concern, but less serious than plan accessibility.',
    
},{ 
    question : '568 Which of the following is the BEST way to verify that all critical production servers are utilizing up-to- date virus signature files?',
    choice1 : 'Verify the date that signature files were last pushed out',
    choice2 : 'Use a recently identified benign virus to test if it is quarantined',
    choice3 : 'Research the most recent signature file and compare to the console',
    choice4 : 'Check a sample of servers that the signature files are current',
    
    answer : 4 //<br>  Explanation:',The only accurate way to check the signature files is to look at a sample of servers.', The fact thatan update was pushed out to a server does not guarantee that il was properly loaded onto thatserver.', Checking the vendor information to the management console would still not be indicativeas to whether the file was properly loaded on the server.', Personnel should never release a virus,no matter how benign.',
    
},{ 
    question : '569 Which of the following actions should be taken when an information security manager discoversthat a hacker is foot printing the network perimeter?',
    choice1 : 'Reboot the border router connected to the firewall',
    choice2 : 'Check IDS logs and monitor for any active attacks',
    choice3 : 'Update IDS software to the latest available version',
    choice4 : 'Enable server trace logging on the DMZ segment',
    
    answer : 2 //<br>  Explanation:', Information security should check the intrusion detection system (IDS) logs and continue tomonitor the situation.', It would be inappropriate to take any action beyond that.', In fact, updating theIDS could create a temporary exposure until the new version can be properly tunechoice4 : 'Rebooting therouter and enabling server trace routing would not be warranted.',
    
},{ 
    question : '570 Which of the following are the MOST important criteria when selecting virus protection software?',
    choice1 : 'Product market share and annualized cost',
    choice2 : 'Ability to interface with intrusion detection system (IDS) software and firewalls',
    choice3 : 'Alert notifications and impact assessments for new viruses',
    choice4 : 'Ease of maintenance and frequency of updates',
    
    answer : 4 //<br>  Explanation:', For the software to be effective, it must be easy to maintain and keep current.', Market share andannualized cost, links to the intrusion detection system (IDS) and automatic notifications are allsecondary in nature.',
    
},{ 
    question : '571 Which of the following is the MOST serious exposure of automatically updating virus signaturefiles on every desktop each Friday at 11:00 p.m.(23.00 hrs.)?',
    choice1 : 'Most new viruses* signatures are identified over weekends',
    choice2 : 'Technical personnel are not available to support the operation',
    choice3 : 'Systems are vulnerable to new viruses during the intervening week',
    choice4 : 'The update\'s success or failure is not known until Monday',
    
    answer : 3 //<br>  Explanation:', Updating virus signature files on a weekly basis carries the risk that the systems will be vulnerableto viruses released during the week; far more frequent updating is essential.', All other issues aresecondary to this very serious exposure.',
    
},{ 
    question : '572 When performing a business impact analysis (BIA), which of the following should calculate therecovery time and cost estimates?',
    choice1 : 'Business continuity coordinator',
    choice2 : 'Information security manager',
    choice3 : 'Business process owners',
    choice4 : 'Industry averages benchmarks',
    
    answer : 3 //<br>  Explanation:', Business process owners are in the best position to understand the true impact on the businessthat a system outage would create.', The business continuity coordinator, industry averages andeven information security will not be able to provide that level of detailed knowledge.',
    
},{ 
    question : '573 Which of the following is MOST closely associated with a business continuity program?',
    choice1 : 'Confirming that detailed technical recovery plans exist',
    choice2 : 'Periodically testing network redundancy',
    choice3 : 'Updating the hot site equipment configuration every quarter',
    choice4 : 'Developing recovery time objectives (RTOs) for critical functions',
    
    answer : 4 //<br>  Explanation:', Technical recovery plans, network redundancy and equipment needs are all associated withinfrastructure disaster recovery.', Only recovery time objectives (RTOs) directly relate to businesscontinuity.',
    
},{ 
    question : '574 Which of the following application systems should have the shortest recovery time objective(RTO)?',
    choice1 : 'Contractor payroll',
    choice2 : 'Change management',
    choice3 : 'E-commerce web site',
    choice4 : 'Fixed asset system',
    
    answer : 3 //<br>  Explanation:', In most businesses where an e-commerce site is in place, it would need to be restored in a matterof hours, if not minutes.', Contractor payroll, change management and fixed assets would notrequire as rapid a recovery time.',
    
},{ 
    question : '575 A computer incident response team (CIRT) manual should PRIMARILY contain which of thefollowing documents?',
    choice1 : 'Risk assessment results',
    choice2 : 'Severity criteria',
    choice3 : 'Emergency call tree directory',
    choice4 : 'Table of critical backup files',
    
    answer : 2 //<br>  Explanation:', Quickly ranking the severity criteria of an incident is a key element of incident response.', The otherchoices refer to documents that would not likely be included in a computer incident response team(CIRT) manual.',
    
    
},{ 
    question : '576 The PRIMARY purpose of performing an internal attack and penetration test as part of an incidentresponse program is to identify:',
    choice1 : 'weaknesses in network and server security.',
    choice2 : 'ways to improve the incident response process.',
    choice3 : 'potential attack vectors on the network perimeter.',
    choice4 : 'the optimum response to internal hacker attacks.',
    
    answer : 1 //<br>  Explanation:', An internal attack and penetration test are designed to identify weaknesses in network and serversecurity.', They do not focus as much on incident response or the network perimeter.',
    
},{ 
    question : '577 Which of the following would represent a violation of the chain of custody when a backup tape hasbeen identified as evidence in a fraud investigation? The tape was:',
    choice1 : 'removed into the custody of law enforcement investigators.',
    choice2 : 'kept in the tape library pending further analysis.',
    choice3 : 'sealed in a signed envelope and locked in a safe under dual control.',
    choice4 : 'handed over to authorized independent investigators.',
    
    answer : 2 //<br>  Explanation:', Since a number of individuals would have access to the tape library, and could have accessed andtampered with the tape, the chain of custody could not be verifiechoice4 : 'All other choices provide clearindication of who was in custody of the tape at all times.',
    
},{ 
    question : '578 When properly tested, which of the following would MOST effectively support an informationsecurity manager in handling a security breach?',
    choice1 : 'Business continuity plan',
    choice2 : 'Disaster recovery plan',
    choice3 : 'Incident response plan',
    choice4 : 'Vulnerability management plan',
    
    answer : 3 //<br>  Explanation:', An incident response plan documents the step-by-step process to follow, as well as the relatedroles and responsibilities pertaining to all parties involved in responding to an information securitybreach.', A business continuity plan or disaster recovery plan would be triggered during theexecution of the incident response plan in the case of a breach impacting the business continuity.',A vulnerability management plan is a procedure to address technical vulnerabilities and mitigatethe risk through configuration changes (patch management).',
    
},{ 
    question : '579 Isolation and containment measures lor a compromised computer have been taken andinformation security management is now investigating. What is the MOST appropriate next step?',
    choice1 : 'Run a forensics tool on the machine to gather evidence',
    choice2 : 'Reboot the machine to break remote connections',
    choice3 : 'Make a copy of the whole system\'s memory',
    choice4 : 'Document current connections and open Transmission Control Protocol/User DatagramProtocol (TCP/ UDP) ports',
    
    answer : 3 //<br>  Explanation:', When investigating a security breach, it is important to preserve all traces of evidence left by theinvader.', For this reason, it is imperative to preserve the memory' contents of the machine in orderto analyze them later.', The correct answer is choice C because a copy of the whole system'smemory is obtained for future analysis by running the appropriate tools.', This is also important from a legal perspective since an attorney may suggest that the system was changed during theconduct of the investigation.', Running a computer forensics tool in the compromised machine willcause the creation of at least one process that may overwrite evidence.', Rebooting the machinewill delete the contents of the memory, erasing potential evidence.', Collecting information aboutcurrent connections and open Transmission Control Protocol/User Datagram Protocol (TCP/UDP)ports is correct, but doing so by using tools may also erase memory contents.',
    
},{ 
    question : '580 Why is "slack space" of value to an information security manager as pan of an incidentinvestigation?',
    choice1 : 'Hidden data may be stored there',
    choice2 : 'The slack space contains login information',
    choice3 : 'Slack space is encrypted',
    choice4 : 'It provides flexible space for the investigation',
    
    answer : 1 //<br>  Explanation:', "Slack space" is the unused space between where the fdc data end and the end of the cluster thedata occupy.', Login information is not typically stored in the slack space.', Encryption for the slackspace is no different from the rest of the file system.', The slack space is not a viable means ofstorage during an investigation.',
    
},{ 
    question : '581 What is the PRIMARY objective of a post-event review in incident response?',
    choice1 : 'Adjust budget provisioning',
    choice2 : 'Preserve forensic data',
    choice3 : 'Improve the response process',
    choice4 : 'Ensure the incident is fully documented',
    
    answer : 3 //<br>  Explanation:', The primary objective is to find any weakness in the current process and improve it.', The otherchoices are all secondary.',
    
},{ 
    question : '582 Detailed business continuity plans should be based PRIMARILY on:',
    choice1 : 'consideration of different alternatives.',
    choice2 : 'the solution that is least expensive.',
    choice3 : 'strategies that cover all applications.',
    choice4 : 'strategies validated by senior management.',
    
    answer : 4 //<br>  Explanation:', A recovery strategy identifies the best way to recover a system in ease of disaster and providesguidance based on detailed recovery procedures that can be developechoice4 : 'Different strategiesshould be developed and all alternatives presented to senior management.', Senior managementshould select the most appropriate strategy from the alternatives providechoice4 : 'The selected strategyshould be used for further development of the detailed business continuity plan.', The selection ofstrategy depends on criticality of the business process and applications supporting the processes.',It need not necessarily cover all applications.', All recovery strategies have associated costs, whichinclude costs of preparing for disruptions and putting them to use in the event of a disruption.', Thelatter can be insured against, but not the former.', The best recovery option need not be the leastexpensive.',
    
},{ 
    question : '583 A web server in a financial institution that has been compromised using a super-user account hasbeen isolated, and proper forensic processes have been followechoice4 : The next step should be to:',
    choice1 : 'rebuild the server from the last verified backup.',
    choice2 : 'place the web server in quarantine.',
    choice3 : 'shut down the server in an organized manner.',
    choice4 : 'rebuild the server with original media and relevant patches.',
    
    answer : 4 //<br>  Explanation:', The original media should be used since one can never be sure of all the changes a super-usermay have made nor the timelines in which these changes were made.', Rebuilding from the last known verified backup is incorrect since the verified backup may have been compromised by thesuper-user at a different time.', Placing the web server in quarantine should have already occurredin the forensic process.', Shut down in an organized manner is out of sequence and no longer aproblem.', The forensic process is already finished and evidence has already been acquired.',
    
},{ 
    question : '584 Evidence from a compromised server has to be acquired for a forensic investigation. What wouldbe the BEST source?',
    choice1 : 'A bit-level copy of all hard drive data',
    choice2 : 'The last verified backup stored offsite',
    choice3 : 'Data from volatile memory',
    choice4 : 'Backup servers',
    
    answer : 1 //<br>  Explanation:', The bit-level copy image file ensures forensic quality evidence that is admissible in a court of law.',Choices B and D may not provide forensic quality data for investigative work, while choice C alonemay not provide enough evidence.',
    
},{ 
    question : '585 In the course of responding 10 an information security incident, the BEST way to treat evidence forpossible legal action is defined by:',
    choice1 : 'international standards.',
    choice2 : 'local regulations.',
    choice3 : 'generally accepted best practices.',
    choice4 : 'organizational security policies.',
    
    answer : 2 //<br>  Explanation:', Legal follow-up will most likely be performed locally where the incident took place; therefore, it iscritical that the procedure of treating evidence is in compliance with local regulations.', In certaincountries, there are strict regulations on what information can be collectechoice4 : 'When evidencecollected is not in compliance with local regulations, it may not be admissible in court.', There are no common regulations to treat computer evidence that are accepted internationally.', Generallyaccepted best practices such as a common chain-of-custody concept may have differentimplementation in different countries, and thus may not be a good assurance that evidence will beadmissible.', Local regulations always take precedence over organizational security policies.',
    
},{ 
    question : '586 Emergency actions are taken at the early stage of a disaster with the purpose of preventinginjuries or loss of life and:',
    choice1 : 'determining the extent of property damage.',
    choice2 : 'preserving environmental conditions.',
    choice3 : 'ensuring orderly plan activation.',
    choice4 : 'reducing the extent of operational damage.',
    
    answer : 4 //<br>  Explanation:', During an incident, emergency actions should minimize or eliminate casualties and damage to thebusiness operation, thus reducing business interruptions.', Determining the extent of propertydamage is not the consideration; emergency actions should minimize, not determine, the extent ofthe damage.', Protecting/preserving environmental conditions may not be relevant.', Ensuring orderlyplan activation is important but not as critical as reducing damage to the operation.',
    
},{ 
    question : '587 What is the FIRST action an information security manager should take when a company laptop isreported stolen?',
    choice1 : 'Evaluate the impact of the information loss',
    choice2 : 'Update the corporate laptop inventory',
    choice3 : 'Ensure compliance with reporting procedures',
    choice4 : 'Disable the user account immediately',
    
    answer : 3 //<br>  Explanation:', The key step in such an incident is to report it to mitigate any loss.', After this, the other actionsshould follow.',
    
},{ 
    question : '588 Which of the following actions should lake place immediately after a security breach is reported toan information security manager?',
    choice1 : 'Confirm the incident',
    choice2 : 'Determine impact',
    choice3 : 'Notify affected stakeholders',
    choice4 : 'Isolate the incident',
    
    answer : 1 //<br>  Explanation:', Before performing analysis of impact, resolution, notification or isolation of an incident, ii must bevalidated as a real security incident.',
    
},{ 
question : '589 When designing the technical solution for a disaster recovery site, the PRIMARY factor that shouldbe taken into consideration is the:',
    choice1 : 'services delivery objective.',
    choice2 : 'recovery time objective (RTO).',
    choice3 : 'recovery window.',
    choice4 : 'maximum tolerable outage (MTO).',
    
    answer : 3 //<br>  Explanation:', The length of the recovery window is defined by business management and determines theacceptable time frame between a disaster and the restoration of critical services/applications.', Thetechnical implementation of the disaster recovery (DR) site will be based on this constraint,especially the choice between a hot, warm or cold site.', The service delivery objective is supportedduring the alternate process mode until the normal situation is restored, which is directly related tobusiness needs.', The recovery time objective (RTO) is commonly agreed to be the time framebetween a disaster and the return to normal operations.', It is then longer than the interruptionwindow and is very difficult to estimate in advance.', The time frame between the reduced operationmode at the end of the interruption window and the return to normal operations depends on the magnitude of the disaster.', Technical disaster recovery solutions alone will not be used forreturning to normal operations.', Maximum tolerable outage (MTO) is the maximum time acceptableby a company operating in reduced mode before experiencing losses.', Theoretically, recovery timeobjectives (RTOs) equal the interruption window plus the maximum tolerable outage.', This will notbe the primary factor for the choice of the technical disaster recovery solution.',
    
},{ 
    question : '590 In designing a backup strategy that will be consistent with a disaster recovery strategy, thePRIMARY factor to be taken into account will be the:',
    choice1 : 'volume of sensitive data.',
    choice2 : 'recovery point objective (RPO).',
    choice3 : 'recovery time objective (RTO).',
    choice4 : 'interruption window.',
    
    answer : 2 //Explanation:', The recovery point objective (RPO) defines the maximum loss of data (in terms of time)acceptable by the business (i.',e.',, age of data to be restored).', It will directly determine the basicelements of the backup strategy frequency of the backups and what kind of backup is the mostappropriate (disk-to-disk, on tape, mirroring).', The volume of data will be used to determine thecapacity of the backup solution.', The recovery time objective (RTO)—the time between disasterand return to normal operation—will not have any impact on the backup strategy.', The availabilityto restore backups in a time frame consistent with the interruption window will have to be checkedand will influence the strategy (e.',g.',, full backup vs.', incremental), but this will not be the primaryfactor.',
    
},{ 
    question : '591 An intrusion detection system (IDS) should:',
    choice1 : 'run continuously',
    choice2 : 'ignore anomalies',
    choice3 : 'require a stable, rarely changed environment',
    choice4 : 'be located on the network',
    
    answer : 1 //<br>  Explanation:', If an intrusion detection system (IDS) does not run continuously the business remains vulnerable.',An IDS should detect, not ignore anomalies.', An IDS should be flexible enough to cope with achanging environment.', Both host and network based IDS are recommended for adequatedetection.',
    
},{ 
    question : '592 The PRIORITY action to be taken when a server is infected with a virus is to:',
    choice1 : 'isolate the infected server(s) from the network.',
    choice2 : 'identify all potential damage caused by the infection.',
    choice3 : 'ensure that the virus database files are current.',
    choice4 : 'establish security weaknesses in the firewall.',
    
    answer : 1 //<br>  Explanation:', The priority in this event is to minimize the effect of the virus infection and to prevent it fromspreading by removing the infected server(s) from the network.', After the network is secured fromfurther infection, the damage assessment can be performed, the virus database updated and anyweaknesses sought.',
    
},{ 
    question : '593 Which of the following provides the BKST confirmation that the business continuity/disasterrecovery plan objectives have been achieved?',
    choice1 : 'The recovery time objective (RTO) was not exceeded during testing',
    choice2 : 'Objective testing of the business continuity/disaster recovery plan has been carried outconsistently',
    choice3 : 'The recovery point objective (RPO) was proved inadequate by disaster recovery plan testing',
    choice4 : 'Information assets have been valued and assigned to owners per the business continuity plan,disaster recovery plan',
    
    answer : 1 //<br>  Explanation:', Consistent achievement of recovery time objective (RTO) objectives during testing provides themost objective evidence that business continuity/disaster recovery plan objectives have beenachievechoice4 : 'The successful testing of the business continuity/disaster recover) plan within the statedRTO objectives is the most indicative evidence that the business needs are being met.', Objectivetesting of the business continuity/ disaster recovery plan will not serve as a basis for evaluating thealignment of the risk management process in business continuity/disaster recovery planning.',.',Mere valuation and assignment of information assets to owners (per the businesscontinuity/disaster recovery plan) will not serve as a basis for evaluating the alignment of the riskmanagement process in business continuity/disaster recovery planning.',
    
},{ 
    question : '594 Which of the following situations would be the MOST concern to a security manager?',
    choice1 : 'Audit logs are not enabled on a production server',
    choice2 : 'The logon ID for a terminated systems analyst still exists on the system',
    choice3 : 'The help desk has received numerous results of users receiving phishing e-mails',
    choice4 : 'A Trojan was found to be installed on a system administrator\'s laptop',
    
    answer : 4 //<br>  Explanation:', The discovery of a Trojan installed on a system's administrator's laptop is highly significant sincethis may mean that privileged user accounts and passwords may have been compromisechoice4 : 'Theother choices, although important, do not pose as immediate or as critical a threat.',
    
},{ 
    question : '595 A customer credit card database has been breached by hackers.The FIRST step in dealing withthis attack should be to:',
    choice1 : 'confirm the incident.',
    choice2 : 'notify senior management.',
    choice3 : 'start containment.',
    choice4 : 'notify law enforcement.',
    
    answer : 1 //<br>  Explanation:', Asserting that the condition is a true security incident is the necessary first step in determining thecorrect response.', The containment stage would follow.', Notifying senior management and lawenforcement could be part of the incident response process that takes place after confirming anincident.',
    
}
]