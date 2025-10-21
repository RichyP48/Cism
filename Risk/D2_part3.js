let questions = [
{
    question : '241 When a significant security breach occurs, what should be reported FIRST to seniormanagement?',
    choice1 : ' A summary of the security logs that illustrates the sequence of events',
    choice2 : ' An explanation of the incident and corrective action taken',
    choice3 : ' An analysis of the impact of similar attacks at other organizations',
    choice4 : ' A business case for implementing stronger logical access controls',

    answer : 2 //<br>  Explanation: When reporting an incident to senior management, the initial information to be communicatedshould include an explanation of what happened and how the breach was resolved. A summary ofsecurity logs would be too technical to report to senior management. An analysis of the impact ofsimilar attacks and a business case for improving controls would be desirable; however, these would be communicated later in the process.',

},
{
    question : '242 The PRIMARY reason for initiating a policy exception process is when:',
    choice1 : ' operations are too busy to comply.',
    choice2 : ' the risk is justified by the benefit.',
    choice3 : ' policy compliance would be difficult to enforce.',
    choice4 : ' users may initially be inconvenienced.',

    answer : 2 //<br>  Explanation: Exceptions to policy are warranted in circumstances where compliance may be difficult orimpossible and the risk of noncompliance is outweighed by the benefits. Being busy is not ajustification for policy exceptions, nor is the fact that compliance cannot be enforced. Userinconvenience is not a reason to automatically grant exception to a policy.',

},
{
    question : '243 Which of the following would be the MOST relevant factor when defining the information classification policy?',
    choice1 : ' Quantity of information',
    choice2 : ' Available IT infrastructure',
    choice3 : ' Benchmarking',
    choice4 : ' Requirements of data owners',

    answer : 4 //<br>  Explanation: When defining the information classification policy, the requirements of the data owners need tobe identified The quantity of information, availability of IT infrastructure and benchmarking may bepart of the scheme after the fact and would be less relevant.',

},{question : '244 To determine the selection of controls required to meet business objectives, an information security manager should:',
    choice1 : ' prioritize the use of role-based access controls.',
    choice2 : ' focus on key controls.',
    choice3 : ' restrict controls to only critical applications.',
    choice4 : ' focus on automated controls.',

    answer : 2 //<br>  Explanation: Key controls primarily reduce risk and are most effective for the protection of information assets.',The other choices could be examples of possible key controls.',

},{
    question : '245 The MOST appropriate owner of customer data stored in a central database, used only by anorganization\'s sales department, would be the:',
    choice1 : ' sales department.',
    choice2 : ' database administrator.',
    choice3 : ' chief information officer (CIO).',
    choice4 : ' head of the sales department.',

answer : 4 //<br>  Explanation: The owner of the information asset should be the person with the decision-making power in thedepartment deriving the most benefit from the asset.', In this case, it would be the head of the salesdepartment.', The organizational unit cannot be the owner of the asset because that removespersonal responsibility.', The database administrator is a custodian.', The chief information officer(CIO) would not be an owner of this database because the CTO is less likely to be knowledgeableabout the specific needs of sales operations and security concerns.',

},{
    question : '246 In assessing the degree to which an organization may be affected by new privacy legislation,information security management should FIRST:',
    choice1 : ' develop an operational plan for achieving compliance with the legislation.',
    choice2 : ' identify systems and processes that contain privacy components.',
    choice3 : ' restrict the collection of personal information until compliant.',
    choice4 : ' identify privacy legislation in other countries that may contain similar requirements.',

    answer : 2 //<br>  Explanation: Identifying the relevant systems and processes is the best first step.', Developing an operationalplan for achieving compliance with the legislation is incorrect because it is not the first step.',Restricting the collection of personal information comes later.', Identifying privacy legislation inother countries would not add much value.',

},{
    question : '247 Risk assessment is MOST effective when performed:',
    choice1 : ' at the beginning of security program development.',
    choice2 : ' on a continuous basis.',
    choice3 : ' while developing the business case for the security program.',
    choice4 : ' during the business change process.',

    answer : 2 //<br>  Explanation: Risk assessment needs to be performed on a continuous basis because of organizational andtechnical changes.', Risk assessment must take into account all significant changes in order to beeffective.',

},
{
    question : '248 Which of the following is the MAIN reason for performing risk assessment on a continuous basis?',
    choice1 : ' Justification of the security budget must be continually made.',
    choice2 : ' New vulnerabilities are discovered every day.',
    choice3 : ' The risk environment is constantly changing.',
    choice4 : ' Management needs to be continually informed about emerging risks.',

    answer : 3 //<br>  Explanation: The risk environment is impacted by factors such as changes in technology, and businessstrategy.', These changes introduce new threats and vulnerabilities to the organization.', As a result,risk assessment should be performed continuously.', Justification of a budget should never be themain reason for performing a risk assessment.', New vulnerabilities should be managed through apatch management process.', Informing management about emerging risks is important, but is notthe main driver for determining when a risk assessment should be performed

},{
    question : '249 There is a time lag between the time when a security vulnerability is first published, and the timewhen a patch is delivered. Which of the following should be carried out FIRST to mitigate the riskduring this time period?',
    choice1 : ' Identify the vulnerable systems and apply compensating controls',
    choice2 : ' Minimize the use of vulnerable systems',
    choice3 : ' Communicate the vulnerability to system users',
    choice4 : ' Update the signatures database of the intrusion detection system (IDS)',

    answer : 1 //<br>  Explanation: The best protection is to identify the vulnerable systems and apply compensating controls until apatch is installed.', Minimizing the use of vulnerable systems and communicating the vulnerability tosystem users could be compensating controls but would not be the first course of action.', Choice Ddoes not make clear the timing of when the intrusion detection system (IDS) signature list wouldbe updated to accommodate the vulnerabilities that are not yet publicly known.', Therefore, thisapproach should not always be considered as the first option.',

},{
    question : '250 Which of the following security activities should be implemented in the change managementprocess to identify key vulnerabilities introduced by changes?',
    choice1 : ' Business impact analysis (BIA)',
    choice2 : ' Penetration testing',
    choice3 : ' Audit and review',
    choice4 : ' Threat analysis',

    answer : 2 //<br>  Explanation: Penetration testing focuses on identifying vulnerabilities.', None of the other choices would identifyvulnerabilities introduced by changes.',

},{
    question : '251 Which of the following techniques MOST clearly indicates whether specific risk-reduction controls should be implemented?',
    choice1 : ' Countermeasure cost-benefit analysis',
    choice2 : ' Penetration testing',
    choice3 : ' Frequent risk assessment programs',
    choice4 : ' Annual loss expectancy (ALE) calculation',

    answer : 1 //<br>  Explanation: In a countermeasure cost-benefit analysis, the annual cost of safeguards is compared with theexpected cost of loss.', This can then be used to justify a specific control measure.', Penetrationtesting may indicate the extent of a weakness but, by itself, will not establish the cost/benefit of acontrol.', Frequent risk assessment programs will certainly establish what risk exists but will notdetermine the maximum cost of controls.', Annual loss expectancy (ALE) is a measure which willcontribute to the value of the risk but.', alone, will not justify a control.',

},{
    question : '252 An organization has decided to implement additional security controls to treat the risks of a newprocess.This is an example of:',
    choice1 : ' eliminating the risk.',
    choice2 : ' transferring the risk.',
    choice3 : ' mitigating the risk.',
    choice4 : ' accepting the risk.',

    answer : 3 //<br>  Explanation: Risk can never be eliminated entirely.', Transferring the risk gives it away such as buying insurance so the insurance company can take the risk.', Implementing additional controls is an example ofmitigating risk.', Doing nothing to mitigate the risk would be an example of accepting risk.',

},{
    question : '253 Which of the following roles is PRIMARILY responsible for determining the information classification levels for a given information asset?',
    choice1 : ' Manager',
    choice2 : ' Custodian',
    choice3 : ' User',
    choice4 : ' Owner',

    answer : 4 //<br>  Explanation: Although the information owner may be in a management position and is also considered a user,the information owner role has the responsibility for determining information classification levels.',Management is responsible for higher-level issues such as providing and approving budget,supporting activities, etc.', The information custodian is responsible for day-to-day security taskssuch as protecting information, backing up information, etc.', Users are the lowest level.', They usethe data, but do not classify the data.', The owner classifies the data.',

},{
    question : '254 The PRIMARY reason for assigning classes of sensitivity and criticality to information resources isto provide a basis for:',
    choice1 : ' determining the scope for inclusion in an information security program.',
    choice2 : ' defining the level of access controls.',
    choice3 : ' justifying costs for information resources.',
    choice4 : ' determining the overall budget of an information security program.',

    answer : 2 //<br>  Explanation: The assigned class of sensitivity and criticality of the information resource determines the level ofaccess controls to be put in place.', The assignment of sensitivity and criticality takes place with theinformation assets that have already been included in the information security program and has only an indirect bearing on the costs to be incurred.', The assignment of sensitivity and criticalitycontributes to, but does not decide, the overall budget of the information security program.',

},{
    question : '255 An organization is already certified to an international security standard. Which mechanism wouldBEST help to further align the organization with other data security regulatory requirements as pernew business needs?',
    choice1 : ' Key performance indicators (KPIs)',
    choice2 : ' Business impact analysis (BIA)',
    choice3 : ' Gap analysis',
    choice4 : ' Technical vulnerability assessment',

    answer : 3 //<br>  Explanation: Gap analysis would help identify the actual gaps between the desired state and the currentimplementation of information security management.', BIA is primarily used for business continuityplanning.', Technical vulnerability assessment is used for detailed assessment of technical controls,which would come later in the process and would not provide complete information in order toidentify gaps.',

},{
    question : '256 When performing a qualitative risk analysis, which of the following will BEST produce reliableresults?',
    choice1 : ' Estimated productivity losses',
    choice2 : ' Possible scenarios with threats and impacts',
    choice3 : ' Value of information assets',
    choice4 : ' Vulnerability assessment',

    answer : 2 //<br>  Explanation: Listing all possible scenarios that could occur, along with threats and impacts, will better frame therange of risks and facilitate a more informed discussion and decision.', Estimated productivitylosses, value of information assets and vulnerability assessments would not be sufficient on their own.',
},{
    question : '257 Which of the following is the BEST method to ensure the overall effectiveness of a riskmanagement program?',
    choice1 : ' User assessments of changes',
    choice2 : ' Comparison of the program results with industry standards',
    choice3 : ' Assignment of risk within the organization',
    choice4 : ' Participation by all members of the organization',

    answer : 4 //<br>  Explanation: Effective risk management requires participation, support and acceptance by all applicablemembers of the organization, beginning with the executive levels.', Personnel must understandtheir responsibilities and be trained on how to fulfill their roles.',

},{
    question : '258 The MOST effective use of a risk register is to:',
    choice1 : ' identify risks and assign roles and responsibilities for mitigation.',
    choice2 : ' identify threats and probabilities.',
    choice3 : ' facilitate a thorough review of all IT-related risks on a periodic basis.',
    choice4 : ' record the annualized financial amount of expected losses due to risks.',

    answer : 3 //<br>  Explanation: A risk register is more than a simple list—it should lie used as a tool to ensure comprehensivedocumentation, periodic review and formal update of all risk elements in the enterprise's IT andrelated organization.', Identifying risks and assigning roles and responsibilities for mitigation areelements of the register.', Identifying threats and probabilities are two elements that are defined inthe risk matrix, as differentiated from the broader scope of content in, and purpose for, the riskregister.', While the annualized loss expectancy (ALE) should be included in the register, thisquantification is only a single element in the overall risk analysis program.',

},{
    question : '259 After obtaining commitment from senior management, which of the following should be completedNEXT when establishing an information security program?',
    choice1 : ' Define security metrics',
    choice2 : ' Conduct a risk assessment',
    choice3 : ' Perform a gap analysis',
    choice4 : ' Procure security tools',

    answer : 2 //<br>  Explanation: When establishing an information security program, conducting a risk assessment is key toidentifying the needs of the organization and developing a security strategy.', Defining securitymetrics, performing a gap analysis and procuring security tools are all subsequent considerations.',

},{
    question : '260 Which of the following are the essential ingredients of a business impact analysis (B1A)?',
    choice1 : ' Downtime tolerance, resources and criticality',
    choice2 : ' Cost of business outages in a year as a factor of the security budget',
    choice3 : ' Business continuity testing methodology being deployed',
    choice4 : ' Structure of the crisis management team',

    answer : 1 //<br>  Explanation: The main purpose of a BIA is to measure the downtime tolerance, associated resources andcriticality of a business function.', Options B, C and D are all associated with business continuityplanning, but are not related to the BIA.',

},{
    question : '261 A risk management approach to information protection is:',
choice1 : ' managing risks to an acceptable level, commensurate with goals and objectives.',
choice2 : ' accepting the security posture provided by commercial security products.',
choice3 : ' implementing a training program to educate individuals on information protection and risks.',
choice4 : ' managing risk tools to ensure that they assess all information protection vulnerabilities.',

answer : 1 //<br>  Explanation: Risk management is identifying all risks within an organization, establishing an acceptable level ofrisk and effectively managing risks which may include mitigation or transfer.', Accepting thesecurity- posture provided by commercial security products is an approach that would be limited totechnology components and may not address all business operations of the organization.',Education is a part of the overall risk management process.', Tools may be limited to technologyand would not address non-technology risks.',

},{
    question : '262 Which of the following is the MOST effective way to treat a risk such as a natural disaster that hasa low probability and a high impact level?',
    choice1 : ' Implement countermeasures.',
    choice2 : ' Eliminate the risk.',
    choice3 : ' Transfer the risk.',
    choice4 : ' Accept the risk.',

    answer : 3 //<br>  Explanation: Risks are typically transferred to insurance companies when the probability of an incident is lowbut the impact is high.', Examples include:', hurricanes, tornados and earthquakes.', Implementingcountermeasures may not be the most cost-effective approach to security management.',Eliminating the risk may not be possible.', Accepting the risk would leave the organizationvulnerable to a catastrophic disaster which may cripple or ruin the organization.', It would be morecost effective to pay recurring insurance costs than to be affected by a disaster from which theorganization cannot financially recover.',

},{
    question : '263 To ensure that payroll systems continue on in an event of a hurricane hitting a data center, whatwould be the FIRS T crucial step an information security manager would take in ensuring business continuity planning?',
    choice1 : ' Conducting a qualitative and quantitative risk analysis.',
    choice2 : ' Assigning value to the assets.',
    choice3 : ' Weighing the cost of implementing the plan vs:financial loss.',
    choice4 : ' Conducting a business impact analysis (BIA).',

    answer : 4 //<br>  Explanation: BIA is an essential component of an organization's business continuity plan; it includes anexploratory component to reveal any vulnerabilities and a planning component to developstrategies for minimizing risk.', It is the first crucial step in business continuity planning.', Qualitativeand quantitative risk analysis will have been completed to define the dangers to individuals,businesses and government agencies posed by potential natural and human-caused adverseevents.', Assigning value to assets is part of the BIA process.', Weighing the cost of implementingthe plan vs.', financial loss is another part of the BIA.',

},{
    question : '264 An information security organization should PRIMARILY:',
    choice1 : ' support the business objectives of the company by providing security-related support services.',
    choice2 : ' be responsible for setting up and documenting the information security responsibilities of theinformation security team members.',
    choice3 : ' ensure that the information security policies of the company are in line with global bestpractices and standards.',
    choice4 : ' ensure that the information security expectations are conveyed to employees.',

    answer : 1 //<br>  Explanation: The information security organization is responsible for options B and D within an organization, butthey are not its primary mission.', Reviewing and adopting appropriate standards (option C) is arequirement.', The primary objective of an information security organization is to ensure thatsecurity supports the overall business objectives of the company.',

},{
    question : '265 When implementing security controls, an information security manager must PRIMARILY focuson:',
    choice1 : ' minimizing operational impacts.',
    choice2 : ' eliminating all vulnerabilities.',
    choice3 : ' usage by similar organizations.',
    choice4 : ' certification from a third party.',

    answer : 1 //<br>  Explanation: Security controls must be compatible with business needs.', It is not feasible to eliminate allvulnerabilities.', Usage by similar organizations does not guarantee that controls are adequate.',Certification by a third party is important, but not a primary concern.',

},{
    question : '266 All risk management activities are PRIMARILY designed to reduce impacts to:',
    choice1 : ' a level defined by the security manager.',
    choice2 : ' an acceptable level based on organizational risk tolerance.',
    choice3 : ' a minimum level consistent with regulatory requirements.',
    choice4 : ' the minimum level possible.',

answer : 2 //<br>  Explanation: The aim of risk management is to reduce impacts to an acceptable level.', "Acceptable" or"reasonable" are relative terms that can vary based on environment and circumstances.', Aminimum level that is consistent with regulatory requirements may not be consistent with businessobjectives, and regulators typically do not assign risk levels.', The minimum level possible may notbe aligned with business requirements.',

},{
    question : '267 After assessing and mitigating the risks of a web application, who should decide on theacceptance of residual application risks?',
    choice1 : ' Information security officer',
    choice2 : ' Chief information officer (CIO)',
    choice3 : ' Business owner',
    choice4 : ' Chief executive officer (CEO)',

    answer : 3 //<br>  Explanation: The business owner of the application needs to understand and accept the residual applicationrisks.',

},{
    question : '268 The purpose of a corrective control is to:',
    choice1 : ' reduce adverse events.',
    choice2 : ' indicate compromise.',
    choice3 : ' mitigate impact.',
    choice4 : ' ensure compliance.',

    answer : 3 //<br>  Explanation: Corrective controls serve to reduce or mitigate impacts, such as providing recovery capabilities.',Preventive controls reduce adverse events, such as firewalls.', Compromise can be detected bydetective controls, such as intrusion detection systems (IDSs).', Compliance could be ensured bypreventive controls, such as access controls.',

},{
    question : '269 Which of the following is the MOST important requirement for setting up an information security infrastructure for a new system?',
    choice1 : ' Performing a business impact analysis (BIA)',
    choice2 : ' Considering personal information devices as pan of the security policy',
    choice3 : ' Initiating IT security training and familiarization',
    choice4 : ' Basing the information security infrastructure on risk assessment',

    answer : 4 //<br>  Explanation: The information security infrastructure should be based on risk.', While considering personal information devices as part of the security policy may be a consideration, it is not the mostimportant requirement.', A BIA is typically carried out to prioritize business processes as part of abusiness continuity plan.', Initiating IT security training may not be important for the purpose of theinformation security infrastructure.',

},{
    question : '270 Previously accepted risk should be:',
    choice1 : ' re-assessed periodically since the risk can be escalated to an unacceptable level due to revisedconditions.',
    choice2 : ' accepted permanently since management has already spent resources (time and labor) toconclude that the risk level is acceptable.',
    choice3 : ' avoided next time since risk avoidance provides the best protection to the company.',
    choice4 : ' removed from the risk log once it is accepted.',

    answer : 1 //<br>  Explanation: Acceptance of risk should be regularly reviewed to ensure that the rationale for the initial riskacceptance is still valid within the current business context.', The rationale for initial risk acceptancemay no longer be valid due to change(s) and.', hence, risk cannot be accepted permanently.', Risk isan inherent part of business and it is impractical and costly to eliminate all risk.', Even risks thathave been accepted should be monitored for changing conditions that could alter the originaldecision.',

},{
    question : '271 An information security manager is advised by contacts in law enforcement that there is evidencethat his/ her company is being targeted by a skilled gang of hackers known to use a variety oftechniques, including social engineering and network penetration: The FIRST step that thesecurity manager should take is to:',
    choice1 : ' perform a comprehensive assessment of the organization\'s exposure to the hacker\'s techniques.',
    choice2 : ' initiate awareness training to counter social engineering.',
    choice3 : ' immediately advise senior management of the elevated risk.',
    choice4 : ' increase monitoring activities to provide early detection of intrusion.',

    answer : 3 //<br>  Explanation: Information about possible significant new risks from credible sources should be provided tomanagement along with advice on steps that need to be taken to counter the threat.', The securitymanager should assess the risk, but senior management should be immediately advised.', It maybe prudent to initiate an awareness campaign subsequent to sounding the alarm if awarenesstraining is not current.', Monitoring activities should also be increased.',

},{
    question : '272 Which of the following steps should be performed FIRST in the risk assessment process?',
    choice1 : ' Staff interviews',
    choice2 : ' Threat identification',
    choice3 : ' Asset identification and valuation',
    choice4 : ' Determination of the likelihood of identified risks',

    answer : 3 //<br>  Explanation: The first step in the risk assessment methodology is a system characterization, or identificationand valuation, of all of the enterprise's assets to define the boundaries of the assessment.',Interviewing is a valuable tool to determine qualitative information about an organization'sobjectives and tolerance for risk.', Interviews are used in subsequent steps.', Identification of threatscomes later in the process and should not be performed prior to an inventory since many possiblethreats will not be applicable if there is no asset at risk.', Determination of likelihood comes later inthe risk assessment process.',

},{
    question : '273 Which of the following authentication methods prevents authentication replay?',
    choice1 : ' Password hash implementation',
    choice2 : ' Challenge/response mechanism',
    choice3 : ' Wired Equivalent Privacy (WEP) encryption usage',
    choice4 : ' HTTP Basic Authentication',

    answer : 2 //<br>  Explanation: A challenge response mechanism prevents replay attacks by sending a different randomchallenge in each authentication event.', The response is linked to that challenge.', Therefore,capturing the authentication handshake and replaying it through the network will not work.', Usinghashes by itself will not prevent a replay.', A WEP key will not prevent sniffing (it just takes a fewmore minutes to break the WEP key if the attacker does not already have it) and therefore will notbe able to prevent recording and replaying an authentication handshake.', HTTP BasicAuthentication is clear text and has no mechanisms to prevent replay.',

},{
    question : '274 An organization has a process in place that involves the use of a vendor. A risk assessment was completed during the development of the process. A year after the implementation a monetarydecision has been made to use a different vendor. What, if anything, should occur?',
    choice1 : ' Nothing, since a risk assessment was completed during development.',
    choice2 : ' A vulnerability assessment should be conducted.',
    choice3 : ' A new risk assessment should be performed.',
    choice4 : ' The new vendor\'s SAS 70 type II report should be reviewed.',

    answer : 3 //<br>  Explanation: The risk assessment process is continual and any changes to an established process shouldinclude a new- risk assessment.', While a review of the SAS 70 report and a vulnerabilityassessment may be components of a risk assessment, neither would constitute sufficient duediligence on its own.',

}
]