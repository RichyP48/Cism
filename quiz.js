
let questions = [
    {
    question: '275 Who can BEST advocate the development of and ensure the success of an information security program?',
    choice1: 'Internal auditor',
    choice2: 'Chief operating officer (COO)',
    choice3: 'Steering committee',
    choice4: 'IT management',
    
    answer: 3 // '<br>  Explanation: Senior management represented in the security steering committee is in the best position toadvocate the establishment of and continued support for an information security program. Thechief operating officer (COO) will be a member of that committee. An internal auditor is a goodadvocate but is secondary to the influence of senior management. IT management has a lesserdegree of influence and would also be part of the steering committee.'
    },
    {
    question: '276 Which of the following BEST ensures that information transmitted over the Internet will remainconfidential?',
    choice1: 'Virtual private network (VPN)',
    choice2: 'Firewalls and routers',
    choice3: 'Biometric authentication',
    choice4: 'Two-factor authentication',
    
    answer: 1 //'<br>  Explanation: Encryption of data in a virtual private network (VPN) ensures that transmitted information is notreadable, even if interceptechoice4: Firewalls and routers protect access to data resources inside thenetwork and do not protect traffic in the public network. Biometric and two-factor authentication, bythemselves, would not prevent a message from being intercepted and reachoice4:'
    },
    {
    question: '277 The effectiveness of virus detection software is MOST dependent on which of the following?',
    choice1: 'Packet filtering',
    choice2: 'Intrusion detection',
    choice3: 'Software upgrades',
    choice4: 'Definition tables',
    
    answer: 4 //'<br>  Explanation: The effectiveness of virus detection software depends on virus signatures which are stored in virusdefinition tables. Software upgrades are related to the periodic updating of the program code,which would not be as critical. Intrusion detection and packet filtering do not focus on virusdetection.'
    },
    {
    question: '278 Which of the following is the MOST effective type of access control?',
    choice1: 'Centralized',
    choice2: 'Role-based',
    choice3: 'Decentralized',
    choice4: 'Discretionary',
    
    answer: 2 //'<br>  Explanation: Role-based access control allows users to be grouped into job-related categories, whichsignificantly cases the required administrative overheachoice4: Discretionary access control wouldrequire a greater degree of administrative overheachoice4: Decentralized access control generallyrequires a greater number of staff to administer, while centralized access control is an incompleteanswer.'
    },
    {
    question: '279 Which of the following devices should be placed within a DMZ?',
    choice1: 'Router',
    choice2: 'Firewall',
    choice3: 'Mail relay',
    choice4: 'Authentication server',
    
    answer: 3 //'<br>  Explanation: A mail relay should normally be placed within a demilitarized zone (DMZ) to shield the internalnetwork. An authentication server, due to its sensitivity, should always be placed on the internal network, never on a DMZ that is subject to compromise. Both routers and firewalls may bridge aDMZ to another network, but do not technically reside within the DMZ, network segment.'
    },
    {
    question: '280 An intrusion detection system should be placed:',
    choice1: 'outside the firewall.',
    choice2: 'on the firewall server.',
    choice3: 'on a screened subnet.',
    choice4: 'on the external router.',
    
    answer: 3 //'<br>  Explanation: An intrusion detection system (IDS) should be placed on a screened subnet, which is ademilitarized zone (DMZ). Placing it on the Internet side of the firewall would leave it defenseless.The same would be tmc of placing it on the external router, if such a thing were feasible. Sincefirewalls should be installed on hardened servers with minimal services enabled, it would beinappropriate to store the IDS on the same physical dcvice.'
    },
    {
    question: '281 The BEST reason for an organization to have two discrete firewalls connected directly to theInternet and to the same DMZ would be to:',
    choice1: 'provide in-depth defense.',
    choice2: 'separate test and production.',
    choice3: 'permit traffic load balancing.',
    choice4: 'prevent a denial-of-service attack.',
    
    answer: 3 //'<br>  Explanation: Having two entry points, each guarded by a separate firewall, is desirable to permit traffic loadbalancing. As they both connect to the Internet and to the same demilitarized zone (DMZ), such anarrangement is not practical for separating test from production or preventing a denial-of-serviceattack.'
    },
    {
    question: '282 An extranet server should be placed:',
    choice1: 'outside the firewall.',
    choice2: 'on the firewall server.',
    choice3: 'on a screened subnet.',
    choice4: 'on the external router.',
    
    answer: 3 //'<br>  Explanation: An extranet server should be placed on a screened subnet, which is a demilitarized zone (DMZ).Placing it on the Internet side of the firewall would leave it defenseless. The same would be true ofplacing it on the external router, although this would not be possible. Since firewalls should beinstalled on hardened servers with minimal services enabled, it would be inappropriate to store theextranet on the same physical device.'
    },
    {
    question: '283 Which of the following is the BEST metric for evaluating the effectiveness of security awarenesstwining? The number of:',
    choice1: 'password resets.',
    choice2: 'reported incidents.',
    choice3: 'incidents resolvechoice4:',
    choice4: 'access rule violations.',
    
    answer: 2 //'<br>  Explanation: Reported incidents will provide an indicator of the awareness level of staff. An increase in reportedincidents could indicate that the staff is paying more attention to security. Password resets andaccess rule violations may or may not have anything to do with awareness levels. The number ofincidents resolved may not correlate to staff awareness.'
    },
    {
    question: '284 Security monitoring mechanisms should PRIMARILY:',
    choice1: 'focus on business-critical information.',
    choice2: 'assist owners to manage control risks.',
    choice3: 'focus on detecting network intrusions.',
    choice4: 'record all security violations.',
    
    answer: 1 //,'<br>  Explanation: Security monitoring must focus on business-critical information to remain effectively usable by andcredible to business users. Control risk is the possibility that controls would not detect an incidentor error condition, and therefore is not a correct answer because monitoring would not directlyassist in managing this risk. Network intrusions are not the only focus of monitoring mechanisms;although they should record all security violations, this is not the primary objective.'
    },
    {
    question: '285 Which of the following is the BEST method for ensuring that security procedures and guidelinesare known and understood?',
    choice1: 'Periodic focus group meetings',
    choice2: 'Periodic compliance reviews',
    choice3: 'Computer-based certification training (CBT)',
    choice4: 'Employee\'s signed acknowledgement',
    
    answer: 3 //,'<br>  Explanation: Using computer-based training (CBT) presentations with end-of-section reviews provides feedbackon how well users understand what has been presentechoice4: Periodic compliance reviews are a goodtool to identify problem areas but do not ensure that procedures are known or understoochoice4: Eocusgroups may or may not provide meaningful detail. Although a signed employee acknowledgementis good, it does not indicate whether the material has been read and/or understoochoice4:'
    },
    {
    question: '286 When contracting with an outsourcer to provide security administration, the MOST important contractual element is the:',
    choice1: 'right-to-terminate clause.',
    choice2: 'limitations of liability.',
    choice3: 'service level agreement (SLA).',
    choice4: 'financial penalties clause.',
    
    answer: 3 //,'<br>  Explanation: Service level agreements (SLAs) provide metrics to which outsourcing firms can be heldaccountable. This is more important than a limitation on the outsourcing firm\'s liability, a right-to-terminate clause or a hold- harmless agreement which involves liabilities to third parties.'
    },
    {
    question: '287 Which of the following is the BEST metric for evaluating the effectiveness of an intrusion detectionmechanism?',
    choice1: 'Number of attacks detected',
    choice2: 'Number of successful attacks',
    choice3: 'Ratio of false positives to false negatives',
    choice4: 'Ratio of successful to unsuccessful attacks',
    
    answer: 3 //'<br>  Explanation: The ratio of false positives to false negatives will indicate whether an intrusion detection system(IDS) is properly tuned to minimize the number of false alarms while, at the same time, minimizingthe number of omissions. The number of attacks detected, successful attacks or the ratio ofsuccessful to unsuccessful attacks would not indicate whether the IDS is properly configurechoice4:'
    },
    {
    question: '288 Which of the following is MOST effective in preventing weaknesses from being introduced intoexisting production systems?',
    choice1: 'Patch management',
    choice2: 'Change management',
    choice3: 'Security baselines',
    choice4: 'Virus detection',
    
    answer: 2 //'<br>  Explanation: Change management controls the process of introducing changes to systems. This is often thepoint at which a weakness will be introducechoice4: Patch management involves the correction ofsoftware weaknesses and would necessarily follow change management procedures. Securitybaselines provide minimum recommended settings and do not prevent introduction of controlweaknesses. Virus detection is an effective tool but primarily focuses on malicious code fromexternal sources, and only for those applications that are online.'
    },
    {
    question: '289 Which of the following tools is MOST appropriate for determining how long a security project will take to implement?',
    choice1: 'Gantt chart',
    choice2: 'Waterfall chart',
    choice3: 'Critical path',
    choice4: 'Rapid Application Development (RAD)',
    
    answer: 3 //'<br>  Explanation: The critical path method is most effective for determining how long a project will take. A waterfallchart is used to understand the flow of one process into another. A Gantt chart facilitates theproper estimation and allocation of resources. The Rapid Application Development (RAD) methodis used as an aid to facilitate and expedite systems development.'
    },
    {
    question: '290 Which of the following is MOST effective in preventing security weaknesses in operating systems?',
    choice1: 'Patch management',
    choice2: 'Change management',
    choice3: 'Security baselines',
    choice4: 'Configuration management',
    
    answer: 1 //'<br>  Explanation: Patch management corrects discovered weaknesses by applying a correction (a patch) to theoriginal program code. Change management controls the process of introducing changes tosystems. Security baselines provide minimum recommended settings. Configuration managementcontrols the updates to the production environment.'
    },
    {
    question: '291 When a proposed system change violates an existing security standard, the conflict would beBEST resolved by:',
    choice1: 'calculating the residual risk.',
    choice2: 'enforcing the security standard:',
    choice3: 'redesigning the system change.',
    choice4: 'implementing mitigating controls.',
    
    answer: 1 //'<br>  Explanation: Decisions regarding security should always weigh the potential loss from a risk against the existingcontrols. Each situation is unique; therefore, it is not advisable to always decide in favor ofenforcing a standarchoice4: Redesigning the proposed change might not always be the best optionbecause it might not meet the business needs. Implementing additional controls might be anoption, but this would be done after the residual risk is known.'
    },
    {
    question: '292 Who can BEST approve plans to implement an information security governance framework?',
    choice1: 'Internal auditor',
    choice2: 'Information security management',
    choice3: 'Steering committee',
    choice4: 'Infrastructure management',
    
    answer: 3 //'<br>  Explanation: Senior management that is part of the security steering committee is in the best position to approve plans to implement an information security governance framework. An internal auditor issecondary to the authority and influence of senior management. Information security managementshould not have the authority to approve the security governance framework. Infrastructuremanagement will not be in the best position since it focuses more on the technologies than on thebusiness.'
    },
    {
    question: '293 Which of the following is the MOST effective solution for preventing internal users from modifyingsensitive and classified information?',
    choice1: 'Baseline security standards',
    choice2: 'System access violation logs',
    choice3: 'Role-based access controls',
    choice4: 'Exit routines',
    
    answer: 3 //'<br>  Explanation: Role-based access controls help ensure that users only have access to files and systemsappropriate for their job role. Violation logs are detective and do not prevent unauthorized access.Baseline security standards do not prevent unauthorized access. Exit routines are dependentupon appropriate role-based access.'
    },
    {
    question: '294 Which of the following is generally used to ensure that information transmitted over the Internet isauthentic and actually transmitted by the named sender?',
    choice1: 'Biometric authentication',
    choice2: 'Embedded steganographic',
    choice3: 'Two-factor authentication',
    choice4: 'Embedded digital signature',
    
    answer: 4 //'<br>  Explanation: Digital signatures ensure that transmitted information can be attributed to the named sender; thisprovides nonrepudiation. Steganographic techniques are used to hide messages or data within other files. Biometric and two-factor authentication is not generally used to protect internet datatransmissions.'
    },
    {
    question: '295 Which of the following is the MOST appropriate frequency for updating antivirus signature files forantivirus software on production servers?',
    choice1: 'Daily',
    choice2: 'Weekly',
    choice3: 'Concurrently with O/S patch updates',
    choice4: 'During scheduled change control updates',
    
    answer: 1 //'<br>  Explanation: New viruses are being introduced almost daily. The effectiveness of virus detection softwaredepends on frequent updates to its virus signatures, which are stored on antivirus signature filesso updates may be carried out several times during the day. At a minimum, daily updating shouldoccur. Patches may occur less frequently. Weekly updates may potentially allow new viruses toinfect the system.'
    },
    {
    question: '296 Which of the following devices should be placed within a demilitarized zone (DMZ )?',
    choice1: 'Network switch',
    choice2: 'Web server',
    choice3: 'Database server',
    choice4: 'File/print server',
    
    answer: 2 //'<br>  Explanation: A web server should normally be placed within a demilitarized zone (DMZ) to shield the internalnetwork. Database and file/print servers may contain confidential or valuable data and shouldalways be placed on the internal network, never on a DMZ that is subject to compromise. Switchesmay bridge a DMZ to another network but do not technically reside within the DMZ networksegment.'
    },
    {
    question: '297 On which of the following should a firewall be placed?',
    choice1: 'Web server',
    choice2: 'Intrusion detection system (IDS) server',
    choice3: 'Screened subnet',
    choice4: 'Domain boundary',
    
    answer: 4 //'<br>  Explanation: A firewall should be placed on a (security) domain boundary. Placing it on a web server orscreened subnet, which is a demilitarized zone (DMZ), does not provide any protection. Sincefirewalls should be installed on hardened servers with minimal services enabled, it is inappropriateto have the firewall and the intrusion detection system (IDS) on the same physical device.'
    },
    {
    question: '298 An intranet server should generally be placed on the:',
    choice1: 'internal network.',
    choice2: 'firewall server.',
    choice3: 'external router.',
    choice4: 'primary domain controller.',
    
    answer: 1 //'<br>  Explanation: An intranet server should be placed on the internal network. Placing it on an external router leavesit defenseless. Since firewalls should be installed on hardened servers with minimal servicesenabled, it is inappropriate to store the intranet server on the same physical device as the firewall.Similarly, primary- domain controllers do not normally share the physical device as the intranetserver.'
    },
    {
    question: '299 Access control to a sensitive intranet application by mobile users can BEST be implementedthrough:',
    choice1: 'data encryption.',
    choice2: 'digital signatures.',
    choice3: 'strong passwords.',
    choice4: 'two-factor authentication.',
    
    answer: 4 //'<br>  Explanation: Two-factor authentication through the use of strong passwords combined with security tokensprovides the highest level of security. Data encryption, digital signatures and strong passwords donot provide the same level of protection.',
    },
    {
    question: '300 When application-level security controlled by business process owners is found to be poorlymanaged, which of the following could BEST improve current practices?',
    choice1: 'Centralizing security management',
    choice2: 'Implementing sanctions for noncompliance',
    choice3: 'Policy enforcement by IT management',
    choice4: 'Periodic compliance reviews',
    
    answer: 1 //'<br>  Explanation: By centralizing security management, the organization can ensure that security standards areapplied to all systems equally and in line with established policy. Sanctions for noncompliancewould not be the best way to correct poor management practices caused by work overloads orinsufficient knowledge of security practices. Enforcement of policies is not solely the responsibilityof IT management. Periodic compliance reviews would not correct the problems, by themselves,although reports to management would trigger corrective action such as centralizing securitymanagement.'
    },
    {
    question: '301 Security awareness training is MOST likely to lead to which of the following?',
    choice1: 'Decrease in intrusion incidents',
    choice2: 'Increase in reported incidents',
    choice3: 'Decrease in security policy changes',
    choice4: 'Increase in access rule violations',
    
    answer: 2 //'<br>  Explanation: Reported incidents will provide an indicator as to the awareness level of staff. An increase inreported incidents could indicate that staff is paying more attention to security. Intrusion incidentsand access rule violations may or may not have anything to do with awareness levels. A decreasein changes to security policies may or may not correlate to security awareness training.'
    },
    {
    question: '302 The information classification scheme should:',
    choice1: 'consider possible impact of a security breach.',
    choice2: 'classify personal information in electronic form.',
    choice3: 'be performed by the information security manager.',
    choice4: 'classify systems according to the data processechoice4:',
    
    answer: 1 //'<br>  Explanation: Data classification is determined by the business risk, i.e., the potential impact on the business ofthe loss, corruption or disclosure of information. It must be applied to information in all forms, bothelectronic and physical (paper), and should be applied by the data owner, not the securitymanager. Choice B is an incomplete answer because it addresses only privacy issues, whilechoice A is a more complete response. Systems are not classified per se, but the data theyprocess and store should definitely be classifiechoice4:'
    },
    {
    question: '303 Which of the following is the BEST method to provide a new user with their initial password for e-mail system access?',
    choice1: 'Interoffice a system-generated complex password with 30 days expiration',
    choice2: 'Give a dummy password over the telephone set for immediate expiration',
    choice3: 'Require no password but force the user to set their own in 10 days',
    choice4: 'Set initial password equal to the user ID with expiration in 30 days',
    
    answer: 2 //'<br>  Explanation: Documenting the password on paper is not the best method even if sent through interoffice mail ifthe password is complex and difficult to memorize, the user will likely keep the printed passwordand this creates a security concern. A dummy (temporary) password that will need to be changedupon first logon is the best method because it is reset immediately and replaced with the user schoice of password, which will make it easier for the user to remember. If it is given to the wrongperson, the legitimate user will likely notify security if still unable to access the system, so thesecurity risk is low. Setting an account with no initial password is a security concern even if it isjust for a few days. Choice D provides the greatest security threat because user IDs are typicallyknown by both users and security staff, thus compromising access for up to 30 days.'
    },
    {
    question: '304 An information security program should be sponsored by:',
    choice1: 'infrastructure management.',
    choice2: 'the corporate audit department.',
    choice3: 'key business process owners.',
    choice4: 'information security management.',
    
    answer: 3 //'<br>  Explanation: The information security program should ideally be sponsored by business managers, asrepresented by key business process owners. Infrastructure management is not sufficientlyindependent and lacks the necessary knowledge regarding specific business requirements. Acorporate audit department is not in as good a position to fully understand how an informationsecurity program needs to meet the needs of the business. Audit independence and objectivity willbe lost, impeding traditional audit functions. Information security implements and executes theprogram. Although it should promote it at all levels, it cannot sponsor the effort due to insufficientoperational knowledge and lack of proper authority.'
    },
    {
    
    question: '305 Which of the following is the MOST important item to include when developing web hostingagreements with third-party providers?',//
    choice1: 'Termination conditions',
    choice2: 'Liability limits',
    choice3: 'Service levels',
    choice4: 'Privacy restrictions',
    
    answer: 3 //'<br>  Explanation: Service levels are key to holding third parties accountable for adequate delivery of services. Thisis more important than termination conditions, privacy restrictions or liability limitations.',
    },
    {
    question: '306 The BEST metric for evaluating the effectiveness of a firewall is the:',
    choice1: 'number of attacks blockechoice4:',
    choice2: 'number of packets droppechoice4:',
    choice3: 'average throughput rate.',
    choice4: 'number of firewall rules.',
    
    answer: 1 //'<br>  Explanation: The number of attacks blocked indicates whether a firewall is performing as intendechoice4: The numberof packets dropped does not necessarily indicate the level of effectiveness. The number of firewallrules and the average throughput rate are not effective measurements.'
    },
    {
    question: '307 Which of the following ensures that newly identified security weaknesses in an operating systemare mitigated in a timely fashion?',
    choice1: 'Patch management',
    choice2: 'Change management',
    choice3: 'Security baselines',
    choice4: 'Acquisition management',
    
    answer: 1 //'<br>  Explanation: Patch management involves the correction of software weaknesses and helps ensure that newlyidentified exploits are mitigated in a timely fashion. Change management controls the process ofintroducing changes to systems. Security baselines provide minimum recommended settings.Acquisition management controls the purchasing process.'
    },
    {
    question: '308 The MAIN advantage of implementing automated password synchronization is that it:',
    choice1: 'reduces overall administrative workloachoice4:',
    choice2: 'increases security between multi-tier systems.',
    choice3: 'allows passwords to be changed less frequently.',
    choice4: 'reduces the need for two-factor authentication.',
    
    answer: 1 //'<br>  Explanation: Automated password synchronization reduces the overall administrative workload of resettingpasswords. It does not increase security between multi-tier systems, allow passwords to bechanged less frequently or reduce the need for two-factor authentication.'
    },
    {
    
    question: '309 Which of the following tools is MOST appropriate to assess whether information securitygovernance objectives are being met?',
    choice1: 'SWOT analysis',
    choice2: 'Waterfall chart',
    choice3: 'Gap analysis',
    choice4: 'Balanced scorecard',
    
    answer: 4 //'<br>  Explanation: The balanced scorecard is most effective for evaluating the degree to which information security objectives are being met. A SWOT analysis addresses strengths, weaknesses, opportunities andthreats. Although useful, a SWOT analysis is not as effective a tool. Similarly, a gap analysis,while useful for identifying the difference between the current state and the desired future state, isnot the most appropriate tool. A waterfall chart is used to understand the flow of one process intoanother.'
    },
    {
    question: '310 Which of the following is MOST effective in preventing the introduction of a code modification thatmay reduce the security of a critical business application?',
    choice1: 'Patch management',
    choice2: 'Change management',
    choice3: 'Security metrics',
    choice4: 'Version control',
    
    answer: 2 //'<br>  Explanation: Change management controls the process of introducing changes to systems. Failure to havegood change management may introduce new weaknesses into otherwise secure systems. Patchmanagement corrects discovered weaknesses by applying a correction to the original programcode. Security metrics provide a means for measuring effectiveness. Version control is a subset ofchange management.'
    },
    {
    question: '311 An operating system (OS) noncritical patch to enhance system security cannot be appliedbecause a critical application is not compatible with the change. Which of the following is theBEST solution?',
    choice1: 'Rewrite the application to conform to the upgraded operating system',
    choice2: 'Compensate for not installing the patch with mitigating controls',
    choice3: 'Alter the patch to allow the application to run in a privileged state',
    choice4: 'Run the application on a test platform; tune production to allow patch and application',
    
    answer: 2 //'<br>  Explanation: Since the operating system (OS) patch will adversely impact a critical application, a mitigatingcontrol should be identified that will provide an equivalent level of security . Since the application iscritical, the patch should not be applied without regard for the application; business requirementsmust be considerechoice4: Altering the OS patch to allow the application to run in a privileged state maycreate new security weaknesses. Finally, running a production application on a test platform is notan acceptable alternative since it will mean running a critical production application on a platformnot subject to the same level of security controls.'
    },
    {
    question: '312 Which of the following is MOST important to the success of an information security program?',
    choice1: 'Security awareness training',
    choice2: 'Achievable goals and objectives',
    choice3: 'Senior management sponsorship',
    choice4: 'Adequate start-up budget and staffing',
    
    answer: 3 //'<br>  Explanation: Sufficient senior management support is the most important factor for the success of aninformation security program. Security awareness training, although important, is secondary.Achievable goals and objectives as well as having adequate budgeting and staffing are importantfactors, but they will not ensure success if senior management support is not present.'
    },
    {
    question: '313 Which of the following is MOST important for a successful information security program?',
    choice1: 'Adequate training on emerging security technologies',
    choice2: 'Open communication with key process owners',
    choice3: 'Adequate policies, standards and procedures',
    choice4: 'Executive management commitment',
    
    answer: 4 //'<br>  Explanation: Sufficient executive management support is the most important factor for the success of aninformation security program. Open communication, adequate training, and good policies and procedures, while important, are not as important as support from top management; they will notensure success if senior management support is not present.'
    },
    {
    question: '314 Which of the following is the MOST effective solution for preventing individuals external to theorganization from modifying sensitive information on a corporate database?',
    choice1: 'Screened subnets',
    choice2: 'Information classification policies and procedures',
    choice3: 'Role-based access controls',
    choice4: 'Intrusion detection system (IDS)',
    
    answer: 1 //'<br>  Explanation: Screened subnets are demilitarized zones (DMZs) and are oriented toward preventing attacks onan internal network by external users. The policies and procedures to classify information willultimately result in better protection but they will not prevent actual modification. Role-basedaccess controls would help ensure that users only had access to files and systems appropriate fortheir job role. Intrusion detection systems (IDS) are useful to detect invalid attempts but they willnot prevent attempts.'
    },
    {
    question: '315 Which of the following technologies is utilized to ensure that an individual connecting to acorporate internal network over the Internet is not an intruder masquerading as an authorizeduser?',
    choice1: 'Intrusion detection system (IDS)',
    choice2: 'IP address packet filtering',
    choice3: 'Two-factor authentication',
    choice4: 'Embedded digital signature',
    answer: 3 //'<br>  Explanation: Two-factor authentication provides an additional security mechanism over and above that providedby passwords alone. This is frequently used by mobile users needing to establish connectivity to a corporate network. IP address packet filtering would protect against spoofing an internal addressbut would not provide strong authentication. An intrusion detection system (IDS) can be used todetect an external attack but would not help in authenticating a user attempting to connect. Digitalsignatures ensure that transmitted information can be attributed to the named sender.'
    },
    {
    question: '316 What is an appropriate frequency for updating operating system (OS) patches on productionservers?',
    choice1: 'During scheduled rollouts of new applications',
    choice2: 'According to a fixed security patch management schedule',
    choice3: 'Concurrently with quarterly hardware maintenance',
    choice4: 'Whenever important security patches are released',
    
    answer: 4 //'<br>  Explanation: Patches should be applied whenever important security updates are releasechoice4: They should not bedelayed to coincide with other scheduled rollouts or maintenance. Due to the possibility of creatinga system outage, they should not be deployed during critical periods of application activity such asmonth-end or quarter-end closing.',
    },
    {
    question: '317 Which of the following devices should be placed within a DMZ?',
    choice1: 'Proxy server',
    choice2: 'Application server',
    choice3: 'Departmental server',
    choice4: 'Data warehouse server',
    
    answer: 2 //'<br>  Explanation: An application server should normally be placed within a demilitarized zone (DMZ) to shield theinternal network. Data warehouse and departmental servers may contain confidential or valuabledata and should always be placed on the internal network, never on a DMZ that is subject tocompromise. A proxy server forms the inner boundary of the DMZ but is not placed within it.'
    },
    {
    question: '318 A border router should be placed on which of the following?',
    choice1: 'Web server',
    choice2: 'IDS server',
    choice3: 'Screened subnet',
    choice4: 'Domain boundary',
    
    answer: 4 //'<br>  Explanation: A border router should be placed on a (security) domain boundary. Placing it on a web server orscreened subnet, which is a demilitarized zone (DMZ) would not provide any protection. Borderrouters are positioned on the boundary of the network, but do not reside on a server.'
    },
    {
    question: '319 An e-commerce order fulfillment web server should generally be placed on which of the following?',
    choice1: 'Internal network',
    choice2: 'Demilitarized zone (DMZ)',
    choice3: 'Database server',
    choice4: 'Domain controller',
    
    answer: 2 //'<br>  Explanation: An e-commerce order fulfillment web server should be placed within a DMZ to protect it and theinternal network from external attack. Placing it on the internal network would expose the internalnetwork to potential attack from the Internet. Since a database server should reside on the internalnetwork, the same exposure would exist. Domain controllers would not normally share the samephysical device as a web server.'
    },
    {
    question: '320 Secure customer use of an e-commerce application can BEST be accomplished through:',
    choice1: 'data encryption.',
    choice2: 'digital signatures.',
    choice3: 'strong passwords.',
    choice4: 'two-factor authentication.',
    
    answer: 1 //'<br>  Explanation: Encryption would be the preferred method of ensuring confidentiality in customer communicationswith an e-commerce application. Strong passwords, by themselves, would not be sufficient sincethe data could still be intercepted, while two-factor authentication would be impractical. Digitalsignatures would not provide a secure means of communication. In most business-to-customer (B-to-C) web applications, a digital signature is also not a practical solution.'
    },
    {
    question: '321 What is the BEST defense against a Structured Query Language (SQL) injection attack?',
    choice1: 'Regularly updated signature files',
    choice2: 'A properly configured firewall',
    choice3: 'An intrusion detection system',
    choice4: 'Strict controls on input fields',
    
    answer: 4 //'<br>  Explanation: Structured Query Language (SQL) injection involves the typing of programming command statements within a data entry field on a web page, usually with the intent of fooling the applicationinto thinking that a valid password has been entered in the password entry fielchoice4: The best defenseagainst such an attack is to have strict edits on what can be typed into a data input field so that programming commands will be rejectechoice4: Code reviews should also be conducted to ensure thatsuch edits are in place and that there are no inherent weaknesses in the way the code is written;software is available to test for such weaknesses. All other choices would fail to prevent such anattack.'
    },
    {
    question: '322 Which of the following is the MOST important consideration when implementing an intrusion detection system (IDS)?',
    choice1: 'Tuning',
    choice2: 'Patching',
    choice3: 'Encryption',
    choice4: 'Packet filtering',
    
    answer: 1 //'<br>  Explanation: If an intrusion detection system (IDS) is not properly tuned it will generate an unacceptable number of false positives and/or fail to sound an alarm when an actual attack is underway.Patching is more related to operating system hardening, while encryption and packet filteringwould not be as relevant.'
    },
    {
    question: '323 Which of the following is the MOST important consideration when securing customer credit card data acquired by a point-of-sale (POS) cash register?',
    choice1: 'Authentication',
    choice2: 'Hardening',
    choice3: 'Encryption',
    choice4: 'Nonrepudiation',
    
    answer: 3 //'<br>  Explanation: Cardholder data should be encrypted using strong encryption techniques. Hardening would besecondary in importance, while nonrepudiation would not be as relevant. Authentication of thepoint-of-sale (POS) terminal is a previous step to acquiring the card information.'
    },
    {
    question: '324 Which of the following practices is BEST to remove system access for contractors and othertemporary users when it is no longer required?',
    choice1: 'Log all account usage and send it to their manager',
    choice2: 'Establish predetermined automatic expiration dates',
    choice3: 'Require managers to e-mail security when the user leaves',
    choice4: 'Ensure each individual has signed a security acknowledgement',
    
    answer: 2 //'<br>  Explanation: Predetermined expiration dates are the most effective means of removing systems access fortemporary users. Reliance on managers to promptly send in termination notices cannot always becounted on, while requiring each individual to sign a security acknowledgement would have littleeffect in this case.'
    },
    {
    question: '325 Primary direction on the impact of compliance with new regulatory requirements that may lead to major application system changes should be obtained from the:',
    choice1: 'corporate internal auditor.',
    choice2: 'System developers/analysts.',
    choice3: 'key business process owners.',
    choice4: 'corporate legal counsel.',
    
    answer: 3 //'<br>  Explanation: Business process owners are in the best position to understand how new regulatory requirementsmay affect their systems. Legal counsel and infrastructure management, as well as internalauditors, would not be in as good a position to fully understand all ramifications.'
    }
    ]