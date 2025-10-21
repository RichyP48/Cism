let questions = [

{ 
    question : '491 What is the BEST way to ensure data protection upon termination of employment?',
    choice1 : 'Retrieve identification badge and card keys',
    choice2 : 'Retrieve all personal computer equipment',
    choice3 : 'Erase all of the employee\'s folders',
    choice4 : 'Ensure all logical access is removed',
    
    answer : 4 //<br>  Explanation:', Ensuring all logical access is removed will guarantee that the former employee will not be able toaccess company data and that the employee's credentials will not be misusechoice4 : 'Retrievingidentification badge and card keys would only reduce the capability to enter the building.',Retrieving the personal computer equipment and the employee's folders are necessary tasks, butthat should be done as a second step.',
    
},{ 
    question : '492 The MOST important reason for formally documenting security procedures is to ensure:',
    choice1 : 'processes are repeatable and sustainable.',
    choice2 : 'alignment with business objectives.',
    choice3 : 'auditability by regulatory agencies.',
    choice4 : 'objective criteria for the application of metrics.',
    
    answer : 1 //<br>  Explanation:', Without formal documentation, it would be difficult to ensure that security processes are performedin the proper manner every time that they are performechoice4 : 'Alignment with business objectives is nota function of formally documenting security procedures.', Processes should not be formallydocumented merely to satisfy an audit requirement.', Although potentially useful in the developmentof metrics, creating formal documentation to assist in the creation of metrics is a secondaryobjective.',
    
},{ 
    question : '493 Which of the following is the BEST approach for an organization desiring to protect its intellectualproperty?',
    choice1 : 'Conduct awareness sessions on intellectual property policy',
    choice2 : 'Require all employees to sign a nondisclosure agreement',
    choice3 : 'Promptly remove all access when an employee leaves the organization',
    choice4 : 'Restrict access to a need-to-know basis',
    
    answer : 4 //<br>  Explanation:', Security awareness regarding intellectual property policy will not prevent violations of this policy.',Requiring all employees to sign a nondisclosure agreement and promptly removing all accesswhen an employee leaves the organization are good controls, but not as effective as restrictingaccess to a need-to- know basis.',
    
},{ 
    question : '494 The "separation of duties" principle is violated if which of the following individuals has updaterights to the database access control list (ACL)?',
    choice1 : 'Data owner',
    choice2 : 'Data custodian',
    choice3 : 'Systems programmer',
    choice4 : 'Security administrator',
    
    answer : 3 //<br>  Explanation:', A systems programmer should not have privileges to modify the access control list (ACL) becausethis would give the programmer unlimited control over the system.', The data owner would requestand approve updates to the ACL, but it is not a violation of the separation of duties principle if thedata owner has update rights to the ACL.', The data custodian and the security administrator couldcarry out the updates on the ACL since it is part of their duties as delegated to them by the dataowner.',
    
},{ 
    question : '495 An account with full administrative privileges over a production file is found to be accessible by amember of the software development team. This account was set up to allow the developer todownload nonsensitive production data for software testing purposes. The information securitymanager should recommend which of the following?',
    choice1 : 'Restrict account access to read only',
    choice2 : 'Log all usage of this account',
    choice3 : 'Suspend the account and activate only when needed',
    choice4 : 'Require that a change request be submitted for each download',
    
    answer : 1 //<br>  Explanation:', Administrative accounts have permission to change datchoice1 : 'This is not required for the developers toperform their tasks.', Unauthorized change will damage the integrity of the datchoice1 : 'Logging all usageof the account, suspending the account and activating only when needed, and requiring that achange request be submitted for each download will not reduce the exposure created by thisexcessive level of access.', Restricting the account to read only access will ensure that the integritycan be maintained while permitting access.',
    
},{ 
    question : '496 Which would be the BEST recommendation to protect against phishing attacks?',
    choice1 : 'Install an antispam system',
    choice2 : 'Publish security guidance for customers',
    choice3 : 'Provide security awareness to the organization\'s staff',
    choice4 : 'Install an application-level firewall',
    
    answer : 2 //<br>  Explanation:', Customers of the organization are the target of phishing attacks.', Installing security software ortraining the organization's staff will be useless.', The effort should be put on the customer side.',
    
},{ 
    question : '497 Which of the following is the BEST indicator that an effective security control is built into anorganization?',
    choice1 : 'The monthly service level statistics indicate a minimal impact from security issues.',
    choice2 : 'The cost of implementing a security control is less than the value of the assets.',
    choice3 : 'The percentage of systems that is compliant with security standards.',
    choice4 : 'The audit reports do not reflect any significant findings on security.',
    
    answer : 1 //<br>  Explanation:', The best indicator of effective security control is the evidence of little disruption to businessoperations.', Choices B, C and D can support this evidence, but are supplemental to choice A.',
    
},{ 
    question : '498 What is the BEST way to alleviate security team understaffing while retaining the capability in-house?',
    choice1 : 'Hire a contractor that would not be included in the permanent headcount',
    choice2 : 'Outsource with a security services provider while retaining the control internally',
    choice3 : 'Establish a virtual security team from competent employees across the company',
    choice4 : 'Provide cross training to minimize the existing resources gap',
    
    answer : 3 //<br>  Explanation:', While hiring an indirect resource that will not be part of headcount will help to add an extra resource, it usually costs more than a direct employee; thus, it is not cost efficient.', Outsourcingmay be a more expensive option and can add complexities to the service delivery.', Competentsecurity staff can be recruited from other departments e.',g.',, IT.', product development, research anddevelopment (R&D).', By leveraging existing resources, there is a nominal additional cost.', It is alsoa strategic option since the staff may join the team as full members in the future (internal transfer).',Development of staff is often a budget drain and, if not managed carefully, these resources maymove away from the company and leave the team with a bigger resource gap.',
    
},{ 
    question : '499 An information security manager wishing to establish security baselines would:',
    choice1 : 'include appropriate measurements in the system development life cycle.',
    choice2 : 'implement the security baselines to establish information security best practices.',
    choice3 : 'implement the security baselines to fulfill laws and applicable regulations in differentjurisdictions.',
    choice4 : 'leverage information security as a competitive advantage.',
    
    answer : 2 //<br>  Explanation:', While including appropriate measurements in the system development life cycle may indicate asecurity baseline practice; these are wider in scope and, thus, implementing security baselines toestablish information security best practices is the appropriate answer.', Implementing securitybaselines to fulfill laws and applicable regulations in different jurisdictions, and leveraginginformation security as a competitive advantage may be supplementary benefits of using securitybaselines.',
    
},{ 
    question : '500 Requiring all employees and contractors to meet personnel security/suitability requirementscommensurate with their position sensitivity level and subject to personnel screening is anexample of a security:',
    choice1 : 'policy.',
    choice2 : 'strategy.',
    choice3 : 'guideline',
    choice4 : 'baseline.',
    
    answer : 1 //<br>  Explanation:', A security policy is a general statement to define management objectives with respect to security.',The security strategy addresses higher level issues.', Guidelines are optional actions andoperational tasks.', A security baseline is a set of minimum requirements that is acceptable to anorganization.',
    
    },{ 
        question : '501 An organization\'s information security manager has been asked to hire a consultant to help assessthe maturity level of the organization\'s information security management. The MOST importantelement of the request for proposal (RI P) is the:',
        choice1 : 'references from other organizations.',
        choice2 : 'past experience of the engagement team.',
        choice3 : 'sample deliverable.',
        choice4 : 'methodology used in the assessment.',
        
        answer : 4 //<br>  Explanation:', Methodology illustrates the process and formulates the basis to align expectations and theexecution of the assessment.', This also provides a picture of what is required of all parties involvedin the assessment.', References from other organizations are important, but not as important as themethodology used in the assessment.', Past experience of the engagement team is not asimportant as the methodology usechoice4 : 'Sample deliverables only tell how the assessment ispresented, not the process.',
        
},{ 
        question : '502 Several business units reported problems with their systems after multiple security patches weredeployechoice4 : The FIRST step in handling this problem would be to:',
        choice1 : 'assess the problems and institute rollback procedures, if needed.',
        choice2 : 'disconnect the systems from the network until the problems are corrected.',
        choice3 : 'immediately uninstall the patches from these systems.',
        choice4 : 'immediately contact the vendor regarding the problems that occurred.',
        
        answer : 1 //<br>  Explanation:', Assessing the problems and instituting rollback procedures as needed would be the best course ofaction.', Choices B and C would not identify where the problem was, and may in fact make theproblem worse.', Choice D is part of the assessment.',
        
    },{ question : '503 When defining a service level agreement (SLA) regarding the level of data confidentiality that ishandled by a third-party service provider, the BEST indicator of compliance would be the:',
    choice1 : 'access control matrix.',
    choice2 : 'encryption strength.',
    choice3 : 'authentication mechanism.',
    choice4 : 'data repository.',
    
    answer : 1 //<br>  Explanation:', The access control matrix is the best indicator of the level of compliance with the service levelagreement (SLA) data confidentiality clauses.', Encryption strength, authentication mechanism anddata repository might be defined in the SLA but are not confidentiality compliance indicators.',
    
},{
     question : '504 The PRIMARY reason for involving information security at each stage in the systems developmentlife cycle (SDLC) is to identify the security implications and potential solutions required for:',
    choice1 : 'identifying vulnerabilities in the system.',
    choice2 : 'sustaining the organization\'s security posture.',
    choice3 : 'the existing systems that will be affected.',
    choice4 : 'complying with segregation of duties.',
    
    answer : 2 //<br>  Explanation:', It is important to maintain the organization's security posture at all times.', The focus should not beconfined to the new system being developed or acquired, or to the existing systems in use.',Segregation of duties is only part of a solution to improving the security of the systems, not the primary reason to involve security in the systems development life cycle (SDLC).',
    
},{ 
    question : '505 The implementation of continuous monitoring controls is the BEST option where:',
    choice1 : 'incidents may have a high impact and frequency',
    choice2 : 'legislation requires strong information security controls',
    choice3 : 'incidents may have a high impact but low frequency',
    choice4 : 'Electronic commerce is a primary business driver',
    
    answer : 1 //<br>  Explanation:', Continuous monitoring control initiatives are expensive, so they have to be used in areas wherethe risk is at its greatest level.', These areas are the ones with high impact and high frequency ofoccurrence.', Regulations and legislations that require tight IT security measures focus on requiringorganizations to establish an IT security governance structure that manages IT security with a risk-based approach, so each organization decides which kinds of controls are implemented.',Continuous monitoring is not necessarily a requirement.', Measures such as contingency planningare commonly used when incidents rarely happen but have a high impact each time they happen.',Continuous monitoring is unlikely to be necessary.', Continuous control monitoring initiatives are notneeded in all electronic commerce environments.', There are some electronic commerceenvironments where the impact of incidents is not high enough to support the implementation ofthis kind of initiative.',
    
},{ 
    question : '506 A third party was engaged to develop a business application. Which of the following would aninformation security manager BEST test for the existence of back doors?',
    choice1 : 'System monitoring for traffic on network ports',
    choice2 : 'Security code reviews for the entire application',
    choice3 : 'Reverse engineering the application binaries',
    choice4 : 'Running the application from a high-privileged account on a test system',
    
    answer : 2 //<br>  Explanation:', Security' code reviews for the entire application is the best measure and will involve reviewing theentire source code to detect all instances of back doors.', System monitoring for traffic on networkports would not be able to detect all instances of back doors and is time consuming and wouldtake a lot of effort.', Reverse engineering the application binaries may not provide any definiteclues.', Back doors will not surface by running the application on high-privileged accounts sinceback doors are usually hidden accounts in the applications.',
    
},{ 
    question : '507 An information security manager reviewing firewall rules will be MOST concerned if the firewallallows:',
    choice1 : 'source routing.',
    choice2 : 'broadcast propagation.',
    choice3 : 'unregistered ports.',
    choice4 : 'nonstandard protocols.',
    
    answer : 1 //<br>  Explanation:', If the firewall allows source routing, any outsider can carry out spoofing attacks by stealing theinternal (private) IP addresses of the organization.', Broadcast propagation, unregistered ports andnonstandard protocols do not create a significant security exposure.',
    
},{ 
    question : '508 What is the MOS T cost-effective means of improving security awareness of staff personnel?',
    choice1 : 'Employee monetary incentives',
    choice2 : 'User education and training',
    choice3 : 'A zero-tolerance security policy',
    choice4 : 'Reporting of security infractions',
    
    answer : 2 //<br>  Explanation:', User education and training is the most cost-effective means of influencing staff to improvesecurity since personnel are the weakest link in security.', Incentives perform poorly without usereducation and training.', A zero-tolerance security policy would not be as good as education and training.', Users would not have the knowledge to accurately interpret and report violations withoutuser education and training.',
    
},{ 
    question : '509 Which of the following is the MOST effective at preventing an unauthorized individual fromfollowing an authorized person through a secured entrance (tailgating or piggybacking)?',
    choice1 : 'Card-key door locks',
    choice2 : 'Photo identification',
    choice3 : 'Biometric scanners',
    choice4 : 'Awareness training',
    
    answer : 4 //<br>  Explanation:', Awareness training would most likely result in any attempted tailgating being challenged by theauthorized employee.', The other choices are physical controls which by themselves would not beeffective against tailgating.',
    
},{ question : '510 Data owners will determine what access and authorizations users will have by:',
    choice1 : 'delegating authority to data custodian.',
    choice2 : 'cloning existing user accounts.',
    choice3 : 'determining hierarchical preferences.',
    choice4 : 'mapping to business needs.',
    
    answer : 4 //<br>  Explanation:', Access and authorizations should be based on business needs.', Data custodians implement thedecisions made by data owners.', Access and authorizations are not to be assigned by cloningexisting user accounts or determining hierarchical preferences.', By cloning, users may obtain moreaccess rights and privileges than is required to do their jochoice2 : 'Hierarchical preferences may bebased on individual preferences and not on business needs.',
    
},{ 
    question : '511 Which of the following is the MOST likely outcome of a well-designed information securityawareness course?',
    choice1 : 'Increased reporting of security incidents to the incident response function',
    choice2 : 'Decreased reporting of security incidents to the incident response function',
    choice3 : 'Decrease in the number of password resets',
    choice4 : 'Increase in the number of identified system vulnerabilities',
    
    answer : 1 //<br>  Explanation:', A well-organized information security awareness course informs all employees of existing securitypolicies, the importance of following safe practices for data security anil the need to report anypossible security incidents to the appropriate individuals in the organization.', The other choiceswould not be the likely outcomes.',
    
},{ 
    question : '512 Which item would be the BEST to include in the information security awareness training programfor new general staff employees?',
    choice1 : 'Review of various security models',
    choice2 : 'Discussion of how to construct strong passwords',
    choice3 : 'Review of roles that have privileged access',
    choice4 : 'Discussion of vulnerability assessment results',
    
    answer : 1 //<br>  Explanation:', All new employees will need to understand techniques for the construction of strong passwords.',The other choices would not be applicable to general staff employees.',
    
},{ 
    question : '513 A critical component of a continuous improvement program for information security is:',
    choice1 : 'measuring processes and providing feedback.',
    choice2 : 'developing a service level agreement (SLA) for security.',
    choice3 : 'tying corporate security standards to a recognized international standard.',
    choice4 : 'ensuring regulatory compliance.',
    
    answer : 1 //<br>  Explanation:', If an organization is unable to take measurements that will improve the level of its safety program.',then continuous improvement is not possible.', Although desirable, developing a service levelagreement (SLA) for security, tying corporate security standards to a recognized internationalstandard and ensuring regulatory compliance are not critical components for a continuousimprovement program.',
    
},{ 
    question : '514 The management staff of an organization that does not have a dedicated security function decidesto use its IT manager to perform a security review.The MAIN job requirement in this arrangementis that the IT manager',
    choice1 : 'report risks in other departments.',
    choice2 : 'obtain support from other departments.',
    choice3 : 'report significant security risks.',
    choice4 : 'have knowledge of security standards.',
    
    answer : 3 //<br>  Explanation:', The IT manager needs to report the security risks in the environment pursuant to the securityreview, including risks in the IT implementation.', Choices A, B and D are important, but not themain responsibilities or job requirements.',
    
},{ 
    question : '515 An organization has implemented an enterprise resource planning (ERP) system used by 500employees from various departments.Which of the following access control approaches is MOSTappropriate?',
    choice1 : 'Rule-based',
    choice2 : 'Mandatory',
    choice3 : 'Discretionary',
    choice4 : 'Role-based',
    
    answer : 4 //<br>  Explanation:', Role-based access control is effective and efficient in large user communities because it controlssystem access by the roles defined for groups of users.', Users are assigned to the various rolesand the system controls the access based on those roles.', Rule-based access control needs todefine the access rules, which is troublesome and error prone in large organizations.', In mandatoryaccess control, the individual's access to information resources needs to be defined, which istroublesome in large organizations.', In discretionary access control, users have access toresources based on predefined sets of principles, which is an inherently insecure approach.',
    
},{ 
    question : '516 An organization plans to contract with an outside service provider to host its corporate web site.The MOST important concern for the information security manager is to ensure that:',
    choice1 : 'an audit of the service provider uncovers no significant weakness.',
    choice2 : 'the contract includes a nondisclosure agreement (NDA) to protect the organization\'s intellectualproperty.',
    choice3 : 'the contract should mandate that the service provider will comply with security policies.',
    choice4 : 'the third-party service provider conducts regular penetration testing.',
    
    answer : 3 //<br>  Explanation:', It is critical to include the security requirements in the contract based ON the company's securitypolicy to ensure that the necessary security controls are implemented by the service provider.', Theaudit is normally a one-time effort and cannot provide ongoing assurance of the security.', Anondisclosure agreement (NDA) should be part of the contract; however, it is not critical to thesecurity of the web site.', Penetration testing alone would not provide total security to the web site;there are lots of controls that cannot be tested through penetration testing.',
    
},{ 
    question : '517 Which of the following is the MAIN objective in contracting with an external company to performpenetration testing?',
    choice1 : 'To mitigate technical risks',
    choice2 : 'To have an independent certification of network security',
    choice3 : 'To receive an independent view of security exposures',
    choice4 : 'To identify a complete list of vulnerabilities',
    
    answer : 3 //<br>  Explanation:', Even though the organization may have the capability to perform penetration testing with internalresources, third-party penetration testing should be performed to gain an independent view of thesecurity exposure.', Mitigating technical risks is not a direct result of a penetration test.', Apenetration test would not provide certification of network security nor provide a complete list ofvulnerabilities.',
    
},{ 
    question : '518 A new port needs to be opened in a perimeter firewall. Which of the following should be the FIRSTstep before initiating any changes?',
    choice1 : 'Prepare an impact assessment report.',
    choice2 : 'Conduct a penetration test.',
    choice3 : 'Obtain approval from senior management.',
    choice4 : 'Back up the firewall configuration and policy files.',
    
    answer : 1 //<br>  Explanation:', An impact assessment report needs to be prepared first by providing the justification for thechange, analysis of the changes to be made, the impact if the change does not work as expected,priority of the change and urgency of the change request.', Choices choice2 : 'C and D could be importantsteps, but the impact assessment report should be performed before the other steps.',
},{ 
    question : '519 An organization plans to outsource its customer relationship management (CRM) to a third-partyservice provider. Which of the following should the organization do FIRST?',
    choice1 : 'Request that the third-party provider perform background checks on their employees.',
    choice2 : 'Perform an internal risk assessment to determine needed controls.',
    choice3 : 'Audit the third-party provider to evaluate their security contro ls.',
    choice4 : 'Perform a security assessment to detect security vulnerabilities.',
    
    answer : 2 //<br>  Explanation:', An internal risk assessment should be performed to identify the risk and determine neededcontrols.', A background check should be a standard requirement for the service provider.', Auditobjectives should be determined from the risk assessment results.', Security assessment does notcover the operational risks.',
    
},{ 
    question : '520 Which of the following would raise security awareness among an organization\'s employees?',
    choice1 : 'Distributing industry statistics about security incidents',
    choice2 : 'Monitoring the magnitude of incidents',
    choice3 : 'Encouraging employees to behave in a more conscious manner',
    choice4 : 'Continually reinforcing the security policy',
    answer : 4 //<br>  Explanation:', Employees must be continually made aware of the policy and expectations of their behavior.',Choice A would have little relevant bearing on the employee's behavior.', Choice B does not involvethe employees.', Choice C could be an aspect of continual reinforcement of the security policy.',
    
},{ 
    question : '521 Which of the following is the MOST appropriate method of ensuring password strength in a largeorganization?',
    choice1 : 'Attempt to reset several passwords to weaker values',
    choice2 : 'Install code to capture passwords for periodic audit',
    choice3 : 'Sample a subset of users and request their passwords for review',
    choice4 : 'Review general security settings on each platform',
    
    answer : 4 //<br>  Explanation:', Reviewing general security settings on each platform will be the most efficient method for determining password strength while not compromising the integrity of the passwords.', Attemptingto reset several passwords to weaker values may not highlight certain weaknesses.', Installing codeto capture passwords for periodic audit, and sampling a subset of users and requesting theirpasswords for review, would compromise the integrity of the passwords.',
    
},{ 
    question : '522 What is the MOST cost-effective method of identifying new vendor vulnerabilities?',
    choice1 : 'External vulnerability reporting sources',
    choice2 : 'Periodic vulnerability assessments performed by consultants',
    choice3 : 'Intrusion prevention software',
    choice4 : 'honey pots located in the DMZ',
    
    answer : 1 //<br>  Explanation:', External vulnerability sources are going to be the most cost-effective method of identifying thesevulnerabilities.', The cost involved in choices B and C would be much higher, especially ifperformed at regular intervals.', Honeypots would not identify all vendor vulnerabilities.', In addition,honeypots located in the DMZ can create a security risk if the production network is not wellprotected from traffic from compromised honey pots.',
    
},{ 
    question : '523 Which of the following is the BEST approach for improving information security managementprocesses?',
    choice1 : 'Conduct periodic security audits.',
    choice2 : 'Perform periodic penetration testing.',
    choice3 : 'Define and monitor security metrics.',
    choice4 : 'Survey business units for feedback.',
    
    answer : 3 //<br>  Explanation:', Defining and monitoring security metrics is a good approach to analyze the performance of thesecurity management process since it determines the baseline and evaluates the performanceagainst the baseline to identify an opportunity for improvement.', This is a systematic and structured approach to process improvement.', Audits will identify deficiencies in established controls;however, they are not effective in evaluating the overall performance for improvement.', Penetrationtesting will only uncover technical vulnerabilities, and cannot provide a holistic picture ofinformation security management, feedback is subjective and not necessarily reflective of trueperformance.',
    
},{ 
    question : '524 An effective way of protecting applications against Structured Query Language (SQL) injectionvulnerability is to:',
    choice1 : 'validate and sanitize client side inputs.',
    choice2 : 'harden the database listener component.',
    choice3 : 'normalize the database schema to the third normal form.',
    choice4 : 'ensure that the security patches are updated on operating systems.',
    
    answer : 1 //<br>  Explanation:', SQL injection vulnerability arises when crafted or malformed user inputs are substituted directly inSQL queries, resulting into information leakage.', Hardening the database listener does enhancethe security of the database; however, it is unrelated to the SQL injection vulnerability.',Normalization is related to the effectiveness and efficiency of the database but not to SQL injectionvulnerability.', SQL injections may also be observed in normalized databases.', SQL injectionvulnerability exploits the SQL query design, not the operating system.',
    
},{ 
    question : '525 The root cause of a successful cross site request forgery (XSRF) attack against an application isthat the vulnerable application:',
    choice1 : 'uses multiple redirects for completing a data commit transaction.',
    choice2 : 'has implemented cookies as the sole authentication mechanism.',
    choice3 : 'has been installed with a non-1egitimate license key.',
    choice4 : 'is hosted on a server along with other applications.',
    
    answer : 2 //<br>  Explanation:', XSRF exploits inadequate authentication mechanisms in web applications that rely only on elements such as cookies when performing a transaction.', XSRF is related to an authenticationmechanism, not to redirection.', Option C is related to intellectual property rights, not to XSRFvulnerability.', Merely hosting multiple applications on the same server is not the root cause of this vulnerability.',
    
},{ 
    question : '526 Of the following, retention of business records should be PRIMARILY based on:',
    choice1 : 'periodic vulnerability assessment.',
    choice2 : 'regulatory and legal requirements.',
    choice3 : 'device storage capacity and longevity.',
    choice4 : 'past litigation.',
    
    answer : 2 //<br> Explanation:', Retention of business records is a business requirement that must consider regulatory and legalrequirements based on geographic location and industry.', Options A and C are important elementsfor making the decision, but the primary driver is the legal and regulatory requirements that needto be followed by all companies.', Record retention may take into consideration past litigation, but itshould not be the primary decision factor.',
    
},{ 
    question : '527 An organization is entering into an agreement with a new business partner to conduct customermailings.What is the MOST important action that the information security manager needs toperform?',
    choice1 : 'A due diligence security review of the business partner\'s security controls',                                        
    choice2 : 'Ensuring that the business partner has an effective business continuity program',
    choice3 : 'Ensuring that the third party is contractually obligated to all relevant security requirements',
    choice4 : 'Talking to other clients of the business partner to check references for performance',
    
    answer : 3 //<br> Explanation:', The key requirement is that the information security manager ensures that the third party iscontractually bound to follow the appropriate security requirements for the process being outsourcechoice4 : 'This protects both organizations.', All other steps are contributory to the contractualagreement, but are not key.',
    
},{ 
    question : '528 An organization that outsourced its payroll processing performed an independent assessment ofthe security controls of the third party, per policy requirements. Which of the following is the MOST useful requirement to include in the contract?',
    choice1 : 'Right to audit',
    choice2 : 'Nondisclosure agreement',
    choice3 : 'Proper firewall implementation',
    choice4 : 'Dedicated security manager for monitoring compliance',
    
    answer : 1 //<br>  Explanation:', Right to audit would be the most useful requirement since this would provide the company theability to perform a security audit/assessment whenever there is a business need to examinewhether the controls are working effectively at the third party.', Options B, C and D are importantrequirements and can be examined during the audit.', A dedicated security manager would be acostly solution and not always feasible for most situations.',
    
},{ 
    question : '529 Which of the following is the MOST critical activity to ensure the ongoing security of outsourced Itservices?',
    choice1 : 'Provide security awareness training to the third-party provider\'s employees',
    choice2 : 'Conduct regular security reviews of the third-party provider',
    choice3 : 'Include security requirements in the service contract',
    choice4 : 'Request that the third-party provider comply with the organization\'s information security policy',
    
    answer : 2 //<br>  Explanation:', Regular security audits and reviews of the practices of the provider to prevent potential informationsecurity damage will help verify the security of outsourced services.', Depending on the type ofservices outsourced, security awareness may not be necessary.', Security requirements should be included in the contract, but what is most important is verifying that the requirements are met bythe provider.', It is not necessary to require the provider to fully comply with the policy if only someof the policy is related and applicable.',
    
},{ 
    question : '530 An organization\'s operations staff places payment files in a shared network folder and then thedisbursement staff picks up the files for payment processing. This manual intervention will beautomated some months later, thus cost-efficient controls are sought to protect against filealterations. Which of the following would be the BEST solution?',
    choice1 : 'Design a training program for the staff involved to heighten information security awareness',
    choice2 : 'Set role-based access permissions on the shared folder',
    choice3 : 'The end user develops a PC macro program to compare sender and recipient file contents',
    choice4 : 'Shared folder operators sign an agreement to pledge not to commit fraudulent activities',
    
    answer : 2 //<br>  Explanation:', Ideally, requesting that the IT department develop an automated integrity check would bedesirable, but given the temporary nature of the problem, the risk can be mitigated by settingstringent access permissions on the shared folder.', Operations staff should only have write accessand disbursement staff should only have read access, and everyone else, including theadministrator, should be disallowechoice4 : 'An information security awareness program and/or signing anagreement to not engage in fraudulent activities may help deter attempts made by employees:',however, as long as employees see a chance of personal gain when internal control is loose, theymay embark on unlawful activities such as alteration of payment files.', A PC macro would be aninexpensive automated solution to develop with control reports.', However, sound independence orsegregation of duties cannot be expected in the reconciliation process since it is run by an end-user group.', Therefore, this option may not provide sufficient proof.',
    
},{ 
    question : '531 Which of the following BEST ensures that security risks will be reevaluated when modifications inapplication developments are made?',
    choice1 : 'A problem management process',
    choice2 : 'Background screening',
    choice3 : 'A change control process',
    choice4 : 'Business impact analysis (BIA)',
    
    answer : 3 //<br>  Explanation:', A change control process is the methodology that ensures that anything that could be impacted bya development change will be reevaluatechoice4 : 'Problem management is the general process intendedto manage all problems, not those specifically related to security.', Background screening is theprocess to evaluate employee references when they are hirechoice4 : 'BIA is the methodology used toevaluate risks in the business continuity process.',
    
},{ question : '532 Which is the BEST way to measure and prioritize aggregate risk deriving from a chain of linkedsystem vulnerabilities?',
    choice1 : 'Vulnerability scans',
    choice2 : 'Penetration tests',
    choice3 : 'Code reviews',
    choice4 : 'Security audits',
    
    answer : 2 //<br>  Explanation:', A penetration test is normally the only security assessment that can link vulnerabilities together byexploiting them sequentially.', This gives a good measurement and prioritization of risks.', Othersecurity assessments such as vulnerability scans, code reviews and security audits can help givean extensive and thorough risk and vulnerability overview', but will not be able to test ordemonstrate the final consequence of having several vulnerabilities linked together.', Penetrationtesting can give risk a new perspective and prioritize based on the end result of a sequence ofsecurity problems.',
    
},{ 
    question : '533 In which of the following system development life cycle (SDLC) phases are access control andencryption algorithms chosen?',
    choice1 : 'Procedural design',
    choice2 : 'Architectural design',
    choice3 : 'System design specifications',
    choice4 : 'Software development',
    answer : 3 //<br>  Explanation:', The system design specifications phase is when security specifications are identifiechoice4 : 'Theprocedural design converts structural components into a procedural description of the software.',The architectural design is the phase that identifies the overall system design, hut not thespecifics.', Software development is too late a stage since this is the phase when the system isalready being coded.',
    
},{ 
    question : '534 Which of the following is generally considered a fundamental component of an information securityprogram?',
    choice1 : 'Role-based access control systems',
    choice2 : 'Automated access provisioning',
    choice3 : 'Security awareness training',
    choice4 : 'Intrusion prevention systems (IPSs)',
    
    answer : 3 //<br>  Explanation:', Without security awareness training, many components of the security program may not beeffectively implementechoice4 : 'The other options may or may not be necessary, but are discretionary.',
    
},{ 
    question : '535 How would an organization know if its new information security program is accomplishing itsgoals?',
    choice1 : 'Key metrics indicate a reduction in incident impacts.',
    choice2 : 'Senior management has approved the program and is supportive of it.',
    choice3 : 'Employees are receptive to changes that were implemented.',
    choice4 : 'There is an immediate reduction in reported incidents.',
    
    answer : 1 //<br>  Explanation:', Option A is correct since an effective security program will show a trend in impact reduction.',Options B and C may well derive from a performing program, but are not as significant as optionchoice1 : 'Option D may indicate that it is not successful.',
    
},{ 
    question : '536 A benefit of using a full disclosure (white box) approach as compared to a blind (black box)approach to penetration testing is that:',
    choice1 : 'it simulates the real-1ife situation of an external security attack.',
    choice2 : 'human intervention is not required for this type of test.',
    choice3 : 'less time is spent on reconnaissance and information gathering.',
    choice4 : 'critical infrastructure information is not revealed to the tester.',
    
    answer : 3 //<br>  Explanation:', Data and information required for penetration are shared with the testers, thus eliminating timethat would otherwise have been spent on reconnaissance and gathering of information.', Blind(black box) penetration testing is closer to real life than full disclosure (white box) testing.', There isno evidence to support that human intervention is not required for this type of test.', A full disclosure(white box) methodology requires the knowledge of the subject being tested.',
    
},{ 
    question : '537 Which of the following is the BEST method to reduce the number of incidents of employeesforwarding spam and chain e-mail messages?',
    choice1 : 'Acceptable use policy',
    choice2 : 'Setting low mailbox limits',
    choice3 : 'User awareness training',
    choice4 : 'Taking disciplinary action',
    
    answer : 3 //<br>  Explanation:', User awareness training would help in reducing the incidents of employees forwarding spam andchain e-mails since users would understand the risks of doing so and the impact on the organization's information system.', An acceptable use policy, signed by employees, would legallyaddress the requirements but merely having a policy is not the best measure.', Setting low mailboxlimits and taking disciplinary action are a reactive approach and may not help in obtaining propersupport from employees.',
    
},{ 
    question : '538 Which of the following is the BEST approach to mitigate online brute-force attacks on useraccounts?',
    choice1 : 'Passwords stored in encrypted form',
    choice2 : 'User awareness',
    choice3 : 'Strong passwords that are changed periodically',
    choice4 : 'Implementation of lock-out policies',
    
    answer : 4 //<br>  Explanation:', Implementation of account lock-out policies significantly inhibits brute-force attacks.', In caseswhere this is not possible, strong passwords that are changed periodically would be anappropriate choice.', Passwords stored in encrypted form w ill not defeat an online brute-forceattack if the password itself is easily guessechoice4 : 'User awareness would help but is not the bestapproach of the options given.',
    
},{ 
    question : '539 Which of the following measures is the MOST effective deterrent against disgruntled stall abusingtheir privileges?',
    choice1 : 'Layered defense strategy',
    choice2 : 'System audit log monitoring',
    choice3 : 'Signed acceptable use policy',
    choice4 : 'High-availability systems',
    
    answer : 3 //<br>  Explanation:', A layered defense strategy would only prevent those activities that are outside of the user'sprivileges.', A signed acceptable use policy is often an effective deterrent against malicious activities because of the potential for termination of employment and/or legal actions being takenagainst the individual.', System audit log monitoring is after the fact and may not be effective.', High-availability systems have high costs and are not always feasible for all devices and components orsystems.',
    
},{ 
    question : '540 The advantage of sending messages using steganographic techniques, as opposed to utilizingencryption, is that:',
    choice1 : 'the existence of messages is unknown.',
    choice2 : 'required key sizes are smaller.',
    choice3 : 'traffic cannot be sniffed.',
    choice4 : 'reliability of the data is higher in transit.',
    
    answer : 1 //<br>  Explanation:', The existence of messages is hidden when using steganography.', This is the greatest risk.', Keysare relevant for encryption and not for steganography.', Sniffing of steganographic traffic is alsopossible.', Option D is not relevant.',
    
},{ 
    question : '54 As an organization grows, exceptions to information security policies that were not originallyspecified may become necessary at a later date. In order to ensure effective management ofbusiness risks, exceptions to such policies should be:',
    choice1 : 'considered at the discretion of the information owner.',
    choice2 : 'approved by the next higher person in the organizational structure.',
    choice3 : 'formally managed within the information security framework.',
    choice4 : 'reviewed and approved by the security manager.',

    answer : 3 //<br>  Explanation:', A formal process for managing exceptions to information security policies and standards should beincluded as part of the information security framework.', The other options may be contributors tothe process but do not in themselves constitute a formal process.',

},{ 
    question : '542 There is reason to believe that a recently modified web application has allowed unauthorizedaccess. Which is the BEST way to identify an application backdoor?',
    choice1 : 'Black box pen test',
    choice2 : 'Security audit',
    choice3 : 'Source code review',
    choice4 : 'Vulnerability scan',

    answer : 3 //<br>  Explanation:', Source code review is the best way to find and remove an application backdoor.', Applicationbackdoors can be almost impossible to identify' using a black box pen test or a security audit.', Avulnerability scan will only find "known" vulnerability patterns and will therefore not find aprogrammer's application backdoor.',

},{ 
    question : '543 Simple Network Management Protocol v2 (SNMP v2) is used frequently to monitor networks. Which of the following vulnerabilities does il always introduce?',
    choice1 : 'Remote buffer overflow',
    choice2 : 'Cross site scripting',
    choice3 : 'Clear text authentication',
    choice4 : 'Man-in-the-middle attack',

    answer : 3 //<br>  Explanation:', One of the main problems with using SNMP vl and v°2 is the clear text "community string" that ituses to authenticate.', It is easy to sniff and reuse.', Most times, the SNMP community string isshared throughout the organization's servers and routers, making this authentication problem aserious threat to security.', There have been some isolated cases of remote buffer overflowsagainst SNMP daemons, but generally that is not a problem.', Cross site scripting is a webapplication vulnerability that is not related to SNMP.', A man-in- the-middle attack against a userdatagram protocol (UDP) makes no sense since there is no active session; every request has the community string and is answered independently.',

},{ 
    question : '544 Which of the following is the FIRST phase in which security should be addressed in thedevelopment cycle of a project?',
    choice1 : 'Design',
    choice2 : 'Implementation',
    choice3 : 'Application security testing',
    choice4 : 'Feasibility',

    answer : 4 //<br>  Explanation:', Information security should be considered at the earliest possible stage.', Security requirementsmust be defined before you enter into design specification, although changes in design may alterthese requirements later on.', Security requirements defined during system implementation aretypically costly add-ons that are frequently ineffective.', Application security testing occurs aftersecurity has been implemented.',


}
]