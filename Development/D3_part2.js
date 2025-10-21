let questions =[
{
    question : '326 Which of the following is the MOST important item to consider when evaluating products tomonitor security across the enterprise?',
    choice1: 'Ease of installation',
    choice2: 'Product documentation',
    choice3: 'Available support',
    choice4: 'System overhead',

    answer: 4 //<br>  Explanation:', Monitoring products can impose a significant impact ON system overhead for servers andnetworks.', Product documentation, telephone support and ease of installation, while all important,would be secondary.',

},{
    question : '327 Which of the following is the MOST important guideline when using software to scan for securityexposures within a corporate network?',
    choice1: 'Never use open source tools',
    choice2: 'Focus only on production servers',
    choice3: 'Follow a linear process for attacks',
    choice4: 'Do not interrupt production processes',

    answer: 4 //<br>  Explanation:', The first rule of scanning for security exposures is to not break anything.', This includes theinterruption of any running processes.', Open source tools are an excellent resource for performingscans.', Scans should focus on both the test and production environments since, if compromised,the test environment could be used as a platform from which to attack production servers.', Finally,the process of scanning for exposures is more of a spiral process than a linear process.',

},{
    question : '328 Which of the following BEST ensures that modifications made to in-house developed businessapplications do not introduce new security exposures?',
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
    question : '332 When a newly installed system for synchronizing passwords across multiple systems and platforms abnormally terminates without warning, which of the following should automatically occurFIRST?',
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
    question : '336 In the process of deploying a new e-mail system, an information security manager would like to ensure the confidentiality of messages while in transit. Which of the following is the MOSTappropriate method to ensure data confidentiality in a new e-mail system implementation?',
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
    question : '344 When a user employs a client-side digital certificate to authenticate to a web server throughSecure Socket Layer (SSI), confidentiality is MOST vulnerable to which of the following?',
    choice1: 'IP spoofing',
    choice2: 'Man-in-the-middle attack',
    choice3: 'Repudiation',
    choice4: 'Trojan',

    answer: 4 //<br>  Explanation:', A Trojan is a program that gives the attacker full control over the infected computer, thus allowingthe attacker to hijack, copy or alter information after authentication by the user.', IP spoofing will notwork because IP is not used as an authentication mechanism.', Man-in-the-middle attacks are notpossible if using SSL with client-side certificates.', Repudiation is unlikely because client-sidecertificates authenticate the user.',

},{
    question : '345 Which of the following is the MOST relevant metric to include in an information security quarterlyreport to the executive committee?',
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

    answer: 2 //<br>  Explanation:', Public key infrastructure (PKI) combines public key encryption with a trusted third party to publishand revoke digital certificates that contain the public key of the sender.', Senders can digitally sign amessage with their private key and attach their digital certificate (provided by the trusted thirdparty).', These characteristics allow senders to provide authentication, integrity validation andnonrepudiation.', Symmetric cryptography provides confidentiality.', Mashing can provide integrityand confidentiality.', Message authentication codes provide integrity.',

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

    answer: 2 //<br>  Explanation:', The balanced business scorecard can track the effectiveness of how an organization executes itinformation security strategy and determine areas of improvement.', Revising the informationsecurity program may be a solution, but is not the best solution to improve alignment of theinformation security objectives.', User awareness is just one of the areas the organization musttrack through the balanced business scorecarchoice4: 'Performing penetration tests does not affectalignment with information security objectives.',

},{
    question : '350 What is the MOST important item to be included in an information security policy?',
    choice1: 'The definition of roles and responsibilities',
    choice2: 'The scope of the security program',
    choice3: 'The key objectives of the security program',
    choice4: 'Reference to procedures and standards of the security program',

    answer: 3 //<br>  Explanation:', Stating the objectives of the security program is the most important element to ensure alignmentwith business goals.', The other choices are part of the security policy, but they are not asimportant.',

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

    answer: 2 //<br>  Explanation:', Percentage of unresolved risk exposures and the number of security incidents identified contributeto the IT risk management process, but the percentage of critical assets with budgeted remedial isthe most indicative metrichoice3: 'Number of risk management action plans is not useful for assessing thequality of the process.',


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
    question : '365 In order to protect a network against unauthorized external connections to corporate systems, theinformation security manager should BEST implement:',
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
    question : '367 Priority should be given to which of the following to ensure effective implementation of informationsecurity governance?',
    choice1: 'Consultation',
    choice2: 'Negotiation',
    choice3: 'Facilitation',
    choice4: 'Planning',

    answer: 4 //<br>  Explanation:', Planning is the key to effective implementation of information security governance.', Consultation,negotiation and facilitation come after planning.',

},{
    question : '368 The MAIN reason for deploying a public key infrastructure (PKI) when implementing an informationsecurity program is to:',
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
    question : '370 Which of the following is the MOST important reason why information security objectives shouldbe defined?',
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
        question : '384 For virtual private network (VPN) access to the corporate network, the information securitymanager is requiring strong authentication. Which of the following is the strongest method toensure that logging on to the network is secure?',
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
