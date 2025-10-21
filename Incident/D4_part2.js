let questions = [
    { 
    question : '441 Which of the following would present the GREATEST risk to information security?',
    choice1 : 'Virus signature files updates are applied to all servers every day',
    choice2 : 'Security access logs are reviewed within five business days',
    choice3 : 'Critical patches are applied within 24 hours of their release',
    choice4 : 'Security incidents are investigated within five business days',

    answer : 4 //<br>  Explanation:', Security incidents are configured to capture system events that are important from the securityperspective; they include incidents also captured in the security access logs and other monitoringtools.', Although, in some instances, they could wait for a few days before they are researched,from the options given this would have the greatest risk to security.', Most often, they should beanalyzed as soon as possible.', Virus signatures should be updated as often as they becomeavailable by the vendor, while critical patches should be installed as soon as they are reviewedand tested, which could occur in 24 hours.',

},{ 
    question : '442 The PRIMARY reason for using metrics to evaluate information security is to: A ...identify security weaknesses.',
    choice2 : 'justify budgetary expenditures.',
    choice3 : 'enable steady improvement.',
    choice4 : 'raise awareness on security issues.',

    answer : 3 //<br>  Explanation:', The purpose of a metric is to facilitate and track continuous improvement.', It will not permit theidentification of all security weaknesses.', It will raise awareness and help in justifying certainexpenditures, but this is not its main purpose.',

},{ 
    question : '443 What is the BEST method to confirm that all firewall rules and router configuration settings areadequate?',
    choice1 : 'Periodic review of network configuration',
    choice2 : 'Review intrusion detection system (IDS) logs for evidence of attacks',
    choice3 : 'Periodically perform penetration tests',
    choice4 : 'Daily review of server logs for evidence of hacker activity',

    answer : 3 //<br>  Explanation:', Due to the complexity of firewall rules and router tables, plus the sheer size of intrusion detectionsystems (IDSs) and server logs, a physical review will be insufficient.', The best approach forconfirming the adequacy of these configuration settings is to periodically perform attack andpenetration tests.',

},{ 
    question : '444 Which of the following is MOST important for measuring the effectiveness of a security awarenessprogram?',
    choice1 : 'Reduced number of security violation reports',
    choice2 : 'A quantitative evaluation to ensure user comprehension',
    choice3 : 'Increased interest in focus groups on security issues',
    choice4 : 'Increased number of security violation reports',

    answer : 2 //<br>  Explanation:', To truly judge the effectiveness of security awareness training, some means of measurable testingis necessary to confirm user comprehension.', Focus groups may or may not provide meaningfulfeedback but, in and of themselves, do not provide metrics.', An increase or reduction in thenumber of violation reports may not be indicative of a high level of security awareness.',

},{ 
    question : '445Which of the following is the MOST important action to take when engaging third-party consultantsto conduct an attack and penetration test?',
    choice1 : 'Request a list of the software to be used',
    choice2 : 'Provide clear directions to IT staff',
    choice3 : 'Monitor intrusion detection system (IDS) and firewall logs closely',
    choice4 : 'Establish clear rules of engagement',

    answer : 4 //<br>  Explanation:', It is critical to establish a clear understanding on what is permissible during the engagement.', Otherwise, the tester may inadvertently trigger a system outage or inadvertently corrupt files.', Notas important, but still useful, is to request a list of what software will be usechoice4 : 'As for monitoring theintrusion detection system (IDS) and firewall, and providing directions to IT staff, it is better not toalert those responsible for monitoring (other than at the management level), so that theeffectiveness of that monitoring can be accurately assessed.',

},{ 
    question : '446Which of the following will BEST prevent an employee from using a USB drive to copy files fromdesktop computers?',
    choice1 : 'Restrict the available drive allocation on all PCs',
    choice2 : 'Disable universal serial bus (USB) ports on all desktop devices',
    choice3 : 'Conduct frequent awareness training with noncompliance penalties',
    choice4 : 'Establish strict access controls to sensitive information',

    answer : 1 //<br>  Explanation:', Restricting the ability of a PC to allocate new drive letters ensures that universal serial bus (USB)drives or even CD-writers cannot be attached as they would not be recognized by the operatingsystem.', Disabling USB ports on all machines is not practical since mice and other peripheralsdepend on these connections.', Awareness training and sanctions do not prevent copying ofinformation nor do access controls.',

},{ 
    question : '447Which of the following is the MOST important area of focus when examining potential securitycompromise of a new wireless network?',
    choice1 : 'Signal strength',
    choice2 : 'Number of administrators',
    choice3 : 'Bandwidth',
    choice4 : 'Encryption strength',

    answer : 2 //<br>  Explanation:', The number of individuals with access to the network configuration presents a security risk.', Encryption strength is an area where wireless networks tend to fall short; however, the potential tocompromise the entire network is higher when an inappropriate number of people can alter theconfiguration.', Signal strength and network bandwidth are secondary issues.',

},{ 
    question : '448 Good information security standards should:',
    choice1 : 'define precise and unambiguous allowable limits.',
    choice2 : 'describe the process for communicating violations.',
    choice3 : 'address high-level objectives of the organization.',
    choice4 : 'be updated frequently as new software is released.',

    answer : 1 //<br>  Explanation:', A security standard should clearly state what is allowable; it should not change frequently.', Theprocess for communicating violations would be addressed by a security procedure, not a standard.',High-level objectives of an organization would normally be addressed in a security policy.',

},{
    question : '449 Good information security procedures should:',
    choice1 : 'define the allowable limits of behavior.',
    choice2 : 'underline the importance of security governance.',
    choice3 : 'describe security baselines for each platform.',
    choice4 : 'be updated frequently as new software is released.',

    answer : 4 //<br>  Explanation:', Security procedures often have to change frequently to keep up with changes in software.', Since aprocedure is a how-to document, it must be kept up-to-date with frequent changes in software.', Asecurity standard such as platform baselines—defines behavioral limits, not the how-to process; itshould not change frequently.', High-level objectives of an organization, such as securitygovernance, would normally be addressed in a security policy.',

},{ 
    question : '450 What is the MAIN drawback of e-mailing password-protected zip files across the Internet? They:',
    choice1 : 'all use weak encryption.',
    choice2 : 'are decrypted by the firewall.',
    choice3 : 'may be quarantined by mail filters.',
    choice4 : 'may be corrupted by the receiving mail server.',

    answer : 3 //<br>  Explanation:', Often, mail filters will quarantine zip files that are password-protected since the filter (or thefirewall) is unable to determine if the file contains malicious code.', Many zip file products arecapable of using strong encryption.', Such files are not normally corrupted by the sending mailserver.',

},{ 
    question : '451 A major trading partner with access to the internal network is unwilling or unable to remediateserious information security exposures within its environment. Which of the following is the BESTrecommendation?',
    choice1 : 'Sign a legal agreement assigning them all liability for any breach',
    choice2 : 'Remove all trading partner access until the situation improves',
    choice3 : 'Set up firewall rules restricting network traffic from that location',
    choice4 : 'Send periodic reminders advising them of their noncompliance',

    answer : 3 //<br>  Explanation:', It is incumbent on an information security manager to see to the protection of their organization'snetwork, but to do so in a manner that does not adversely affect the conduct of business.', This canbe accomplished by adding specific traffic restrictions for that particular location.', Removing allaccess will likely result in lost business.', Agreements and reminders do not protect the integrity ofthe network.',

},{ 
    question : '452 Documented standards/procedures for the use of cryptography across the enterprise shouldPRIMARILY:',
    choice1 : 'define the circumstances where cryptography should be used.',
    choice2 : 'define cryptographic algorithms and key lengths.',
    choice3 : 'describe handling procedures of cryptographic keys.',
    choice4 : 'establish the use of cryptographic solutions.',

    answer : 1 //<br>  Explanation:', There should be documented standards- procedures for the use of cryptography across theenterprise; they should define the circumstances where cryptography should be usechoice4 : 'They shouldcover the selection of cryptographic algorithms and key lengths, but not define them precisely, andthey should address the handling of cryptographic keys.', However, this is secondary to how andwhen cryptography should be usechoice4 : 'The use of cryptographic solutions should be addressed but,again, this is a secondary consideration.',

},{ 
    question : '453 Which of the following is the MOST immediate consequence of failing to tune a newly installedintrusion detection system (IDS) with the threshold set to a low value?',
    choice1 : 'The number of false positives increases',
    choice2 : 'The number of false negatives increases',
    choice3 : 'Active probing is missed',
    choice4 : 'Attack profiles are ignored',

    answer : 1 //<br>  Explanation:', Failure to tune an intrusion detection system (IDS) will result in many false positives, especiallywhen the threshold is set to a low value.', The other options are less likely given the fact that thethreshold for sounding an alarm is set to a low value.',

},{ 
    question : '454 What is the MOST appropriate change management procedure for the handling of emergency program changes?',
    choice1 : 'Formal documentation does not need to be completed before the change',
    choice2 : 'Business management approval must be obtained prior to the change',
    choice3 : 'Documentation is completed with approval soon after the change',
    choice4 : 'All changes must follow the same process',

    answer : 3 //<br>  Explanation:', Even in the case of an emergency change, all change management procedure steps should becompleted as in the case of normal changes.', The difference lies in the timing of certain events.',With an emergency change, it is permissible to obtain certain approvals and other documentationon "the morning after" once the emergency has been satisfactorily resolvechoice4 : 'Obtaining businessapproval prior to the change is ideal but not always possible.',

},{ 
    question : '455 Who is ultimately responsible for ensuring that information is categorized and that protectivemeasures are taken?',
    choice1 : 'Information security officer',
    choice2 : 'Security steering committee',
    choice3 : 'Data owner',
    choice4 : 'Data custodian',

    answer : 2 //<br>  Explanation:', Routine administration of all aspects of security is delegated, but senior management must retainoverall responsibility.', The information security officer supports and implements informationsecurity for senior management.', The data owner is responsible for categorizing data securityrequirements.', The data custodian supports and implements information security as directed.',

},{ 
    question : '456 The PRIMARY focus of the change control process is to ensure that changes are:',
    choice1 : 'authorized.',
    choice2 : 'applied.',
    choice3 : 'documented.',
    choice4 : 'tested.',

    answer : 1 //<br>  Explanation:', All steps in the change control process must be signed off on to ensure proper authorization.', It isimportant that changes are applied, documented and tested; however, they are not the primaryfocus.',

},{ 
    question : '457 An information security manager has been asked to develop a change control process. What isthe FIRST thing the information security manager should do?',
    choice1 : 'Research best practices',
    choice2 : 'Meet with stakeholders',
    choice3 : 'Establish change control procedures',
    choice4 : 'Identify critical systems',

    answer : 2 //<br>  Explanation:', No new process will be successful unless it is adhered to by all stakeholders; to the extentstakeholders have input, they can be expected to follow the process.', Without consensusagreement from the stakeholders, the scope of the research is too wide; input on the currentenvironment is necessary to focus research effectively.', It is premature to implement procedureswithout stakeholder consensus and research.', Without knowing what the process will be theparameters to baseline are unknown as well.',

},{ 
    question : '458 A critical device is delivered with a single user and password that is required to be shared formultiple users to access the device. An information security manager has been tasked withensuring all access to the device is authorizechoice4 : Which of the following would be the MOST efficientmeans to accomplish this?',
    choice1 : 'Enable access through a separate device that requires adequate authentication',
    choice2 : 'Implement manual procedures that require password change after each use',
    choice3 : 'Request the vendor to add multiple user Ids',
    choice4 : 'Analyze the logs to detect unauthorized access',

    answer : 1 //<br>  Explanation:', Choice A is correct because it allows authentication tokens to be provisioned and terminated forindividuals and also introduces the possibility of logging activity by individual.', Choice B is noteffective because users can circumvent the manual procedures.', Choice C is not the best optionbecause vendor enhancements may take time and development, and this is a critical device.',Choice D could, in some cases, be an effective complementary control but.', because it is detective,it would not be the most effective in this instance.',

},{ 
    question : '459 Which of the following documents would be the BES T reference to determine whether accesscontrol mechanisms are appropriate for a critical application?',
    choice1 : 'User security procedures',
    choice2 : 'Business process flow',
    choice3 : 'IT security policy',
    choice4 : 'Regulatory requirements',

    answer : 3 //<br>  Explanation:', IT management should ensure that mechanisms are implemented in line with IT security policy.',Procedures are determined by the policy.', A user security procedure does not describe the accesscontrol mechanism in place.', The business process flow is not relevant to the access controlmechanism.', The organization's own policy and procedures should take into account regulatoryrequirements.',

},{ 
    question : '460 Which of the following is the MOST important process that an information security manager needsto negotiate with an outsource service provider?',
    choice1 : 'The right to conduct independent security reviews',
    choice2 : 'A legally binding data protection agreement',
    choice3 : 'Encryption between the organization and the provider',
    choice4 : 'A joint risk assessment of the system',

    answer : 1 //<br>  Explanation:', A key requirement of an outsource contract involving critical business systems is theestablishment of the organization's right to conduct independent security reviews of the provider'ssecurity controls.', A legally binding data protection agreement is also critical, but secondary tochoice A, which permits examination of the actual security controls prevailing over the system and.',as such, is the more effective risk management tool.', Network encryption of the link between theorganization and the provider may well be a requirement, but is not as critical since it would alsobe included in choice choice1 : 'A joint risk assessment of the system in conjunction with the outsourceprovider may be a compromise solution, should the right to conduct independent security reviewsof the controls related to the system prove contractually difficult.',

},{
    question : '461 Which resource is the MOST effective in preventing physical access tailgating/piggybacking?',
    choice1 : 'Card key door locks',
    choice2 : 'Photo identification',
    choice3 : 'Awareness training',
    choice4 : 'Biometric scanners',

    answer : 3 //<br>  Explanation:', Awareness training would most likely result in any attempted tailgating being challenged by theauthorized employee.', Choices A, B and D are physical controls that, by themselves, would not beeffective against tailgating.',

},{ 
    question : '462 In business critical applications, where shared access to elevated privileges by a small group isnecessary, the BEST approach to implement adequate segregation of duties is to:',
    choice1 : 'ensure access to individual functions can be granted to individual users only.',
    choice2 : 'implement role-based access control in the application.',
    choice3 : 'enforce manual procedures ensuring separation of conflicting duties.',
    choice4 : 'create service accounts that can only be used by authorized team members.',

    answer : 2 //<br>  Explanation:', Role-based access control is the best way to implement appropriate segregation of duties.', Roleswill have to be defined once and then the user could be changed from one role to another withoutredefining the content of the role each time.', Access to individual functions will not ensureappropriate segregation of duties.', Giving a user access to all functions and implementing, inparallel, a manual procedure ensuring segregation of duties is not an effective method, and wouldbe difficult to enforce and monitor.', Creating service accounts that can be used by authorized teammembers would not provide any help unless their roles are properly segregated.',

},{ 
    question : '463 In business-critical applications, user access should be approved by the:',
    choice1 : 'information security manager.',
    choice2 : 'data owner.',
    choice3 : 'data custodian.',
    choice4 : 'business management.',

    answer : 2 //<br>  Explanation:', A data owner is in the best position to validate access rights to users due to their deepunderstanding of business requirements and of functional implementation within the application.',This responsibility should be enforced by the policy.', An information security manager willcoordinate and execute the implementation of the role-based access control.', A data custodian willensure that proper safeguards are in place to protect the data from unauthorized access; it is notthe data custodian's responsibility to assign access rights.', Business management is not.', in allcases, the owner of the data.',

},{ 
    question : '464 In organizations where availability is a primary concern, the MOST critical success factor of thepatch management procedure would be the:',
    choice1 : 'testing time window prior to deployment.',
    choice2 : 'technical skills of the team responsible.',
    choice3 : 'certification of validity for deployment.',
    choice4 : 'automated deployment to all the servers.',

    answer : 1 //<br>  Explanation:', Having the patch tested prior to implementation on critical systems is an absolute prerequisitewhere availability is a primary concern because deploying patches that could cause a system tofail could be worse than the vulnerability corrected by the patch.', It makes no sense to deploypatches on every system.', Vulnerable systems should be the only candidate for patching.', Patchingskills are not required since patches are more often applied via automated tools.',

},{ 
    question : '465 To ensure that all information security procedures are functional and accurate, they should bedesigned with the involvement of:',
    choice1 : 'end users.',
    choice2 : 'legal counsel.',
    choice3 : 'operational units.',
    choice4 : 'audit management.',

    answer : 3 //<br>  Explanation:', Procedures at the operational level must be developed by or with the involvement of operationalunits that will use them.', This will ensure that they are functional and accurate.', End users and legalcounsel are normally not involved in procedure development.', Audit management generallyoversees information security operations but does not get involved at the procedural level.',

},{ 
    question : '466An information security manager reviewed the access control lists and observed that privilegedaccess was granted to an entire department. Which of the following should the information securitymanager do FIRST?',
    choice1 : 'Review the procedures for granting access',
    choice2 : 'Establish procedures for granting emergency access',
    choice3 : 'Meet with data owners to understand business needs',
    choice4 : 'Redefine and implement proper access rights',

    answer : 3 //<br>  Explanation:', An information security manager must understand the business needs that motivated the changeprior to taking any unilateral action.', Following this, all other choices could be correct depending onthe priorities set by the business unit.',

},{ 
    question : '467 When security policies are strictly enforced, the initial impact is that:',
    choice1 : 'they may have to be modified more frequently.',
    choice2 : 'they will be less subject to challenge.',
    choice3 : 'the total cost of security is increased.',
    choice4 : 'the need for compliance reviews is decreased.',

    answer : 3 //<br>  Explanation:', When security policies are strictly enforced, more resources are initially required, therebyincreasing, the total cost of security.', There would be less need for frequent modification.',Challenges would be rare and the need for compliance reviews would not necessarily be less.',

},{ 
    question : '468 A business partner of a factory has remote read-only access to material inventory to forecastfuture acquisition orders. An information security manager should PRIMARILY ensure that thereis:',
    choice1 : 'an effective control over connectivity and continuity.',
    choice2 : 'a service level agreement (SLA) including code escrow.',
    choice3 : 'a business impact analysis (BIA).',
    choice4 : 'a third-party certification.',

    answer : 1 //<br>  Explanation:', The principal risk focus is the connection procedures to maintain continuity- in case of any contingency.', Although an information security manager may be interested in the service levelagreement (SLA), code escrow is not a concern.', A business impact analysis (BIA) refers tocontingency planning and not to system access.', Third-party certification does not provide anyassurance of controls over connectivity to maintain continuity.',

},{ 
    question : '469 Which of the following should be in place before a black box penetration test begins?',
    choice1 : 'IT management approval',
    choice2 : 'Proper communication and awareness training',
    choice3 : 'A clearly stated definition of scope',
    choice4 : 'An incident response plan',

    answer : 3 //<br>  Explanation:', Having a clearly stated definition of scope is most important to ensure a proper understanding ofrisk as well as success criteria, IT management approval may not be required based on seniormanagement decisions.', Communication, awareness and an incident response plan are not anecessary requirement.', In fact, a penetration test could help promote the creation and executionof the incident response plan.',

},{ 
    question : '470 What is the MOST important element to include when developing user security awarenessmaterial?',
    choice1 : 'Information regarding social engineering',
    choice2 : 'Detailed security policies',
    choice3 : 'Senior management endorsement',
    choice4 : 'Easy-to-read and compelling information',

    answer : 4 //<br>  Explanation:', Making security awareness material easy and compelling to read is the most important successfactor.', Users must be able to understand, in easy terms, complex security concepts in a way thatmakes compliance more accessible.', Choice A would also be important but it needs to be presented in an adequate format.', Detailed security policies might not necessarily be included inthe training materials.', Senior management endorsement is important for the security program as awhole and not necessarily for the awareness training material.',

},{ 
    question : '471 What is the MOST important success factor in launching a corporate information securityawareness program?',
    choice1 : 'Adequate budgetary support',
    choice2 : 'Centralized program management',
    choice3 : 'Top-down approach',
    choice4 : 'Experience of the awareness trainers',

    answer : 3 //<br>  Explanation:', Senior management support will provide enough resources and will focus attention to the program:',training should start at the top levels to gain support and sponsorship.', Funding is not a primaryconcern.', Centralized management does not provide sufficient support.', Trainer experience, whileimportant, is not the primary success factor.',

},{ 
    question : '472 Which of the following events generally has the highest information security impact?',
    choice1 : 'Opening a new office',
    choice2 : 'Merging with another organization',
    choice3 : 'Relocating the data center',
    choice4 : 'Rewiring the network',

    answer : 2 //<br>  Explanation:', Merging with or acquiring another organization causes a major impact on an information securitymanagement function because new vulnerabilities and risks are inheritechoice4 : 'Opening a new office,moving the data center to a new site, or rewiring a network may have information security risks,but generally comply with corporate security policy and are easier to secure.',

},{ 
    question : '473 The configuration management plan should PRIMARILY be based upon input from:',
    choice1 : 'business process owners.',
    choice2 : 'the information security manager.',
    choice3 : 'the security steering committee.',
    choice4 : 'IT senior management.',

    answer : 4 //<br>  Explanation:', Although business process owners, an information security manager and the security steeringcommittee may provide input regarding a configuration management plan, its final approval is theprimary responsibility of IT senior management.',

},{ 
    question : '474 Which of the following is the MOST effective, positive method to promote security awareness?',
    choice1 : 'Competitions and rewards for compliance',
    choice2 : 'Lock-out after three incorrect password attempts',
    choice3 : 'Strict enforcement of password formats',
    choice4 : 'Disciplinary action for noncompliance',

    answer : 1 //<br>  Explanation:', Competitions and rewards are a positive encouragement to user participation in the securityprogram.', Merely locking users out for forgetting their passwords does not enhance userawareness.', Enforcement of password formats and disciplinary actions do not positively promoteawareness.',

},{ 
    question : '475 An information security program should focus on:',
    choice1 : 'best practices also in place at peer companies.',
    choice2 : 'solutions codified in international standards.',
    choice3 : 'key controls identified in risk assessments.',
    choice4 : 'continued process improvement.',

    answer : 3 //<br>  Explanation:', Risk assessment identifies the appropriate controls to mitigate identified business risks that theprogram should implement to protect the business.', Peer industry best practices, internationalstandards and continued process improvement can be used to support the program, but thesecannot be blindly implemented without the consideration of business risk.',

},{ 
    question : '476 Who should determine the appropriate classification of accounting ledger data located on adatabase server and maintained by a database administrator in the IT department?',
    choice1 : 'Database administrator (DBA )',
    choice2 : 'Finance department management',
    choice3 : 'Information security manager',
    choice4 : 'IT department management',

    answer : 2 //<br>  Explanation:', Data owners are responsible for determining data classification; in this case, management of thefinance department would be the owners of accounting ledger datchoice1 : 'The database administrator(DBA) and IT management are the custodians of the data who would apply the appropriatesecurity levels for the classification, while the security manager would act as an advisor andenforcer.',

},{ 
    question : '477 Which of the following would be the MOST significant security risk in a pharmaceutical institution?',
    choice1 : 'Compromised customer information',
    choice2 : 'Unavailability of online transactions',
    choice3 : 'Theft of security tokens',
    choice4 : 'Theft of a Research and Development laptop',

    answer : 4 //<br>  Explanation:', The research and development department is usually the most sensitive area of thepharmaceutical organization, Theft of a laptop from this area could result in the disclosure ofsensitive formulas and other intellectual property which could represent the greatest securitybreach.', A pharmaceutical organization does not normally have direct contact with end customersand their transactions are not time critical:', therefore, compromised customer information andunavailability of online transactions are not the most significant security risks.', Theft of securitytokens would not be as significant since a pin would still be required for their use.',

},{ 
    question : '478 Which of the following is the BEST tool to maintain the currency and coverage of an informationsecurity program within an organization?',
    choice1 : 'The program\'s governance oversight mechanisms',
    choice2 : 'Information security periodicals and manuals',
    choice3 : 'The program\'s security architecture and design',
    choice4 : 'Training and certification of the information security team',

    answer : 1 //<br>  Explanation:', While choices B, C and D will all assist the currency and coverage of the program, its governanceoversight mechanisms are the best method.',

},{ 
    question : '479 Which of the following would BEST assist an information security manager in measuring theexisting level of development of security processes against their desired state?',
    choice1 : 'Security audit reports',
    choice2 : 'Balanced scorecard',
    choice3 : 'Capability maturity model (CMM)',
    choice4 : 'Systems and business security architecture',

    answer : 3 //<br>  Explanation:', The capability maturity model (CMM) grades each defined area of security processes on a scale of0 to 5 based on their maturity, and is commonly used by entities to measure their existing stateand then determine the desired one.', Security audit reports offer a limited view of the current stateof security.', Balanced scorecard is a document that enables management to measure theimplementation of their strategy and assists in its translation into action.', Systems and businesssecurity architecture explain the security architecture of an entity in terms of business strategy,objectives, relationships, risks, constraints and enablers, and provides a business-driven andbusiness-focused view of security architecture.',

},{ 
    question : '480 Who is responsible for raising awareness of the need for adequate funding for risk action plans?',
    choice1 : 'Chief information officer (CIO)',
    choice2 : 'Chief financial officer (CFO)',
    choice3 : 'Information security manager',
    choice4 : 'Business unit management',

    answer : 3 //<br>  Explanation:', The information security manager is responsible for raising awareness of the need for adequatefunding for risk-related action plans.', Even though the chief information officer (CIO), chief financialofficer (CFO) and business unit management are involved in the final approval of fundexpenditure, it is the information security manager who has the ultimate responsibility for raisingawareness.',

},{ 
    question : '481 Managing the life cycle of a digital certificate is a role of a(n):',
    choice1 : 'system administrator.',
    choice2 : 'security administrator.',
    choice3 : 'system developer.',
    choice4 : 'independent trusted source.',

    answer : 4 //<br>  Explanation:', Digital certificates must be managed by an independent trusted source in order to maintain trust intheir authenticity.', The other options are not necessarily entrusted with this capability.',

},{ 
    question : '482 Which of the following would be MOST critical to the successful implementation of a biometricauthentication system?',
    choice1 : 'Budget allocation',
    choice2 : 'Technical skills of staff',
    choice3 : 'User acceptance',
    choice4 : 'Password requirements',

    answer : 3 //<br>  Explanation:', End users may react differently to the implementation, and may have specific preferences.', Theinformation security manager should be aware that what is viewed as reasonable in one culturemay not be acceptable in another culture.', Budget allocation will have a lesser impact since what isrejected as a result of culture cannot be successfully implemented regardless of budgetaryconsiderations.', Technical skills of staff will have a lesser impact since new staff can be recruitedor existing staff can be trainechoice4 : 'Although important, password requirements would be less likely toguarantee the success of the implementation.',

},{ 
    question : '483 Change management procedures to ensure that disaster recovery/business continuity plans arekept up-to- date can be BEST achieved through which of the following?',
    choice1 : 'Reconciliation of the annual systems inventory to the disaster recovery, business continuityplans',
    choice2 : 'Periodic audits of the disaster recovery/business continuity plans',
    choice3 : 'Comprehensive walk-through testing',
    choice4 : 'Inclusion as a required step in the system life cycle process',

    answer : 4 //<br>  Explanation:', Information security should be an integral component of the development cycle; thus, it should beI included at the process level.', Choices A, B and C are good mechanisms to ensure compliance,but would not be nearly as timely in ensuring that the plans are always up-to-date.', Choice D is apreventive control, while choices A, B and C are detective controls.',

},{ 
    question : '484 When a new key business application goes into production, the PRIMARY reason to updaterelevant business impact analysis (BIA) and business continuity/disaster recovery plans isbecause:',
    choice1 : 'this is a requirement of the security policy.',
    choice2 : 'software licenses may expire in the future without warning.',
    choice3 : 'the asset inventory must be maintained.',
    choice4 : 'service level agreements may not otherwise be met.',

    answer : 4 //<br>  Explanation:', The key requirement is to preserve availability of business operations.', Choice A is a correctcompliance requirement, but is not the main objective in this case.', Choices B and C aresupplementary requirements for business continuity/disaster recovery planning.',

},{ 
    question : '485 To reduce the possibility of service interruptions, an entity enters into contracts with multipleInternet service providers (ISPs). Which of the following would be the MOS T important item toinclude?',
    choice1 : 'Service level agreements (SLAs)',
    choice2 : 'Right to audit clause',
    choice3 : 'Intrusion detection system (IDS) services',
    choice4 : 'Spam filtering services',

    answer : 1 //<br>  Explanation:', Service level agreements (},{ question : 'As) will be most effective in ensuring that Internetservice providers (ISPs) comply with expectations for service availability.', Intrusion detectionsystem (IDS) and spam filtering services would not mitigate (as directly) the potential for service interruptions.', A right-to-audit clause would not be effective in mitigating the likelihood of a serviceinterruption.',

},{ 
    question : '486 To mitigate a situation where one of the programmers of an application requires access toproduction data, the information security manager could BEST recommend to.',
    choice1 : 'create a separate account for the programmer as a power user.',
    choice2 : 'log all of the programmers\' activity for review by supervisor.',
    choice3 : 'have the programmer sign a letter accepting full responsibility.',
    choice4 : 'perform regular audits of the application.',

    answer : 2 //<br>  Explanation:', It is not always possible to provide adequate segregation of duties between programming andoperations in order to meet certain business requirements.', A mitigating control is to record all ofthe programmers' actions for later review by their supervisor, which would reduce the likelihood ofany inappropriate action on the part of the programmer.', Choices A, C and D do not solve theproblem.',

},{ 
    question : '487 Before engaging outsourced providers, an information security manager should ensure that theorganization\'s data classification requirements:',
    choice1 : 'are compatible with the provider\'s own classification.',
    choice2 : 'are communicated to the provider.',
    choice3 : 'exceed those of the outsourcer.',
    choice4 : 'are stated in the contract.',

    answer : 4 //<br>  Explanation:', The most effective mechanism to ensure that the organization's security standards are met by athird party, would be a legal agreement.', Choices choice1 : 'B and C are acceptable options, but not ascomprehensive or as binding as a legal contract.',

},{ 
    question : '488 What is the GREATEST risk when there is an excessive number of firewall rules?',
    choice1 : 'One rule may override another rule in the chain and create a loophole',
    choice2 : 'Performance degradation of the whole network',
    choice3 : 'The firewall may not support the increasing number of rules due to limitations',
    choice4 : 'The firewall may show abnormal behavior and may crash or automatically shut down',

    answer : 1 //<br>  Explanation:', If there are many firewall rules, there is a chance that a particular rule may allow an externalconnection although other associated rules are overridden.', Due to the increasing number of rules,it becomes complex to test them anchoice4 : 'over time, a loophole may occur.',

},{ 
    question : '489 Which of the following would be the MOST appropriate physical security solution for the mainentrance to a data center"?',
    choice1 : 'Mantrap',
    choice2 : 'Biometric lock',
    choice3 : 'Closed-circuit television (CCTV)',
    choice4 : 'Security guard',

    answer : 2 //<br>  Explanation:', A biometric device will ensure that only the authorized user can access the data center.', Amantrap, by itself, would not be effective.', Closed-circuit television (CCTV) and a security guardprovide a detective control, but would not be as effective in authenticating the access rights ofeach individual.',

},{ 
    question : '490 What is the GREATEST advantage of documented guidelines and operating procedures from asecurity perspective?',
    choice1 : 'Provide detailed instructions on how to carry out different types of tasks',
    choice2 : 'Ensure consistency of activities to provide a more stable environment',
    choice3 : 'Ensure compliance to security standards and regulatory requirements',
    choice4 : 'Ensure reusability to meet compliance to quality requirements',

    answer : 2 //<br>  Explanation:', Developing procedures and guidelines to ensure that business processes address informationsecurity risk is critical to the management of an information security program.', Developingprocedures and guidelines establishes a baseline for security program performance andconsistency of security activities.',

}
]