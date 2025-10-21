let questions = [

{ question : '376 The MOST effective way to ensure network users are aware of their responsibilities to comply withan organization\'s security requirements is:',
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
    question : '379 When configuring a biometric access control system that protects a high-security data center, thesystem\'s sensitivity level should be set:',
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
    question : '384 For virtual private network (VPN) access to the corporate network, the information securitymanager is requiring strong authentication. Which of the following is the strongest method toensure that logging onto the network is secure?',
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
    question : '386Which of the following mechanisms is the MOST secure way to implement a secure wirelessnetwork?',
    choice1 : 'Filter media access control (MAC) addresses',
    choice2 : 'Use a Wi-Fi Protected Access (WPA2) protocol',
    choice3 : 'Use a Wired Equivalent Privacy (WEP) key',
    choice4 : 'Web-based authentication',

    answer : 2 //<br>  Explanation:', WPA2 is currently one of the most secure authentication and encryption protocols for mainstreamwireless products.', MAC address filtering by itself is not a good security mechanism since allowedMAC addresses can be easily sniffed and then spoofed to get into the network.', WEP is no longera secure encryption mechanism for wireless communications.', The WEP key can be easily brokenwithin minutes using widely available software.', And once the WEP key is obtained, allcommunications of every other wireless client are exposechoice4 : 'Finally, a web-based authentication mechanism can be used to prevent unauthorized user access to a network, but it will not solve thewireless network\'s main security issues, such as preventing network sniffing.',

},{ 
    question : '387 Which of the following devices could potentially stop a Structured Query Language (SQL) injectionattack?',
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
