let questions = [
{question : '51 From an information security manager perspective, what is the immediate benefit of clearly-defined roles and responsibilities?',
choice1: 'Enhanced policy compliance',
choice2: 'Improved procedure flows',
choice3: 'Segregation of duties',
choice4: 'Better accountability',

answer : 4 //<br>  Explanation: Without well-defined roles and responsibilities, there cannot be accountability. Choice A isincorrect because policy compliance requires  adequately defined accountability first and thereforeis a byproduct. Choice B is incorrect because people can be assigned to execute procedures thatare not well designechoice4: 'Choice C is incorrect because segregation of duties is not automatic, androles may still include conflicting duties.',

},{
    question : '52 An internal audit has identified major weaknesses over IT processing. Which of the followingshould an information security manager use to BEST convey a sense of urgency to management?',
    choice1: 'Security metrics reports',
    choice2: 'Risk assessment reports',
    choice3: 'Business impact analysis (BIA)',
    choice4: 'Return on security investment report',

    answer : 2 //<br>  Explanation: Performing a risk assessment will allow the information security manager to prioritize the remedial measures and provide a means to convey a sense of urgency to management.', Metrics reports arenormally contained within the methodology of the risk assessment to give it credibility and providean ongoing tool.', The business impact analysis (BIA) covers continuity risks only.', Return onsecurity investment cannot be determined until a plan is developed based on the BIA.',

},{
    question : '53 Reviewing which of the following would BEST ensure that security controls are effective?',
    choice1: 'Risk assessment policies',
    choice2: 'Return on security investment',
    choice3: 'Security metrics',
    choice4: 'User access rights',

    answer : 3 //<br>  Explanation: Reviewing security metrics provides senior management a snapshot view and trends of anorganization's security posture.', Choice A is incorrect because reviewing risk assessment policieswould not ensure that the controls are actually working.', Choice B is incorrect because reviewingreturns on security investments provides business justifications in implementing controls, but doesnot measure effectiveness of the control itself.', Choice D is incorrect because reviewing useraccess rights is a joint responsibility of the data custodian and the data owner, and does notmeasure control effectiveness.',

},{
    question : '54 Which of the following is responsible for legal and regulatory liability?',
    choice1: 'Chief security officer (CSO)',
    choice2: 'Chief legal counsel (CLC)',
    choice3: 'Board and senior management',
    choice4: 'Information security steering group',

    answer : 3 //<br>  Explanation: The board of directors and senior management are ultimately responsible for all that happens inthe organization.', The others are not individually liable for failures of security in the organization.',

},{
    question : '55 While implementing information security governance an organization should FIRST:',
    choice1: 'adopt security standards.',
    choice2: 'determine security baselines.',
    choice3: 'define the security strategy.',
    choice4: 'establish security policies.',

    answer : 3 //<br>  Explanation: The first step in implementing information security governance is to define the security strategybased on which security baselines are determinechoice4: 'Adopting suitable security- standards,performing risk assessment and implementing security policy are steps that follow the definition ofthe security strategy.',
},{
    question : '56 The MOST basic requirement for an information security governance program is to:',
    choice1: 'be aligned with the corporate business strategy.',
    choice2: 'be based on a sound risk management approach.',
    choice3: 'provide adequate regulatory compliance.',
    choice4: 'provide best practices for security- initiatives.',

    answer : 1 //<br>  Explanation: To receive senior management support, an information security program should be aligned withthe corporate business strategy.', Risk management is a requirement of an information securityprogram which should take into consideration the business strategy.', Security governance is muchbroader than just regulatory compliance.', Best practice is an operational concern and does nothave a direct impact on a governance program.',

},{
    question : '57 Information security policy enforcement is the responsibility of the:',
    choice1: 'security steering committee.',
    choice2: 'chief information officer (CIO).',
    choice3: 'chief information security officer (CISO).',
    choice4: 'chief compliance officer (CCO).',

    answer : 3 //<br>  Explanation: Information security policy enforcement is the responsibility of the chief information security officer(CISO), first and foremost.', The board of directors and executive management should ensure thata security policy is in line with corporate objectives.', The chief information officer (CIO) and thechief compliance officer (CCO) are involved in the enforcement of the policy but are not directlyresponsible for it.',

},{
    question : '58 A good privacy statement should include:',
    choice1: 'notification of liability on accuracy of information.',
    choice2: 'notification that information will be encrypted.',
    choice3: 'what the company will do with information it collects.',
    choice4: 'a description of the information classification process.',
    answer : 3 //<br>  Explanation: Most privacy laws and regulations require disclosure on how information will be usechoice4: 'Choice A isincorrect because that information should be located in the web site's disclaimer.', Choice B isincorrect because, although encryption may be applied, this is not generally disclosechoice4: 'Choice D isincorrect because information classification would be contained in a separate policy.',

},{
    question : '59 Which of the following would be MOST effective in successfully implementing restrictive passwordpolicies?',
    choice1: 'Regular password audits',
    choice2: 'Single sign-on system',
    choice3: 'Security awareness program',
    choice4: 'Penalties for noncompliance',

    answer : 3 //<br>  Explanation: To be successful in implementing restrictive password policies, it is necessary to obtain the buy-inof the end users.', The best way to accomplish this is through a security awareness program.',Regular password audits and penalties for noncompliance would not be as effective on their own;people would go around them unless forced by the system.', Single sign-on is a technology solutionthat would enforce password complexity but would not promote user compliance.', For the effort tobe more effective, user buy-in is important.',

},{
    question : '60 When designing an information security quarterly report to management, the MOST importantelement to be considered should be the:',
    choice1: 'information security metrics.',
    choice2: 'knowledge required to analyze each issue.',
    choice3: 'linkage to business area objectives.',
    choice4: 'baseline against which metrics are evaluated.',

    answer : 3 //<br>  Explanation: The link to business objectives is the most important clement that would be considered bymanagement.', Information security metrics should be put in the context of impact to managementobjectives.', Although important, the security knowledge required would not be the first element tobe considerechoice4: 'Baselining against the information security metrics will be considered later in theprocess.',

},{
    question : '61 An information security manager at a global organization has to ensure that the local informationsecurity program will initially ensure compliance with the:',

    choice1: 'corporate data privacy policy.',
    choice2: 'data privacy policy where data are collected.',
    choice3: 'data privacy policy of the headquarters country.',
    choice4: 'data privacy directive applicable globally.',

    answer : 2 //<br>  Explanation: As a subsidiary, the local entity will have to comply with the local law for data collected in thecountry.', Senior management will be accountable for this legal compliance.', The policy, beinginternal, cannot supersede the local law.', Additionally, with local regulations differing from thecountry in which the organization is headquartered, it is improbable that a group wide policy willaddress all the local legal requirements.', In case of data collected locally (and potentiallytransferred to a country with a different data privacy regulation), the local law applies, not the lawapplicable to the head office.', The data privacy laws are country-specific.',

},{
    question : '62 A new regulation for safeguarding information processed by a specific type of transaction hascome to the attention of an information security officer.The officer should FIRST:',
    choice1: 'meet with stakeholders to decide how to comply.',
    choice2: 'analyze key risks in the compliance process.',
    choice3: 'assess whether existing controls meet the regulation.',
    choice4: 'update the existing security/privacy policy.',

    answer : 3 //<br>  Explanation: If the organization is in compliance through existing controls, the need to perform other workrelated to the regulation is not a priority.', The other choices are appropriate and important;however, they are actions that are subsequent and will depend on whether there is an existingcontrol gap.',

},{
    question : '63 The PRIMARY objective of a security steering group is to:',
    choice1: 'ensure information security covers all business functions.',
    choice2: 'ensure information security aligns with business goals.',
    choice3: 'raise information security awareness across the organization.',
    choice4: 'implement all decisions on security management across the organization.',

    answer : 2 //<br>  Explanation: The security steering group comprises senior management of key business functions and has theprimary objective to align the security strategy with the business direction.', Option A is incorrectbecause all business areas may not be required to be covered by information security; but, if theydo, the main purpose of the steering committee would be alignment more so than coverage.', Whileraising awareness is important, this goal would not be carried out by the committee itself.', Thesteering committee may delegate part of the decision making to the information security manager;however, if it retains this authority, it is not the primary' goal.',

},{
    question : '64 Data owners must provide a safe and secure environment to ensure confidentiality, integrity andavailability of the transaction. This is an example of an information security:',
    choice1: 'baseline.',
    choice2: 'strategy.',
    choice3: 'procedure.',
    choice4: 'policy.',

    answer : 4 //<br>  Explanation: A policy is a high-level statement of an organization's beliefs, goals, roles and objectives.',Baselines assume a minimum security level throughout an organization.', The information securitystrategy aligns the information security program with business objectives rather than makingcontrol statements.', A procedure is a step-by-step process of how policy and standards will beimplemented.',

},{
    question : '65 At what stage of the applications development process should the security department initiallybecome involved?',

    choice1: 'When requested',
    choice2: 'At testing',
    choice3: 'At programming',
    choice4: 'At detail requirements',

    answer : 4 //<br>  Explanation: Information security has to be integrated into the requirements of the application's design.', Itshould also be part of the information security governance of the organization.', The applicationowner may not make a timely request for security involvement.', It is too late during systems testing,since the requirements have already been agreed upon.', Code reviews are part of the final qualityassurance process.',

},{
    question : '66 A security manager is preparing a report to obtain the commitment of executive management to asecurity program. Inclusion of which of the following would be of MOST value?',
    choice1: 'Examples of genuine incidents at similar organizations',
    choice2: 'Statement of generally accepted best practices',
    choice3: 'Associating realistic threats to corporate objectives',
    choice4: 'Analysis of current technological exposures',

    answer : 3 //<br>  Explanation: Linking realistic threats to key business objectives will direct executive attention to them.', All otheroptions are supportive but not of as great a value as choice C when trying to obtain the funds for anew program.',

},{
    question : '67 The PRIMARY concern of an information security manager documenting a formal data retentionpolicy would be:',
    choice1: 'generally accepted industry best practices.',
    choice2: 'business requirements.',
    choice3: 'legislative and regulatory requirements.',
    choice4: 'storage availability.',

    answer : 2 //<br>  Explanation: The primary concern will be to comply with legislation and regulation but only if this is a genuinebusiness requirement.', Best practices may be a useful guide but not a primary concern.', Legislativeand regulatory requirements are only relevant if compliance is a business neechoice4: 'Storage isirrelevant since whatever is needed must be provided

},{
    question : '68 When personal information is transmitted across networks, there MUST be adequate controlsover:',
    choice1: 'change management.',
    choice2: 'privacy protection.',
    choice3: 'consent to data transfer.',
    choice4: 'encryption devices.',

    answer : 2 //<br>  Explanation: Privacy protection is necessary to ensure that the receiving party has the appropriate level ofprotection of personal datchoice1: 'Change management primarily protects only the information, not theprivacy of the individuals.', Consent is one of the protections that is frequently, but not always,requirechoice4: 'Encryption is a method of achieving the actual control, but controls over the devices maynot ensure adequate privacy protection anchoice4: 'therefore, is a partial answer.',

},{
    question : '69 An organization\'s information security processes are currently defined as ad hochoice3: In seeking toimprove their performance level, the next step for the organization should be to:',
    choice1: 'ensure that security processes are consistent across the organization.',
    choice2: 'enforce baseline security levels across the organization.',
    choice3: 'ensure that security processes are fully documented.',
    choice4: 'implement monitoring of key performance indicators for security processes.',

    answer : 1 //<br>  Explanation: The organization first needs to move from ad hoc to repeatable processes.', The organization thenneeds to document the processes and implement process monitoring and measurement.',Baselining security levels will not necessarily assist in process improvement since baseliningfocuses primarily on control improvement.', The organization needs to standardize processes bothbefore documentation, and before monitoring and measurement.',

},{
    question : '70 Who in an organization has the responsibility for classifying information?',
    choice1: 'Data custodian',
    choice2: 'Database administrator',
    choice3: 'Information security officer',
    choice4: 'Data owner',

    answer : 4 //<br>  Explanation: The data owner has full responsibility over datchoice1: 'The data custodian is responsible for securing theinformation.', The database administrator carries out the technical administration.', The informationsecurity officer oversees the overall classification management of the information.',

},{
    question : '71 What is the PRIMARY role of the information security manager in the process of informationclassification within an organization?',
    choice1: 'Defining and ratifying the classification structure of information assets',
    choice2: 'Deciding the classification levels applied to the organization\'s information assets',
    choice3: 'Securing information assets in accordance with their classification',
    choice4: 'Checking if information assets have been classified properly',

    answer : 1 //<br>  Explanation: Defining and ratifying the classification structure of information assets is the primary role of theinformation security manager in the process of information classification within the organization.',Choice B is incorrect because the final responsibility for deciding the classification levels rests withthe data owners.', Choice C is incorrect because the job of securing information assets is the responsibility of the data custodians.', Choice D may be a role of an information security managerbut is not the key role in this context.',

},{
    question : '72 Logging is an example of which type of defense against systems compromise?',
    choice1: 'Containment',
    choice2: 'Detection',
    choice3: 'Reaction',
    choice4: 'Recovery',

    answer : 2 //<br>  Explanation: Detection defenses include logging as well as monitoring, measuring, auditing, detecting virusesand intrusion.', Examples of containment defenses are awareness, training and physical securitydefenses.', Examples of reaction defenses are incident response, policy and procedure change,and control enhancement.', Examples of recovery defenses are backups and restorations, failoverand remote sites, and business continuity plans and disaster recovery plans.',

},{
    question : '73 Which of the following is MOST important in developing a security strategy?',
    choice1: 'Creating a positive business security environment',
    choice2: 'Understanding key business objectives',
    choice3: 'Having a reporting line to senior management',
    choice4: 'Allocating sufficient resources to information security',

    answer : 2 //<br>  Explanation: Alignment with business strategy is of utmost importance.', Understanding business objectives iscritical in determining the security needs of the organization.',

},{
    question : '74 Who is ultimately responsible for the organization\'s information?',
    choice1: 'Data custodian',
    choice2: 'Chief information security officer (CISO)',
    choice3: 'Board of directors',
    choice4: 'Chief information officer (CIO)',

    answer : 3 //<br>  Explanation: The board of directors is ultimately responsible for the organization's information and is taskedwith responding to issues that affect its protection.', The data custodian is responsible for themaintenance and protection of datchoice1: 'This role is usually filled by the IT department.', The chiefinformation security officer (CISO) is responsible for security and carrying out seniormanagement's directives.', The chief information officer (CIO) is responsible for informationtechnology within the organization and is not ultimately responsible for the organization'sinformation.',


},{question : '75 Which of the following factors is a PRIMARY driver for information security governance that doesnot require any further justification?',
    choice1: 'Alignment with industry best practices',
    choice2: 'Business continuity investment',
    choice3: 'Business benefits',
    choice4: 'Regulatory compliance',

    answer : 4 //<br>  Explanation: Regulatory compliance can be a standalone driver for an information security governancemeasure.', No further analysis nor justification is required since the entity has no choice in theregulatory requirements.', Buy-in from business managers must be obtained by the informationsecurity manager when an information security governance measure is sought based on itsalignment with industry best practices.', Business continuity investment needs to be justified bybusiness impact analysis.', When an information security governance measure is sought based onqualitative business benefits, further analysis is required to determine whether the benefitsoutweigh the cost of the information security governance measure in question.',

},{
    question : '76 A security manager meeting the requirements for the international flow of personal data will needto ensure:',
    choice1: 'a data processing agreement.',
    choice2: 'a data protection registration.',
    choice3: 'the agreement of the data subjects.',
    choice4: 'subject access procedures.',

    answer : 3 //<br>  Explanation: Whenever personal data are transferred across national boundaries, the awareness andagreement of the data subjects are requirechoice4: 'Choices A, B and D are supplementary dataprotection requirements that are not key for international data transfer.',

},{
    question : '77 An information security manager mapping a job description to types of data access is MOST likelyto adhere to which of the following information security principles?',
    choice1: 'Ethics',
    choice2: 'Proportionality',
    choice3: 'Integration',
    choice4: 'Accountability',

    answer : 2 //<br>  Explanation: Information security controls should be proportionate to the risks of modification, denial of use ordisclosure of the information.', It is advisable to learn if the job description is apportioning more datathan are necessary for that position to execute the business rules (types of data access).',Principles of ethics and integration have the least to do with mapping job description to types ofdata access.', The principle of accountability would be the second most adhered to principle sincepeople with access to data may not always be accountable but may be required to perform anoperation.',

},{question : '78 Which of the following is the MOST important prerequisite for establishing information securitymanagement within an organization?',
    choice1: 'Senior management commitment',
    choice2: 'Information security framework',
    choice3: 'Information security organizational structure',
    choice4: 'Information security policy',

    answer : 1 //<br>  Explanation: Senior management commitment is necessary in order for each of the other elements to succeed.',Without senior management commitment, the other elements will likely be ignored within theorganization.',

},{
    question : '79 What will have the HIGHEST impact on standard information security governance models?',
    choice1: 'Number of employees',
    choice2: 'Distance between physical locations',
    choice3: 'Complexity of organizational structure',
    choice4: 'Organizational budget',

    answer : 3 //<br>  Explanation: Information security governance models are highly dependent on the overall organizationalstructure.', Some of the elements that impact organizational structure are multiple missions andfunctions across the organization, leadership and lines of communication.', Number of employeesand distance between physical locations have less impact on information security governancemodels since well-defined process, technology and people components intermingle to provide theproper governance.', Organizational budget is not a major impact once good governance modelsare in place, hence governance will help in effective management of the organization's budget.',

},{
    question : '80 In order to highlight to management the importance of integrating information security in thebusiness processes, a newly hired information security officer should FIRST:',
    choice1: 'prepare a security budget.',
    choice2: 'conduct a risk assessment.',
    choice3: 'develop an information security policy.',
    choice4: 'obtain benchmarking information.',

    answer : 2 //<br>  Explanation: Risk assessment, evaluation and impact analysis will be the starting point for drivingmanagement's attention to information security.', All other choices will follow the risk assessment.',

},{
    question : '81 Temporarily deactivating some monitoring processes, even if supported by an acceptance ofoperational risk, may not be acceptable to the information security manager if:',
    choice1: 'it implies compliance risks.',
    choice2: 'short-term impact cannot be determined.',
    choice3: 'it violates industry security practices.',
    choice4: 'changes in the roles matrix cannot be detected.',

    answer : 1 //<br>  Explanation: Monitoring processes are also required to guarantee fulfillment of laws and regulations of theorganization and, therefore, the information security manager will be obligated to comply with thelaw.', Choices B and C are evaluated as part of the operational risk.', Choice D is unlikely to be ascritical a breach of regulatory legislation.', The acceptance of operational risks overrides choices B,C and D.',

},{
    question : '82 An outcome of effective security governance is:',
    choice1: 'business dependency assessment',
    choice2: 'strategic alignment.',
    choice3: 'risk assessment.',
    choice4: 'planning.',

    answer : 2 //<br>  Explanation: Business dependency assessment is a process of determining the dependency of a business oncertain information resources.', It is not an outcome or a product of effective security management.',Strategic alignment is an outcome of effective security governance.', Where there is goodgovernance, there is likely to be strategic alignment.', Risk assessment is not an outcome ofeffective security governance; it is a process.', Planning comes at the beginning of effective securitygovernance, and is not an outcome but a process.',

},{
    question : '83 How would an information security manager balance the potentially conflicting requirements of aninternational organization\'s security standards and local regulation?',
    choice1: 'Give organization standards preference over local regulations',
    choice2: 'Follow local regulations only',
    choice3: 'Make the organization aware of those standards where local regulations causes conflicts',
    choice4: 'Negotiate a local version of the organization standards',

    answer : 4 //<br>  Explanation: Adherence to local regulations must always be the priority.', Not following local regulations canprove detrimental to the group organization.', Following local regulations only is incorrect sincethere needs to be some recognition of organization requirements.', Making an organization awareof standards is a sensible step, but is not a total solution.', Negotiating a local version of theorganization standards is the most effective compromise in this situation.',

},{
    question : '84 Who should drive the risk analysis for an organization?',
    choice1: 'Senior management',
    choice2: 'Security manager',
    choice3: 'Quality manager',
    choice4: 'Legal department',

    answer : 2 //<br>  Explanation: Although senior management should support and sponsor a risk analysis, the know-how and themanagement of the project will be with the security department.', Quality management and the legaldepartment will contribute to the project.',

},{
    question : '85 The FIRST step in developing an information security management program is to:',
    choice1: 'identify business risks that affect the organization.',
    choice2: 'clarify organizational purpose for creating the program.',
    choice3: 'assign responsibility for the program.',
    choice4: 'assess adequacy of controls to mitigate business risks.',

    answer : 2 //<br>  Explanation: In developing an information security management program, the first step is to clarify theorganization's purpose for creating the program.', This is a business decision based more onjudgment than on any specific quantitative measures.', After clarifying the purpose, the otherchoices are assigned and acted upon.',

},{
    question : '86 Which of the following is the MOST important to keep in mind when assessing the value ofinformation?',
    choice1: 'The potential financial loss',
    choice2: 'The cost of recreating the information',
    choice3: 'The cost of insurance coverage',
    choice4: 'Regulatory requirement',

    answer : 1 //<br>  Explanation: The potential for financial loss is always a key factor when assessing the value of information.',Choices B, C and D may be contributors, but not the key factor.',

},{
    question : '87 What would a security manager PRIMARILY utilize when proposing the implementation of asecurity solution?',
    choice1: 'Risk assessment report',
    choice2: 'Technical evaluation report',
    choice3: 'Business case',
    choice4: 'Budgetary requirements',

    answer : 3 //<br>  Explanation: The information security manager needs to prioritize the controls based on risk management andthe requirements of the organization.', The information security manager must look at the costs ofthe various controls and compare them against the benefit the organization will receive from thesecurity solution.', The information security manager needs to have knowledge of the developmentof business cases to illustrate the costs and benefits of the various controls.', All other choices aresupplemental.',

},{
    question : '88 To justify its ongoing security budget, which of the following would be of MOST use to theinformation security department?',
    choice1: 'Security breach frequency',
    choice2: 'Annualized loss expectancy (ALE)',
    choice3: 'Cost-benefit analysis',
    choice4: 'Peer group comparison',

    answer : 3 //<br>  Explanation: Cost-benefit analysis is the legitimate way to justify budget.', The frequency of security breachesmay assist the argument for budget but is not the key tool; it does not address the impact.',Annualized loss expectancy (ALE) does not address the potential benefit of security investment.', Peer group comparison would provide a good estimate for the necessary security budget but itwould not take into account the specific needs of the organization.',

},{
    question : '89 Which of the following situations would MOST inhibit the effective implementation of securitygovernance:',
    choice1: 'The complexity of technology',
    choice2: 'Budgetary constraints',
    choice3: 'Conflicting business priorities',
    choice4: 'High-level sponsorship',

    answer : 4 //<br>  Explanation: The need for senior management involvement and support is a key success factor for theimplementation of appropriate security governance.', Complexity of technology, budgetaryconstraints and conflicting business priorities are realities that should be factored into thegovernance model of the organization, and should not be regarded as inhibitors.',

},{
    question : '90 To achieve effective strategic alignment of security initiatives, it is important that:',
    choice1: 'Steering committee leadership be selected by rotation.',
    choice2: 'Inputs be obtained and consensus achieved between the major organizational units.',
    choice3: 'The business strategy be updated periodically.',
    choice4: 'Procedures and standards be approved by all departmental heads.',

    answer : 2 //<br>  Explanation: It is important to achieve consensus on risks and controls, and obtain inputs from variousorganizational entities since security needs to be aligned to the needs of the organization.', Rotationof steering committee leadership does not help in achieving strategic alignment.', Updatingbusiness strategy does not lead to strategic alignment of security initiatives.', Procedures andstandards need not be approved by all departmental heads

},{question : '91 What would be the MOST significant security risks when using wireless local area network (LAN)technology?',
    choice1: 'Man-in-the-middle attack',
    choice2: 'Spoofing of data packets',
    choice3: 'Rogue access point',
    choice4: 'Session hijacking',

    answer : 3 //<br>  Explanation: A rogue access point masquerades as a legitimate access point The risk is that legitimate usersmay connect through this access point and have their traffic monitorechoice4: 'All other choices are notdependent on the use of a wireless local area network (LAN) technology.',

},{
    question : '92 When developing incident response procedures involving servers hosting critical applications,which of the following should be the FIRST to be notified?',
    choice1: 'Business management',
    choice2: 'Operations manager',
    choice3: 'Information security manager',
    choice4: 'System users',

    answer : 3 //<br>  Explanation: The escalation process in critical situations should involve the information security manager as thefirst contact so that appropriate escalation steps are invoked as necessary.', Choices A, B and Dwould be notified accordingly.',

},{
    question : '93 In implementing information security governance, the information security manager is PRIMARILY responsible for:',
    choice1: 'developing the security strategy.',
    choice2: 'reviewing the security strategy.',
    choice3: 'communicating the security strategy.',
    choice4: 'approving the security strategy',

    answer : 1 //<br>  Explanation: The information security manager is responsible for developing a security strategy based onbusiness objectives with the help of business process owners.', Reviewing the security strategy isthe responsibility of a steering committee.', The information security manager is not necessarilyresponsible for communicating or approving the security strategy.',

},{
    question : '94 An information security strategy document that includes specific links to an organization\'sbusiness activities is PRIMARILY an indicator of:',
    choice1: 'performance measurement.',
    choice2: 'integration.',
    choice3: 'alignment.',
    choice4: 'value delivery.',

    answer : 3 //<br>  Explanation: Strategic alignment of security with business objectives is a key indicator of performancemeasurement.', In guiding a security program, a meaningful performance measurement will alsorely on an understanding of business objectives, which will be an outcome of alignment.', Businesslinkages do not by themselves indicate integration or value delivery.', While alignment is animportant precondition, it is not as important an indicator.',

},{
    question : '95 When an organization is setting up a relationship with a third-party IT service provider, which ofthe following is one of the MOST important topics to include in the contract from a securitystandpoint?',
    choice1: 'Compliance with international security standards.',
    choice2: 'Use of a two-factor authentication system.',
    choice3: 'Existence of an alternate hot site in case of business disruption.',
    choice4: 'Compliance with the organization`\'s information security requirements.',

    answer : 4 //<br>  Explanation: Prom a security standpoint, compliance with the organization's information security requirementsis one of the most important topics that should be included in the contract with third-party serviceprovider.', The scope of implemented controls in any ISO 27001-compliant organization depends onthe security requirements established by each organization.', Requiring compliance only with thissecurity standard does not guarantee that a service provider complies with the organization'ssecurity requirements.', The requirement to use a specific kind of control methodology is not usuallystated in the contract with third- party service providers.',

},{
    question : '96 To justify the need to invest in a forensic analysis tool, an information security manager shouldFIRST:',
    choice1: 'review the functionalities and implementation requirements of the solution.',
    choice2: 'review comparison reports of tool implementation in peer companies.',
    choice3: 'provide examples of situations where such a tool would be useful.',
    choice4: 'substantiate the investment in meeting organizational needs.',

    answer : 4 //<br>  Explanation: Any investment must be reviewed to determine whether it is cost effective and supports theorganizational strategy.', It is important to review the features and functionalities provided by such atool, and to provide examples of situations where the tool would be useful, but that comes aftersubstantiating the investment and return on investment to the organization.',

},{
    question : '97 The MOST useful way to describe the objectives in the information security strategy is through:',
    choice1: 'attributes and characteristics of the \'desired state.',
    choice2: 'overall control objectives of the security program.',
    choice3: 'mapping the IT systems to key business processes.',
    choice4: 'calculation of annual loss expectations.',

    answer : 1 //<br>  Explanation: Security strategy will typically cover a wide variety of issues, processes, technologies andoutcomes that can best be described by a set of characteristics and attributes that are desired.',Control objectives are developed after strategy and policy development.', Mapping IT systems tokey business processes does not address strategy issues.', Calculation of annual loss expectationswould not describe the objectives in the information security strategy.',

},{
    question : '98 In order to highlight to management the importance of network security, the security managershould FIRST:',
    choice1: 'develop a security architecture.',
    choice2: 'install a network intrusion detection system (NIDS) and prepare a list of attacks.',
    choice3: 'develop a network security policy.',
    choice4: 'conduct a risk assessment.',

    answer : 4 //<br>  Explanation: A risk assessment would be most helpful to management in understanding at a very high level thethreats, probabilities and existing controls.', Developing a security architecture, installing a networkintrusion detection system (NIDS) and preparing a list of attacks on the network and developing anetwork security policy would not be as effective in highlighting the importance to managementand would follow only after performing a risk assessment.',

},{
    question : '99 When developing an information security program, what is the MOST useful source of informationfor determining available resources?',
    choice1: 'Proficiency test',
    choice2: 'Job descriptions',
    choice3: 'Organization chart',
    choice4: 'Skills inventory',

    answer : 4 //<br>  Explanation: A skills inventory would help identify- the available resources, any gaps and the trainingrequirements for developing resources.', Proficiency testing is useful but only with regard to specifictechnical skills.', Job descriptions would not be as useful since they may be out of date or notsufficiently detailechoice4: 'An organization chart would not provide the details necessary to determinethe resources required for this activity.',

},{
    question : '100 The MOST important characteristic of good security policies is that they:',
    choice1: 'state expectations of IT management.',
    choice2: 'state only one general security mandate.',
    choice3: 'are aligned with organizational goals.',
    choice4: 'govern the creation of procedures and guidelines.',

    answer : 3 //<br>  Explanation: The most important characteristic of good security policies is that they be aligned withorganizational goals.', Failure to align policies and goals significantly reduces the value provided bythe policies.', Stating expectations of IT management omits addressing overall organizational goalsand objectives.', Stating only one general security mandate is the next best option since policiesshould be clear; otherwise, policies may be confusing and difficult to understanchoice4: 'Governing thecreation of procedures and guidelines is most relevant to information security standards.',

}
]