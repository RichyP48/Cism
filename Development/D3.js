
window.questions = [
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
    question: '283 Which of the following is the BEST metric for evaluating the effectiveness of security awareness wining? The number of:',
    choice1: 'password resets.',
    choice2: 'reported incidents.',
    choice3: 'incidents resolved:',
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
    
    answer: 3 //,'<br>  Explanation: Service level agreements (SLAs) provide metrics to which outsourcing firms can be held accountable. This is more important than a limitation on the outsourcing firm\'s liability, a right-to-terminate clause or a hold- harmless agreement which involves liabilities to third parties.'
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
    question: '300 When application-level security controlled by business process owners is found to be poorly managed, which of the following could BEST improve current practices?',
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
    
    question: '305 Which of the following is the MOST important item to include when developing web hosting agreements with third-party providers?',//
    choice1: 'Termination conditions',
    choice2: 'Liability limits',
    choice3: 'Service levels',
    choice4: 'Privacy restrictions',
    
    answer: 3 //'<br>  Explanation: Service levels are key to holding third parties accountable for adequate delivery of services. Thisis more important than termination conditions, privacy restrictions or liability limitations.',
    },
    {
    question: '306 The BEST metric for evaluating the effectiveness of a firewall is the:',
    choice1: 'number of attacks blocked:',
    choice2: 'number of packets droppechoice4:',
    choice3: 'average throughput rate.',
    choice4: 'number of firewall rules.',
    
    answer: 1 //'<br>  Explanation: The number of attacks blocked indicates whether a firewall is performing as intendechoice4: The numberof packets dropped does not necessarily indicate the level of effectiveness. The number of firewallrules and the average throughput rate are not effective measurements.'
    },
    {
    question: '307 Which of the following ensures that newly identified security weaknesses in an operating system are mitigated in a timely fashion?',
    choice1: 'Patch management',
    choice2: 'Change management',
    choice3: 'Security baselines',
    choice4: 'Acquisition management',
    
    answer: 1 //'<br>  Explanation: Patch management involves the correction of software weaknesses and helps ensure that newlyidentified exploits are mitigated in a timely fashion. Change management controls the process ofintroducing changes to systems. Security baselines provide minimum recommended settings.Acquisition management controls the purchasing process.'
    },
    {
    question: '308 The MAIN advantage of implementing automated password synchronization is that it:',
    choice1: 'reduces overall administrative workload:',
    choice2: 'increases security between multi-tier systems.',
    choice3: 'allows passwords to be changed less frequently.',
    choice4: 'reduces the need for two-factor authentication.',
    
    answer: 1 //'<br>  Explanation: Automated password synchronization reduces the overall administrative workload of resettingpasswords. It does not increase security between multi-tier systems, allow passwords to bechanged less frequently or reduce the need for two-factor authentication.'
    },
    {
    
    question: '309 Which of the following tools is MOST appropriate to assess whether information security governance objectives are being met?',
    choice1: 'SWOT analysis',
    choice2: 'Waterfall chart',
    choice3: 'Gap analysis',
    choice4: 'Balanced scorecard',
    
    answer: 4 //'<br>  Explanation: The balanced scorecard is most effective for evaluating the degree to which information security objectives are being met. A SWOT analysis addresses strengths, weaknesses, opportunities andthreats. Although useful, a SWOT analysis is not as effective a tool. Similarly, a gap analysis,while useful for identifying the difference between the current state and the desired future state, isnot the most appropriate tool. A waterfall chart is used to understand the flow of one process intoanother.'
    },
    {
    question: '310 Which of the following is MOST effective in preventing the introduction of a code modification that may reduce the security of a critical business application?',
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
    },
    {
        question : '326 Which of the following is the MOST important item to consider when evaluating products to monitor security across the enterprise?',
        choice1: 'Ease of installation',
        choice2: 'Product documentation',
        choice3: 'Available support',
        choice4: 'System overhead',
    
        answer: 4 //<br>  Explanation:', Monitoring products can impose a significant impact ON system overhead for servers andnetworks.', Product documentation, telephone support and ease of installation, while all important,would be secondary.',
    
    },{
        question : '327 Which of the following is the MOST important guideline when using software to scan for security exposures within a corporate network?',
        choice1: 'Never use open source tools',
        choice2: 'Focus only on production servers',
        choice3: 'Follow a linear process for attacks',
        choice4: 'Do not interrupt production processes',
    
        answer: 4 //<br>  Explanation:', The first rule of scanning for security exposures is to not break anything.', This includes theinterruption of any running processes.', Open source tools are an excellent resource for performingscans.', Scans should focus on both the test and production environments since, if compromised,the test environment could be used as a platform from which to attack production servers.', Finally,the process of scanning for exposures is more of a spiral process than a linear process.',
    
    },{
        question : '328 Which of the following BEST ensures that modifications made to in-house developed business applications do not introduce new security exposures?',
        choice1: 'Stress testing',
        choice2: 'Patch management',
        choice3: 'Change management',
        choice4: 'Security baselines',
    
        answer: 3 //<br>  Explanation:', Change management controls the process of introducing changes to systems to ensure thatunintended changes are not introduced: 'Patch management involves the correction of software weaknesses and helps ensure that newly identified exploits are mitigated in a timely fashion.',Security baselines provide minimum recommended settings.', Stress testing ensures that there areno scalability problems.',
    
    },{
        question : '329 The advantage of Virtual Private Network (VPN) tunneling for remote users is that it:',
        choice1: 'helps ensure that communications are secure.',
        choice2: 'increases security between multi-tier systems.',
        choice3: 'allows passwords to be changed less frequently.',
        choice4: 'eliminates the need for secondary authentication.',
    
        answer: 1 //<br>  Explanation:', Virtual Private Network (VPN) tunneling for remote users provides an encrypted link that helpsensure secure communications.', It does not affect password change frequency, nor does iteliminate the need for secondary authentication or affect security within the internal network.',
    
    },{
        question : '330 Which of the following is MOST effective for securing wireless networks as a point of entry into acorporate network?',
        choice1: 'Boundary router',
        choice2: 'Strong encryption',
        choice3: 'Internet-facing firewall',
        choice4: 'Intrusion detection system (IDS)',
    
        answer: 2 //<br>  Explanation:', Strong encryption is the most effective means of protecting wireless networks.', Boundary routers,intrusion detection systems (IDSs) and firewalling the Internet would not be as effective.',
    
    },{
        question : '331 Which of the following is MOST effective in protecting against the attack technique known asphishing?',
        choice1: 'Firewall blocking rules',
        choice2: 'Up-to-date signature files',
        choice3: 'Security awareness training',
        choice4: 'Intrusion detection monitoring',
    
        answer: 3 //<br>  Explanation:', Phishing relies on social engineering techniques.', Providing good security awareness training willbest reduce the likelihood of such an attack being successful.', Firewall rules, signature files andintrusion detection system (IDS) monitoring will be largely unsuccessful at blocking this kind ofattack.',
    
    },{
        question : '332 When a newly installed system for synchronizing passwords across multiple systems and platforms abnormally terminates without warning, which of the following should automatically occur FIRST?',
        choice1: 'The firewall should block all inbound traffic during the outage',
        choice2: 'All systems should block new logins until the problem is corrected',
        choice3: 'Access control should fall back to no synchronized mode',
        choice4: 'System logs should record all user activity for later analysis',
    
        answer: 3 //<br>  Explanation:', The best mechanism is for the system to fallback to the original process of logging on individuallyto each system.', Blocking traffic and new logins would be overly restrictive to the conduct ofbusiness, while recording all user activity would add little value.',
    
    },{
        question : '333 Which of the following is the MOST important risk associated with middleware in a client-server environment?',
        choice1: 'Server patching may be prevented',
        choice2: 'System backups may be incomplete',
        choice3: 'System integrity may be affected',
        choice4: 'End-user sessions may be hijacked',
    
        answer: 3 //<br>  Explanation:', The major risk associated with middleware in a client-server environment is that system integritymay be adversely affected because of the very purpose of middleware, which is intended tosupport multiple operating environments interacting concurrently.', Lack of proper software tocontrol portability of data or programs across multiple platforms could result in a loss of data orprogram integrity.', All other choices are less likely to occur.',
    
    },{
        question : '334 An outsource service provider must handle sensitive customer information. Which of the followingis MOST important for an information security manager to know?',
        choice1: 'Security in storage and transmission of sensitive data',
        choice2: 'Provider\'s level of compliance with industry standards',
        choice3: 'Security technologies in place at the facility',
        choice4: 'Results of the latest independent security review',
    
        answer: 1 //<br>  Explanation:', Mow the outsourcer protects the storage and transmission of sensitive information will allow aninformation security manager to understand how sensitive data will be protected: 'Choice B is animportant but secondary consideration.', Choice C is incorrect because security technologies arenot the only components to protect the sensitive customer information.', Choice D is incorrectbecause an independent security review may not include analysis on how sensitive customerinformation would be protected.',
    
    },{
        question : '335 Which of the following security mechanisms is MOST effective in protecting classified data that have been encrypted to prevent disclosure and transmission outside the organization\'s network?',
        choice1: 'Configuration of firewalls',
        choice2: 'Strength of encryption algorithms',
        choice3: 'Authentication within application',
        choice4: 'Safeguards over keys',
    
        answer: 4 //<br>  Explanation:', If keys are in the wrong hands, documents will be able to be read regardless of where they are onthe network.', Choice A is incorrect because firewalls can be perfectly configured, but if the keysmake it to the other side, they will not prevent the document from being decrypted: 'Choice B isincorrect because even easy encryption algorithms require adequate resources to break, whereasencryption keys can be easily used: 'Choice C is incorrect because the application "front door"controls may be bypassed by accessing data directly.',
    
    },{
        question : '336 In the process of deploying a new e-mail system, an information security manager would like to ensure the confidentiality of messages while in transit. Which of the following is the MOST appropriate method to ensure data confidentiality in a new e-mail system implementation?',
        choice1: 'Encryption',
        choice2: 'Digital certificate',
        choice3: 'Digital signature',
        choice4: 'I lashing algorithm',
        answer: 1 //<br>  Explanation:', To preserve confidentiality of a message while in transit, encryption should be implemented.',Choices B and C only help authenticate the sender and the receiver.', Choice D ensures integrity.',
    
    },{
        question : '337 The MOST important reason that statistical anomaly-based intrusion detection systems (slat IDSs)are less commonly used than signature-based IDSs, is that stat IDSs:',
        choice1: 'create more overhead than signature-based IDSs.',
        choice2: 'cause false positives from minor changes to system variables.',
        choice3: 'generate false alarms from varying user or system actions.',
        choice4: 'cannot detect new types of attacks.',
    
        answer: 3 //<br>  Explanation:', A statistical anomaly-based intrusion detection system (stat IDS) collects data from normal trafficand establishes a baseline.', It then periodically samples the network activity based on statisticalmethods and compares samples to the baseline.', When the activity is outside the baselineparameter (clipping level), the IDS notifies the administrator.', The baseline variables can include ahost's memory or central processing unit (CPU) usage, network packet types and packetquantities.', If actions of the users or the systems on the network vary widely with periods of lowactivity and periods of frantic packet exchange, a stat IDS may not be suitable, as the dramaticswing from one level to another almost certainly will generate false alarms.', This weakness willhave the largest impact on the operation of the IT systems.', Due to the nature of stat IDSoperations (i.',e.',, they must constantly attempt to match patterns of activity to the baselineparameters), a stat IDS requires much more overhead and processing than signature-basedversions.', Due to the nature of a stat IDS—based on statistics and comparing data with baselineparameters—this type of IDS may not detect minor changes to system variables and maygenerate many false positives.', Choice D is incorrect; since the stat IDS can monitor multiplesystem variables, it can detect new types of variables by tracing for abnormal activity of any kind.',
    
    },{
        question : '338 An information security manager uses security metrics to measure the:',
        choice1: 'performance of the information security program.',
        choice2: 'performance of the security baseline.',
        choice3: 'effectiveness of the security risk analysis.',
        choice4: 'effectiveness of the incident response team.',
    
        answer: 1 //<br>  Explanation:', The security metrics should be designed so that there is a relationship to the performance of theoverall security program in terms of effectiveness measurement.', Use of security metrics occursafter the risk assessment process and does not measure it.', Measurement of the incident responseteam performance is included in the overall program performance, so this is an incompleteanswer.',
    
    },{
        question : '339 The MOST important success factor to design an effective IT security awareness program is to:',
        choice1: 'customize the content to the target audience.',
        choice2: 'ensure senior management is represented.',
        choice3: 'ensure that all the staff is trained.',
        choice4: 'avoid technical content but give concrete examples.',
    
        answer: 1 //<br>  Explanation:', Awareness training can only be effective if it is customized to the expectations and needs ofattendees.', Needs will be quite different depending on the target audience and will vary betweenbusiness managers, end users and IT staff; program content and the level of detail communicatedwill therefore be different.', Other criteria are also important; however, the customization of contentis the most important factor.',
    
    },{
        question : '340 Which of the following practices completely prevents a man-in-the-middle (MitM) attack betweentwo hosts?',
        choice1: 'Use security tokens for authentication',
        choice2: 'Connect through an IPSec VPN',
        choice3: 'Use https with a server-side certificate',
        choice4: 'Enforce static media access control (MAC) addresses',
    
        answer: 2 //<br>  Explanation:', IPSec effectively prevents man-in-the-middle (MitM) attacks by including source and destinationIPs within the encrypted portion of the packet.', The protocol is resilient to MitM attacks.', Usingtoken-based authentication does not prevent a MitM attack; however, it may help eliminatereusability of stolen cleartext credentials.', An https session can be intercepted through DomainName Server (DNS) or Address Resolution Protocol (ARP) poisoning.', ARP poisoning—a specifickind of MitM attack—may be prevented by setting static media access control (MAC) addresses.',Nevertheless, DNS and NetBIOS resolution can still be attacked to deviate traffic.',
    
    },{
        question : '341 Which of the following features is normally missing when using Secure Sockets Layer (SSL) in aweb browser?',
        choice1: 'Certificate-based authentication of web client',
        choice2: 'Certificate-based authentication of web server',
        choice3: 'Data confidentiality between client and web server',
        choice4: 'Multiple encryption algorithms',
    
        answer: 1 //<br>  Explanation:', Web browsers have the capability of authenticating through client-based certificates; nevertheless,it is not commonly used: 'When using https, servers always authenticate with a certificate and,once the connection is established, confidentiality will be maintained between client and server.', Bydefault, web browsers and servers support multiple encryption algorithms and negotiate the bestoption upon connection.',
    
    },{
        question : '342 The BEST protocol to ensure confidentiality of transmissions in a business-to-customer (B2C)financial web application is:',
        choice1: 'Secure Sockets Layer (SSL).',
        choice2: 'Secure Shell (SSH).',
        choice3: 'IP Security (IPSec).',
        choice4: 'Secure/Multipurpose Internet Mail Extensions (S/MIME ).',
    
        answer: 1 //<br>  Explanation:', Secure Sockets Layer (SSL) is a cryptographic protocol that provides secure communicationsproviding end point authentication and communications privacy over the Internet.', In typical use, alldata transmitted between the customer and the business are, therefore, encrypted by thebusiness's web server and remain confidential.', SSH File Transfer Protocol (SFTP) is a networkprotocol that provides file transfer and manipulation functionality over any reliable data stream.', It istypically used with the SSH-2 protocol to provide secure file transfer.', IP Security (IPSec) is astandardized framework for securing Internet Protocol (IP) communications by encrypting and/orauthenticating each IP packet in a data stream.', There are two modes of IPSec operation:', transportmode and tunnel mode.', Secure/Multipurpose Internet Mail Extensions (S/MIME) is a standard forpublic key encryption and signing of e-mail encapsulated in MIME; it is not a web transaction protocol.',
    
    },{
        question : '343 A message that has been encrypted by the sender\'s private key and again by the receiver\'spublic key achieves:',
        choice1: 'authentication and authorization.',
        choice2: 'confidentiality and integrity.',
        choice3: 'confidentiality and nonrepudiation.',
        choice4: 'authentication and nonrepudiation.',
    
        answer: 3 //<br>  Explanation:', Encryption by the private key of the sender will guarantee authentication and nonrepudiation.',Encryption by the public key of the receiver will guarantee confidentiality.',
    
    },{
        question : '344 When a user employs a client-side digital certificate to authenticate to a web server through Secure Socket Layer (SSI), confidentiality is MOST vulnerable to which of the following?',
        choice1: 'IP spoofing',
        choice2: 'Man-in-the-middle attack',
        choice3: 'Repudiation',
        choice4: 'Trojan',
    
        answer: 4 //<br>  Explanation:', A Trojan is a program that gives the attacker full control over the infected computer, thus allowingthe attacker to hijack, copy or alter information after authentication by the user.', IP spoofing will notwork because IP is not used as an authentication mechanism.', Man-in-the-middle attacks are notpossible if using SSL with client-side certificates.', Repudiation is unlikely because client-sidecertificates authenticate the user.',
    
    },{
        question : '345 Which of the following is the MOST relevant metric to include in an information security quarterly report to the executive committee?',
        choice1: 'Security compliant servers trend report',
        choice2: 'Percentage of security compliant servers',
        choice3: 'Number of security patches applied',
        choice4: 'Security patches applied trend report',
    
        answer: 1 //<br>  Explanation:', The percentage of compliant servers will be a relevant indicator of the risk exposure of theinfrastructure.', However, the percentage is less relevant than the overall trend, which wouldprovide a measurement of the efficiency of the IT security program.', The number of patchesapplied would be less relevant, as this would depend on the number of vulnerabilities identifiedand patches provided by vendors.',
    
    },{
        question : '346 It is important to develop an information security baseline because it helps to define:',
        choice1: 'critical information resources needing protection.',
        choice2: 'a security policy for the entire organization.',
        choice3: 'the minimum acceptable security to be implemented.',
        choice4: 'required physical and logical access controls.',
    
        answer: 3 //<br>  Explanation:', Developing an information security baseline helps to define the minimum acceptable security thatwill be implemented to protect the information resources in accordance with the respectivecriticality levels.', Before determining the security baseline, an information security manager mustestablish the security policy, identify criticality levels of organization's information resources andassess the risk environment in which those resources operate.',
    
    },{
        question : '347 Which of the following BEST provides message integrity, sender identity authentication and nonrepudiation?',
        choice1: 'Symmetric cryptography',
        choice2: 'Public key infrastructure (PKI)',
        choice3: 'Message hashing',
        choice4: 'Message authentication code',
    
        answer: 2 //<br>  Explanation:', Public key infrastructure (PKI) combines public key encryption with a trusted third party to publish sand revoke digital certificates that contain the public key of the sender.', Senders can digitally sign amessage with their private key and attach their digital certificate (provided by the trusted thirdparty).', These characteristics allow senders to provide authentication, integrity validation andnonrepudiation.', Symmetric cryptography provides confidentiality.', Mashing can provide integrityand confidentiality.', Message authentication codes provide integrity.',
    
    },{
        question : '348 Which of the following controls is MOST effective in providing reasonable assurance of physical access compliance to an unmanned server room controlled with biometric devices?',
        choice1: 'Regular review of access control lists',
        choice2: 'Security guard escort of visitors',
        choice3: 'Visitor registry log at the door',
        choice4: 'A biometric coupled with a PIN',
    
        answer: 1 //<br>  Explanation:', A review of access control lists is a detective control that will enable an information securitymanager to ensure that authorized persons are entering in compliance with corporate policy.',Visitors accompanied by a guard will also provide assurance but may not be cost effective.', Avisitor registry is the next cost-effective control.', A biometric coupled with a PIN will strengthen theaccess control; however, compliance assurance logs will still have to be reviewed.',
    
    },{
        question : '349 To BEST improve the alignment of the information security objectives in an organization, the chief information security officer (CISO) should:',
        choice1: 'revise the information security program.',
        choice2: 'evaluate a balanced business scorecard.',
        choice3: 'conduct regular user awareness sessions.',
        choice4: 'perform penetration tests.',
    
        answer: 2 //<br>  Explanation:', The balanced business scorecard can track the effectiveness of how an organization executes it information security strategy and determine areas of improvement.', Revising the informationsecurity program may be a solution, but is not the best solution to improve alignment of theinformation security objectives.', User awareness is just one of the areas the organization musttrack through the balanced business scorecarchoice4: 'Performing penetration tests does not affectalignment with information security objectives.',
    
    },{
        question : '350 What is the MOST important item to be included in an information security policy?',
        choice1: 'The definition of roles and responsibilities',
        choice2: 'The scope of the security program',
        choice3: 'The key objectives of the security program',
        choice4: 'Reference to procedures and standards of the security program',
    
        answer: 3 //<br>  Explanation:', Stating the objectives of the security program is the most important element to ensure alignment with business goals.', The other choices are part of the security policy, but they are not as important.',
    
    },{
        question : '351 In an organization, information systems security is the responsibility of:',
        choice1: 'all personnel.',
        choice2: 'information systems personnel.',
        choice3: 'information systems security personnel.',
        choice4: 'functional personnel.',
    
        answer: 1 //<br>  Explanation:', All personnel of the organization have the responsibility of ensuring information systems security-this can include indirect personnel such as physical security personnel.', Information systemssecurity cannot be the responsibility of information systems personnel alone since they cannotensure security.', Information systems security cannot be the responsibility of information systemssecurity personnel alone since they cannot ensure security.', Information systems security cannotbe the responsibility of functional personnel alone since they cannot ensure security.',
    
    },{
        question : '352 An organization without any formal information security program that has decided to implement information security best practices should FIRST:',
        choice1: 'invite an external consultant to create the security strategy.',
        choice2: 'allocate budget based on best practices.',
        choice3: 'benchmark similar organizations.',
        choice4: 'define high-level business security requirements.',
    
        answer: 4 //<br>  Explanation:', All four options are valid steps in the process of implementing information security best practices;however, defining high-level business security requirements should precede the others becausethe implementation should be based on those security requirements.',
    
    },{
        question : '353 When considering the value of assets, which of the following would give the information security manager the MOST objective basis for measurement of value delivery in information security governance?',
        choice1: 'Number of controls',
        choice2: 'Cost of achieving control objectives',
        choice3: 'Effectiveness of controls',
        choice4: 'Test results of controls',
    
        answer: 2 //<br>  Explanation:', Comparison of cost of achievement of control objectives and corresponding value of assets soughtto be protected would provide a sound basis for the information security manager to measurevalue delivery.', Number of controls has no correlation with the value of assets unless theeffectiveness of the controls and their cost are also evaluated: 'Effectiveness of controls has nocorrelation with the value of assets unless their costs are also evaluated: 'Test results of controlshave no correlation with the value of assets unless the effectiveness of the controls and their costare also evaluated.',
    
    },{
        question : '354 Which of the following would be the BEST metric for the IT risk management process?',
        choice1: 'Number of risk management action plans',
        choice2: 'Percentage of critical assets with budgeted remedial',
        choice3: 'Percentage of unresolved risk exposures',
        choice4: 'Number of security incidents identified',
    
        answer: 2 //<br>  Explanation:', Percentage of unresolved risk exposures and the number of security incidents identified contributeto the IT risk management process, but the percentage of critical assets with budgeted remedial isthe most indicative metric. 'Number of risk management action plans is not useful for assessing thequality of the process.',
    
    
    },{
        question : '355 Which of the following is a key area of the ISO 27001 framework?',
        choice1: 'Operational risk assessment',
        choice2: 'Financial crime metrics',
        choice3: 'Capacity management',
        choice4: 'Business continuity management',
    
        answer: 4 //<br>  Explanation:', Operational risk assessment, financial crime metrics and capacity management can complementthe information security framework, but only business continuity management is a key component.',
    
    },{
        question : '356 The MAIN goal of an information security strategic plan is to:',
        choice1: 'develop a risk assessment plan.',
        choice2: 'develop a data protection plan.',
        choice3: 'protect information assets and resources.',
        choice4: 'establish security governance.',
    
        answer: 3 //<br>  Explanation:', The main goal of an information security strategic plan is to protect information assets andresources.', Developing a risk assessment plan and H data protection plan, and establishingsecurity governance refer to tools utilized in the security strategic plan that achieve the protectionof information assets and resources.',
    
    },{ 
        question : '357 Which of the following, using public key cryptography, ensures authentication, confidentiality and nonrepudiation of a message?',
        choice1: 'Encrypting first by receiver\'s private key and second by sender\'s public key',
        choice2: 'Encrypting first by sender\'s private key and second by receiver\'s public key',
        choice3: 'Encrypting first by sender\'s private key and second decrypting by sender\'s public key',
        choice4: 'Encrypting first by sender\'s public key and second by receiver\'s private key',
    
        answer: 2 //<br>  Explanation:', Encrypting by the sender's private key ensures authentication.', By being able to decrypt with thesender's public key, the receiver would know that the message is sent by the sender only and thesender cannot deny/repudiate the message.', By encrypting with the sender's public key secondly,only the sender will be able to decrypt the message and confidentiality is assured: 'The receiver'sprivate key is private to the receiver and the sender cannot have it for encryption.', Similarly, thereceiver will not have the private key of the sender to decrypt the second-level encryption.', In the case of encrypting first by the sender's private key anchoice4: 'second, decrypting by the sender's publickey, confidentiality is not ensured since the message can be decrypted by anyone using thesender's public key.', The receiver's private key would not be available to the sender for second-level encryption.', Similarly, the sender's private key would not be available to the receiver fordecrypting the message.',
    
    },{
        question : '358 The main mail server of a financial institution has been compromised at the superuser level; the only way to ensure the system is secure would be to:',
        choice1: 'change the root password of the system.',
        choice2: 'implement multifactor authentication.',
        choice3: 'rebuild the system from the original installation medium.',
        choice4: 'disconnect the mail server from the network.',
    
        answer: 3 //<br>  Explanation:', Rebuilding the system from the original installation medium is the only way to ensure all securityvulnerabilities and potential stealth malicious programs have been destroyed: 'Changing the rootpassword of the system does not ensure the integrity of the mail server.', Implementing multifactorauthentication is an aftermeasure and does not clear existing security threats.', Disconnecting themail server from the network is an initial step, but does not guarantee security.',
    
    },{
        question : '359 The IT function has declared that, when putting a new application into production, it is not necessary to update the business impact analysis (BIA) because it does not produce modifications in the business processes. The information security manager should:',
        choice1: 'verify the decision with the business units.',
        choice2: 'check the system\'s risk analysis.',
        choice3: 'recommend update after post implementation review.',
        choice4: 'request an audit review.',
    
        answer: 1 //<br>  Explanation:', Verifying the decision with the business units is the correct answer because it is not the ITfunction's responsibility to decide whether a new application modifies business processes ChoiceB does not consider the change in the applications.', Choices C and D delay the update.',
    
    },{
        question : '360 A risk assessment study carried out by an organization noted that there is no segmentation of the local area network (LAN). Network segmentation would reduce the potential impact of which of thefollowing?',
        choice1: 'Denial of service (DoS) attacks',
        choice2: 'Traffic sniffing',
        choice3: 'Virus infections',
        choice4: 'IP address spoofing',
    
        answer: 2 //<br>  Explanation:', Network segmentation reduces the impact of traffic sniffing by limiting the amount of traffic thatmay be visible on any one network segment.', Network segmentation would not mitigate the riskposed by denial of service (DoS) attacks, virus infections or IP address spoofing since each ofthese would be able to traverse network segments.',
    
    },{
        question : '361 The PRIMARY objective of an Internet usage policy is to prevent:',
        choice1: 'access to inappropriate sites.',
        choice2: 'downloading malicious code.',
        choice3: 'violation of copyright laws.',
        choice4: 'disruption of Internet access.',
    
        answer: 4 //<br>  Explanation:', Unavailability of Internet access would cause a business disruption.', The other three objectives aresecondary.',
    
    },{
        question : '362 An internal review of a web-based application system finds the ability to gain access to all employees accounts by changing the employee\'s ID on the URL used for accessing the account.The vulnerability identified is:',
        choice1: 'broken authentication.',
        choice2: 'unvalidated input.',
        choice3: 'cross-site scripting.',
        choice4: 'structured query language (SQL) injection.',
    
        answer: 1 //<br>  Explanation:', The authentication process is broken because, although the session is valid, the applicationshould reauthenticate when the input parameters are changed: 'The review provided validemployee IDs, and valid input was processed: 'The problem here is the lack of reauthenticationwhen the input parameters are changed: 'Cross-site scripting is not the problem in this case sincethe attack is not transferred to any other user's browser to obtain the output.', Structured querylanguage (SQL) injection is not a problem since input is provided as a valid employee ID and noSQL queries are injected to provide the output.',
    
    },{
        question : '363 A test plan to validate the security controls of a new system should be developed during whichphase of the project?',
        choice1: 'Testing',
        choice2: 'Initiation',
        choice3: 'Design',
        choice4: 'Development',
    
        answer: 3 //<br>  Explanation:', In the design phase, security checkpoints are defined and a test plan is developed: 'The testingphase is too late since the system has already been developed and is in production testing.', In theinitiation phase, the basic security objective of the project is acknowledged: 'Development is thecoding phase and is too late to consider test plans.',
    
    },{
        question : '364 The MOST effective way to ensure that outsourced service providers comply with the organization\'s information security policy would be:',
        choice1: 'service level monitoring.',
        choice2: 'penetration testing.',
        choice3: 'periodically auditing.',
        choice4: 'security awareness training.',
    
        answer: 3 //<br>  Explanation:', Regular audit exercise can spot any gap in the information security compliance.', Service levelmonitoring can only pinpoint operational issues in the organization's operational environment.',Penetration testing can identify security vulnerability but cannot ensure information complianceTraining can increase users' awareness on the information security policy, but is not moreeffective than auditing.',
    
    },{
        question : '365 In order to protect a network against unauthorized external connections to corporate systems, the information security manager should BEST implement:',
        choice1: 'a strong authentication.',
        choice2: 'IP antispoofing filtering.',
        choice3: 'network encryption protocol.',
        choice4: 'access lists of trusted devices.',
    
        answer: 1 //<br>  Explanation:', Strong authentication will provide adequate assurance on the identity of the users, while IPantispoofing is aimed at the device rather than the user.', Encryption protocol ensures dataconfidentiality and authenticity while access lists of trusted devices are easily exploited by spoofedidentity of the clients.',
    
    },{
        question : '366 The PRIMARY driver to obtain external resources to execute the information security program isthat external resources can:',
        choice1: 'contribute cost-effective expertise not available internally.',
        choice2: 'be made responsible for meeting the security program requirements.',
        choice3: 'replace the dependence on internal resources.',
        choice4: 'deliver more effectively on account of their knowledge.',
    
        answer: 1 //<br>  Explanation:', Choice A represents the primary driver for the information security manager to make use ofexternal resources.', The information security manager will continue to be responsible for meetingthe security program requirements despite using the services of external resources.', The externalresources should never completely replace the role of internal resources from a strategicperspective.', The external resources cannot have a better knowledge of the business of theinformation security manager's organization than do the internal resources.',
    
    },{
        question : '367 Priority should be given to which of the following to ensure effective implementation of information security governance?',
        choice1: 'Consultation',
        choice2: 'Negotiation',
        choice3: 'Facilitation',
        choice4: 'Planning',
    
        answer: 4 //<br>  Explanation:', Planning is the key to effective implementation of information security governance.', Consultation,negotiation and facilitation come after planning.',
    
    },{
        question : '368 The MAIN reason for deploying a public key infrastructure (PKI) when implementing an information security program is to:',
        choice1: 'ensure the confidentiality of sensitive material.',
        choice2: 'provide a high assurance of identity.',
        choice3: 'allow deployment of the active directory.',
        choice4: 'implement secure sockets layer (SSL) encryption.',
    
        answer: 2 //<br>  Explanation:', The primary purpose of a public key infrastructure (PKI) is to provide strong authentication.',Confidentiality is a function of the session keys distributed by the PKI.', An active directory can usePKI for authentication as well as using other means.', Even though secure sockets layer (SSL)encryption requires keys to authenticate, it is not the main reason for deploying PKI.',
    
    },{
        question : '369 Which of the following controls would BEST prevent accidental system shutdown from the consoleor operations area?',
        choice1: 'Redundant power supplies',
        choice2: 'Protective switch covers',
        choice3: 'Shutdown alarms',
        choice4: 'Biometric readers',
    
        answer: 2 //<br>  Explanation:', Protective switch covers would reduce the possibility of an individual accidentally pressing thepower button on a device, thereby turning off the device.', Redundant power supplies would notprevent an individual from powering down a device.', Shutdown alarms would be after the fact.',Biometric readers would be used to control access to the systems.',
    
    },{
        question : '370 Which of the following is the MOST important reason why information security objectives should be defined?',
        choice1: 'Tool for measuring effectiveness',
        choice2: 'General understanding of goals',
        choice3: 'Consistency with applicable standards',
        choice4: 'Management sign-off and support initiatives',
    
        answer: 1 //<br>  Explanation:', The creation of objectives can be used in part as a source of measurement of the effectiveness ofinformation security management, which feeds into the overall governance.', Generalunderstanding of goals and consistency with applicable standards are useful, but are not theprimary reasons for having clearly defined objectives.', Gaining management understanding isimportant, but by itself will not provide the structure for governance.',
    
    },{
        question : '371 What is the BEST policy for securing data on mobile universal serial bus (USB) drives?',
        choice1: 'Authentication',
        choice2: 'Encryption',
        choice3: 'Prohibit employees from copying data to USB devices',
        choice4: 'Limit the use of USB devices',
    
        answer: 2 //<br>  Explanation:', Encryption provides the most effective protection of data on mobile devices.', Authentication on itsown is not very secure.', Prohibiting employees from copying data to USB devices and limiting theuse of USB devices are after the fact.',
    
    },{
        question : '372 When speaking to an organization \'s human resources department about information security, an information security manager should focus on the need for:',
        choice1: 'an adequate budget for the security program.',
        choice2: 'recruitment of technical IT employees.',
        choice3: 'periodic risk assessments.',
        choice4: 'security awareness training for employees.',
    
        answer: 4 //<br>  Explanation:', An information security manager has to impress upon the human resources department the needfor security awareness training for all employees.', Budget considerations are more of an accounting function.', The human resources department would become involved once they areconvinced for the need of security awareness training.', Recruiting lT-savvy staff may bring in newemployees with better awareness of information security, but that is not a replacement for thetraining requirements of the other employees.', Periodic risk assessments may or may not involvethe human resources department function.',
    
    },{
        question : '373 Which of the following would BEST protect an organization\'s confidential data stored on a laptop computer from unauthorized access?',
        choice1: 'Strong authentication by password',
        choice2: 'Encrypted hard drives',
        choice3: 'Multifactor authentication procedures',
        choice4: 'Network-based data backup',
    
        answer: 2 //<br>  Explanation:', Encryption of the hard disks will prevent unauthorized access to the laptop even when the laptopis lost or stolen.', Strong authentication by password can be bypassed by a determined hacker.',Multifactor authentication can be bypassed by removal of the hard drive and insertion into anotherlaptop.', Network- based data backups do not prevent access but rather recovery from data loss.',
    
    },{
        question : '374 What is the MOST important reason for conducting security awareness programs throughout an organization?',
        choice1: 'Reducing the human risk',
        choice2: 'Maintaining evidence of training records to ensure compliance',
        choice3: 'Informing business units about the security strategy',
        choice4: 'Training personnel in security incident response',
    
        answer: 1 //<br>  Explanation:', People are the weakest link in security implementation, and awareness would reduce this risk.',Through security awareness and training programs, individual employees can be informed and sensitized on various security policies and other security topics, thus ensuring compliance fromeach individual.', Laws and regulations also aim to reduce human risk.', Informing business unitsabout the security strategy is best done through steering committee meetings or other forums.',
    
    },{
        question : '375 At what stage of the applications development process would encryption key management initiallybe addressed?',
        choice1: 'Requirements development',
        choice2: 'Deployment',
        choice3: 'Systems testing',
        choice4: 'Code reviews',
    
        answer: 1 //<br>  Explanation: Encryption key management has to be integrated into the requirements of the application's design.During systems testing and deployment would be too late since the requirements have alreadybeen agreed upon. Code reviews are part of the final quality assurance (QA) process and wouldalso be too late in the process.
    
    },
    { 
        question : '376 The MOST effective way to ensure network users are aware of their responsibilities to comply with an organization\'s security requirements is:',
        choice1 : 'messages displayed at every logon.',
        choice2 : 'periodic security-related e-mail messages.',
        choice3 : 'an Intranet web site for information security.',
        choice4 : 'circulating the information security policy.',
        
        answer : 1 //<br>  Explanation:', Logon banners would appear every time the user logs on, and the user would be required to readand agree to the same before using the resources.', Also, as the message is conveyed in writingand appears consistently, it can be easily enforceable in any organization.', Security-related e-mailmessages are frequently considered as "Spam" by network users and do not, by themselves, ensure that the user agrees to comply with security requirements.', The existence of an Intranetweb site does not force users to access it and read the information.', Circulating the informationsecurity policy atone does not confirm that an individual user has read, understood and agreed tocomply with its requirements unless it is associated with formal acknowledgment, such as a user\'ssignature of acceptance.',
        
        },{ question : '377 Which of the following would be the BEST defense against sniffing?',
        choice1 : 'Password protect the files',
        choice2 : 'Implement a dynamic IP address scheme',
        choice3 : 'Encrypt the data being transmitted',
        choice4 : 'Set static mandatory access control (MAC) addresses',
        
        answer : 3 //<br>  Explanation:', Encrypting the data will obfuscate the data so that they are not visible in plain text.', Someonewould have to collate the entire data stream and try decrypting it, which is not easy.', Passwordscan be recovered by brute-force attacks and by password crackers, so this is not the best defenseagainst sniffing.', IP addresses can always be discovered, even if dynamic IP addresses areimplementechoice4 : 'The person sniffing traffic can initiate multiple sessions for possible IP addresses.',Setting static mandatory access control (MAC) addresses can prevent address resolution protocol(ARP) poisoning, but it does not prevent sniffing.',
        
        },{ 
            question : '378 A digital signature using a public key infrastructure (PKI) will:',
            choice1 : 'not ensure the integrity of a message.',
            choice2 : 'rely on the extent to which the certificate authority (CA) is trusted.',
            choice3 : 'require two parties to the message exchange.',
            choice4 : 'provide a high level of confidentiality.',
        
            answer : 2 //<br>  Explanation:', The certificate authority (CA) is a trusted third party that attests to the identity of the signatory, and reliance will be a function of the level of trust afforded the Cchoice1 : 'A digital signature would provide alevel of assurance of message integrity, but it is a three-party exchange, including the Cchoice1 : 'Digitalsignatures do not require encryption of the message in order to preserve confidentiality.',
        
        },{ 
            question : '379 When configuring a biometric access control system that protects a high-security data center, the system\'s sensitivity level should be set:',
            choice1 : 'to u higher false reject rate (FRR).',
            choice2 : 'to a lower crossover error rate.',
            choice3 : 'to a higher false acceptance rate (FAR).',
            choice4 : 'exactly to the crossover error rate.',
        
            answer : 1 //<br>  Explanation:', Biometric access control systems are not infallible.', When tuning the solution, one has to adjust thesensitivity level to give preference either to false reject rate (type I error rate) where the system willbe more prone to err denying access to a valid user or erring and allowing access to an invaliduser.', As the sensitivity of the biometric system is adjusted, these values change inversely.', At onepoint, the two values intersect and are equal.', This condition creates the crossover error rate,which is a measure of the system accuracy.', In systems where the possibility of false rejects is aproblem, it may be necessary' to reduce sensitivity and thereby increase the number of falseaccepts.', This is sometimes referred to as equal error rate (EER).', In a very sensitive system, it maybe desirable to minimize the number of false accepts—the number of unauthorized personsallowed access.', To do this, the system is tuned to be more sensitive, which causes the falserejects the number of authorized persons disallowed access to increase.',
        
        },{ 
            question : '380 Which of the following is the BEST method to securely transfer a message?',
            choice1 : 'Password-protected removable media',
            choice2 : 'Facsimile transmission in a secured room',
            choice3 : 'Using public key infrastructure (PKI) encryption',
            choice4 : 'Steganography',
        
            answer : 3 //<br>  Explanation:', Using public key infrastructure (PKI) is currently accepted as the most secure method to transmite-mail messages.', PKI assures confidentiality, integrity and nonrepudiation.', The other choices arenot methods that are as secure as PKI.', Steganography involves hiding a message in an image.',
        
        },{ 
            question : '381 Which of the following would be the FIRST step in establishing an information security program?',
            choice1 : 'Develop the security policy.',
            choice2 : 'Develop security operating procedures.',
            choice3 : 'Develop the security plan.',
            choice4 : 'Conduct a security controls study.',
        
            answer : 3 //<br>  Explanation:', A security plan must be developed to implement the security strategy.', All of the other choicesshould follow the development of the security plan.',
        
        },{ 
            question : '382 An organization has adopted a practice of regular staff rotation to minimize the risk of fraud andencourage crosstraining. Which type of authorization policy would BEST address this practice?',
            choice1 : 'Multilevel',
            choice2 : 'Role-based',
            choice3 : 'Discretionary',
            choice4 : 'Attribute-based',
        
            answer : 2 //<br>  Explanation:', A role-based policy will associate data access with the role performed by an individual, thusrestricting access to data required to perform the individual\'s tasks.', Multilevel policies are basedon classifications and clearances.', Discretionary policies leave access decisions up to informationresource managers.',
        
        },{ 
            question : '383 Which of the following is the MOST important reason for an information security review ofcontracts? To help ensure that:',
            choice1 : 'the parties to the agreement can perform.',
            choice2 : 'confidential data are not included in the agreement.',
            choice3 : 'appropriate controls are included.',
            choice4 : 'the right to audit is a requirement.',
        
            answer : 3 //<br>  Explanation:', Agreements with external parties can expose an organization to information security risks thatmust be assessed and appropriately mitigatechoice4 : 'The ability of the parties to perform is normally theresponsibility of legal and the business operation involvechoice4 : 'Confidential information may be in theagreement by necessity anchoice4 : 'while the information security manager can advise and provideapproaches to protect the information, the responsibility rests with the business and legal.', Auditrights may be one of many possible controls to include in a third-party agreement, but is notnecessarily a contract requirement, depending on the nature of the agreement.',
        
        },{ 
            question : '384 For virtual private network (VPN) access to the corporate network, the information security manager is requiring strong authentication. Which of the following is the strongest method toensure that logging on to the network is secure?',
            choice1 : 'Biometrics',
            choice2 : 'Symmetric encryption keys',
            choice3 : 'Secure Sockets Layer (SSL)-based authentication',
            choice4 : 'Two-factor authentication',
        
            answer : 4 //<br>  Explanation:', Two-factor authentication requires more than one type of user authentication.', While biometricsprovides unique authentication, it is not strong by itself, unless a PIN or some other authenticationfactor is used with it.', Biometric authentication by itself is also subject to replay attacks.', Asymmetric encryption method that uses the same secret key to encrypt and decrypt data is not a typical authentication mechanism for end users.', This private key could still be compromisechoice4 : 'SSLis the standard security technology for establishing an encrypted link between a web server and abrowser.', SSL is not an authentication mechanism.', If SSL is used with a client certificate and apassword, it would be a two-factor authentication.',
        
        },{ 
            question : '385 Which of the following guarantees that data in a file have not changed?',
            choice1 : 'Inspecting the modified date of the file',
            choice2 : 'Encrypting the file with symmetric encryption',
            choice3 : 'Using stringent access control to prevent unauthorized access',
            choice4 : 'Creating a hash of the file, then comparing the file hashes',
        
            answer : 4 //<br>  Explanation:', A hashing algorithm can be used to mathematically ensure that data haven\'t been changed byhashing a file and comparing the hashes after a suspected change.',
        
        },{ 
            question : '386 Which of the following mechanisms is the MOST secure way to implement a secure wirelessnetwork?',
            choice1 : 'Filter media access control (MAC) addresses',
            choice2 : 'Use a Wi-Fi Protected Access (WPA2) protocol',
            choice3 : 'Use a Wired Equivalent Privacy (WEP) key',
            choice4 : 'Web-based authentication',
        
            answer : 2 //<br>  Explanation:', WPA2 is currently one of the most secure authentication and encryption protocols for mainstreamwireless products.', MAC address filtering by itself is not a good security mechanism since allowedMAC addresses can be easily sniffed and then spoofed to get into the network.', WEP is no longera secure encryption mechanism for wireless communications.', The WEP key can be easily brokenwithin minutes using widely available software.', And once the WEP key is obtained, allcommunications of every other wireless client are exposechoice4 : 'Finally, a web-based authentication mechanism can be used to prevent unauthorized user access to a network, but it will not solve thewireless network\'s main security issues, such as preventing network sniffing.',
        
        },{ 
            question : '387 Which of the following devices could potentially stop a Structured Query Language (SQL) injection attack?',
            choice1 : 'An intrusion prevention system (IPS)',
            choice2 : 'An intrusion detection system (IDS)',
            choice3 : 'A host-based intrusion detection system (HIDS)',
            choice4 : 'A host-based firewall',
        
            answer : 1 //<br>  Explanation:', SQL injection attacks occur at the application layer.', Most IPS vendors will detect at least basicsets of SQL injection and will be able to stop them.', IDS will detect, but not prevent I IIDS will beunaware of SQL injection problems.', A host-based firewall, be it on the web server or the databaseserver, will allow the connection because firewalls do not check packets at an application layer.',
        
        },{ 
            question : '388 Nonrepudiation can BEST be ensured by using:',
            choice1 : 'strong passwords.',
            choice2 : 'a digital hash.',
            choice3 : 'symmetric encryption.',
            choice4 : 'digital signatures.',
        
            answer : 4 //<br>  Explanation:', Digital signatures use a private and public key pair, authenticating both parties.', The integrity of thecontents exchanged is controlled through the hashing mechanism that is signed by the private keyof the exchanging party.', A digital hash in itself helps in ensuring integrity of the contents, but notnonrepudiation.', Symmetric encryption wouldn\'t help in nonrepudiation since the keys are alwaysshared between parties.', Strong passwords only ensure authentication to the system and cannotbe used for nonrepudiation involving two or more parties.',
        }
    ]