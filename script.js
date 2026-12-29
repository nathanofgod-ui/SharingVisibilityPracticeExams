(() => {

    const DATA = [
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"Universal Containers uses 75,000 distributors that have close to 1 million total users. Distributors need to use the community to see closing opportunities assigned to their distributor for delivery. What license recommendation will meet distributor needs?",
            options:[
                {k:"A", t:"Customer Community"},
                {k:"B", t:"Customer Community Plus"},
                {k:"C", t:"Sales Cloud"},
                {k:"D", t:"Partner Community"}
            ],
            correct:["D"],
            explanation:
`**Why D is right.** The requirement is that external distributor users see opportunities, and the Opportunity object is only available on the partner-style Experience Cloud licenses. Partner Community is built for business-to-business relationships where external users work with sales data such as leads, opportunities and campaigns. It also supports roles and advanced sharing, so each distributor's users can be limited to the opportunities assigned to their own distributor account instead of the whole pipeline.

**Why A is wrong.** Customer Community is a business-to-consumer license for large numbers of external users. It has no access to the Opportunity object and no roles, so it cannot show distributors their closing opportunities.

**Why B is wrong.** Customer Community Plus adds roles, reports, dashboards and advanced sharing on top of Customer Community, but it still does not include the Opportunity object. Better sharing doesn't help when the object itself isn't available to the license.

**Why C is wrong.** Sales Cloud is an internal user license meant for the company's own employees, not a community license. It isn't the right way to give a million external distributor users access through a community, and it would be far more expensive than a community license.`,
            sources:[
                {l:"Experience Cloud User Licenses — Salesforce Help", u:"https://help.salesforce.com/s/articleView?id=users_license_types_communities.htm&language=en_US&type=0"},
                {l:"Salesforce Experience Cloud – Licences Deep Dive — Salesforce Ben", u:"https://www.salesforceben.com/salesforce-experience-cloud-licences/"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:2,
            prompt:"Sales Operations at Universal Containers (UC) has created Public Report and Dashboard folders for sales managers that report to the VP of Sales. Sales Operations currently spends a few hours each month updating users that should have access to edit items in these folders. In which two ways can UC grant access to sales managers to automate access to these Reports and Dashboards folders? (Choose two.)",
            options:[
                {k:"A", t:"Share the folders with the \"VP of Sales\" Role and Subordinates."},
                {k:"B", t:"Share the folders lowest roles in the Role Hierarchy, superiors will get access automatically."},
                {k:"C", t:"Share the folders with the \"Sales Managers\" Public Group."},
                {k:"D", t:"Share the folders with the \"Sales Managers\" Queue."}
            ],
            correct:["A","C"],
            explanation:
`**Why A is right.** Report and dashboard folders can be shared with a role or with a role and its subordinates. Sharing with the "VP of Sales" role and subordinates covers everyone in the branch below the VP, so a manager who is hired, promoted or moved within that branch gets access through their role, with no one editing the folder's sharing. Choose the Editor access level so they can edit the items in the folder.

**Why C is right.** Folders can also be shared with a public group. A "Sales Managers" group is shared with the folders once, and from then on Sales Operations only maintains the group's membership. The group can include roles or roles and subordinates, so its membership can follow the hierarchy too instead of being updated by hand.

**Why B is wrong.** Folder sharing does not roll up the role hierarchy the way record sharing does. Sharing a folder with the lowest roles does not give their superiors access, so the managers above them would still have to be added by hand.

**Why D is wrong.** The options for sharing a folder are users, public groups, roles, and roles and subordinates. Queues aren't among them. Queues are used to own records such as cases and leads, not to control access to folders.`,
            sources:[
                {l:"Analytics Folder Sharing cheat sheet — Salesforce Help", u:"https://resources.docs.salesforce.com/210/latest/en-us/sfdc/pdf/salesforce_analytics_folder_sharing_cheatsheet.pdf"},
                {l:"FolderShare — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_foldershare.htm"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"What advanced tool can Salesforce enable for large-scale role hierarchy realignments?",
            options:[
                {k:"A", t:"Set external Organization-Wide Default to Public Read Only"},
                {k:"B", t:"Granular locking"},
                {k:"C", t:"Partitioning by Divisions"},
                {k:"D", t:"Skinny Table Indexing"}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** By default, Salesforce locks the entire group membership table whenever roles or groups change, to protect data integrity, which makes it impossible to process group changes in several threads. Granular locking lets multiple group maintenance operations run at the same time when the roles or groups involved have no hierarchical or other relationship. During a large realignment this speeds up the work and reduces "could not acquire lock" errors. Moving a role within the hierarchy still blocks almost all other group updates, so those moves need to be planned carefully.

**Why A is wrong.** The external organization-wide default sets the baseline record access for external users. It has nothing to do with how role hierarchy changes are processed, and changing a default is itself something that triggers sharing recalculation.

**Why C is wrong.** Divisions partition the data in very large orgs so that reports, list views and searches only scan a subset of records. They improve query and search performance, not the processing of role and group membership changes.

**Why D is wrong.** Skinny tables and indexes speed up queries and reports on large objects. They don't change how group membership is locked or recalculated when the role hierarchy is realigned.`,
            sources:[
                {l:"Group Membership Locking — Designing Record Access for Enterprise Scale", u:"https://developer.salesforce.com/docs/atlas.en-us.draes.meta/draes/draes_group_membership_locking.htm"},
                {l:"Tools for Large-Scale Realignments — Designing Record Access for Enterprise Scale", u:"https://developer.salesforce.com/docs/platform/draes/guide/draes-tools.html"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"By default, how many roles are created when the first external user is created on a partner account?",
            options:[
                {k:"A", t:"3"},
                {k:"B", t:"2"},
                {k:"C", t:"1"},
                {k:"D", t:"0"}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** The account roles setting for partner accounts is 1 by default. When the first external user is created on a partner account, Salesforce creates that account's role, which with the default setting is a single "Partner User" role, and all the other users added to the same account share it. Roles are created per account and not per user, so a partner account with 50 users still has only one role under the default setting.

**Why A is wrong.** Three is the most you can configure per partner account (Executive, Manager and User). It isn't the default. An admin has to raise the setting under Setup > Digital Experiences > Settings to get a small role hierarchy inside each partner account.

**Why B is wrong.** Two (User and Manager) is also a value an admin can choose, not the default. Keep the default of one unless partners really need to share records up a hierarchy within their own account, since more roles can hurt performance.

**Why D is wrong.** External users on partner accounts do get a role. Salesforce creates the account's role when the first user is created and assigns the new users to it automatically.

**Note.** Raising the setting later doesn't add roles to partner accounts that already exist. Some older study material gives 3 as the default, but Salesforce's current documentation says 1.`,
            sources:[
                {l:"Set Up Account Roles and the Role Hierarchy — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/account_roles_hierarchy"},
                {l:"Create a Partner Portal, Enable Partner Account and Users, and Add Members — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/create_portal_and_users"}
            ]
        },
        {
            topic:"Access to Records",
            select:2,
            prompt:"The Finance team at Universal Containers usually does not need access to Account and Contact records. A finance analyst was temporarily given Opportunity access for a big deal to help with tax calculation. She can now also access Account and Contact records as well. Which two reasons could be causing this issue? (Choose two.)",
            options:[
                {k:"A", t:"Contact records can be accessed due to implicit sharing from Account."},
                {k:"B", t:"Account records can be accessed due to role hierarchy."},
                {k:"C", t:"Account records can be accessed due to implicit sharing from Opportunity."},
                {k:"D", t:"Contact records can be accessed due to implicit sharing from Opportunity."}
            ],
            correct:["A","C"],
            explanation:
`**Why C is right.** Salesforce builds in implicit sharing. Parent implicit sharing gives read-only access to the parent account to any user who has access to one of its child opportunities, cases or contacts. Once the analyst was given access to the opportunity, the system automatically gave her read access to the opportunity's account. Nobody shared the account with her directly.

**Why A is right.** The access to the account then carries on to the account's contacts. When contact sharing is controlled by the parent account, being able to read the account is what lets a user read its contacts. So the contacts become visible through the account access she gained, not through any sharing set up on the contacts. This is why a request for "just opportunity access" quickly spreads to the account and its contacts.

**Why B is wrong.** Role hierarchy gives users access to records owned by users below them in the hierarchy. The scenario says she was given opportunity access, and nothing says her role was changed or that she sits above the account owners, so the hierarchy doesn't explain it.

**Why D is wrong.** Implicit sharing from an opportunity only reaches the parent account, as read-only access. It doesn't go from the opportunity straight to the contacts. Contacts become visible only through the account.`,
            sources:[
                {l:"Implicit Sharing — Designing Record Access for Enterprise Scale", u:"https://developer.salesforce.com/docs/platform/draes/guide/draes-object-relationships-implicit-sharing.html"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"Universal Containers keeps product brochures in Salesforce as files. Sarah shares a public link to a product brochure with potential customers during a meeting. She wants to ensure they do not have access to the file after the meeting. How should Sarah accomplish this?",
            options:[
                {k:"A", t:"Delete the public link."},
                {k:"B", t:"Move the file to another folder."},
                {k:"C", t:"Delete the file."},
                {k:"D", t:"Rename the file."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** A public link is a separate, encrypted URL that gives anyone who has it access to the file. Deleting the link (in Lightning Experience, open the file's Public Link and click the trash can) means it no longer provides access to the file, so the potential customers lose access. The brochure itself stays in Salesforce, and Sarah can create a new link for the next meeting.

**Why B is wrong.** The public link points to the file itself, not to where it's stored. Moving the file to another folder or library doesn't change the link, so the customers could still open it.

**Why C is wrong.** Deleting the file would also stop the link from working, but it removes the brochure from Salesforce, which UC uses and wants to keep. It's a heavy-handed fix when deleting the link does the same job and keeps the file.

**Why D is wrong.** Renaming the file only changes its title. The public link is unaffected, and the customers would still have access.`,
            sources:[
                {l:"Share Files Via Link — Salesforce Help", u:"https://help.salesforce.com/s/articleView?language=en_US&id=experience.collab_files_sharing_via_link.htm&type=5"},
                {l:"Delete a File — Salesforce Help", u:"https://help.salesforce.com/s/articleView?id=sf.collab_files_deleting.htm&language=en_US"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers' organization wide-defaults model is private for the Account object. A sales representative user has Create/Edit access to opportunity records. Which level of access will the sales rep have to the related account record?",
            options:[
                {k:"A", t:"Read/Create/Edit access"},
                {k:"B", t:"No access"},
                {k:"C", t:"Read/Create access"},
                {k:"D", t:"Read-only access"}
            ],
            correct:["D"],
            explanation:
`**Why D is right.** Salesforce has built-in implicit sharing. Parent implicit sharing gives read-only access to the parent account to any user who has access to one of its child opportunities, cases or contacts. Even though the Account default is Private and the rep doesn't own the account, having access to the opportunity gives her read-only access to its account. Her Create/Edit access on the opportunity doesn't carry over to the account.

**Why A is wrong.** Edit access to the account would have to come from somewhere else: owning the account, a role above the owner, an account sharing rule, an account team, or manual sharing. Access to a child opportunity gives none of these.

**Why B is wrong.** With a Private default and no other sharing, she would have no access to the account. But the implicit parent share created by her opportunity access gives her read access to it.

**Why C is wrong.** Sharing grants Read Only or Read/Write (and Full Access for some objects). "Read/Create" isn't a sharing access level. The ability to create records comes from object permissions on the profile or permission sets, not from sharing.`,
            sources:[
                {l:"Implicit Sharing — Designing Record Access for Enterprise Scale", u:"https://developer.salesforce.com/docs/platform/draes/guide/draes-object-relationships-implicit-sharing.html"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:2,
            prompt:"The Corporate Identity and Access Team needs to audit User Setup in the Salesforce Org. What two permissions should be granted to this team so they can perform their audit? (Choose two.)",
            options:[
                {k:"A", t:"View All Users"},
                {k:"B", t:"View Setup and Configuration"},
                {k:"C", t:"View permission on the User object"},
                {k:"D", t:"View All Data"}
            ],
            correct:["A","B"],
            explanation:
`**Why A is right.** To audit user setup, the team has to be able to see every user record. When user visibility is restricted by User Sharing (for example the organization-wide default for users is Private), people can only see themselves and their subordinates. The "View All Users" permission gives Read access to all user records regardless of the sharing settings, without making the auditors administrators.

**Why B is right.** The user setup pages (users, profiles, permission sets, roles and so on) live in Setup. "View Setup and Configuration" lets someone open the Setup menu and the administrative settings pages and see how things are configured, without being able to change them. That is exactly what an auditor needs. It is also the permission required to view the Setup Audit Trail, which logs recent setup changes (who changed what and when), including changes to users, roles and permission sets.

**Why C is wrong.** Visibility of user records isn't granted through a regular object permission on the User object. It is controlled by User Sharing, and "View All Users" is the permission that opens up that visibility.

**Why D is wrong.** "View All Data" gives Read access to every record of every object in the org. That is far more than an audit of user setup requires and goes against least privilege, and it doesn't give them access to the Setup pages anyway.`,
            sources:[
                {l:"Understanding User Sharing — Salesforce tip sheet", u:"https://resources.docs.salesforce.com/242/latest/en-us/sfdc/pdf/salesforce_sharing_users_tipsheet.pdf"},
                {l:"User Profile permission descriptions — Salesforce Help", u:"https://help.salesforce.com/apex/HTViewSolution?id=000198725"},
                {l:"Monitor Setup Changes with Setup Audit Trail — Salesforce Help", u:"https://help.salesforce.com/s/articleView?id=sf.admin_monitorsetup.htm&type=5"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers (UC) is implementing Sales Cloud. During the last quarter of the financial year, sales agents help each other close deals. They requested a solution in Salesforce to allow them to specify an assistant agent on the opportunity record. When the sales agent changes the assistant field, the system should automatically remove access from the previous assistant and grant access to the new assistant. What is the optimum solution to meet the requirements?",
            options:[
                {k:"A", t:"Use Opportunity Team and create an assistant field, use Apex to share Opportunities with the Assistant Agent."},
                {k:"B", t:"Use Apex Sharing to share and unshare opportunities with the Assistant Agent."},
                {k:"C", t:"Use Sharing Rule to share Opportunities with the Assistant Agent."},
                {k:"D", t:"Use Share group to share Opportunities with the Assistant Agent."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** The person who needs access is chosen record by record, in a user field on the opportunity, and it changes during the quarter. Declarative tools can't follow a user field like that, so the access has to be maintained programmatically. Apex managed sharing is built for this: a trigger (or flow-invoked Apex) on the opportunity creates a share record for the new assistant and deletes the one for the previous assistant whenever the field changes. Salesforce's own example does the same thing, granting access to the users named in lookup fields (a hiring manager and a recruiter) on the record.

**Why A is wrong.** Opportunity Team members are added and removed by people, and the team doesn't read a custom assistant field. Apex would still be needed to keep the share records in sync, so the team and the extra field add complexity without solving the problem.

**Why C is wrong.** A sharing rule grants access to a public group, role or territory, based on record ownership or field criteria. It can't share a record with whichever individual user is named in a field on that record, and it won't automatically revoke access when that user is replaced.

**Why D is wrong.** There is no "share group" feature that grants record access based on a field value. Groups are static collections of users and still need something else to decide who gets access to which opportunity.`,
            sources:[
                {l:"Sharing a Record Using Apex — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_creating_with_apex.htm"},
                {l:"Understanding Sharing — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers (UC) has a partner community for its 200 distributors. UC customer accounts are assigned an individual distributor. The organization-wide default setting for the custom Delivery object is private. How can an architect advise UC to grant all users at a distributor access to delivery records for all customers assigned to a particular distributor?",
            options:[
                {k:"A", t:"Create a criteria-based Sharing Rule that shares delivery records matching a distributor to the Distributor role in the role hierarchy."},
                {k:"B", t:"Create a criteria-based Sharing Rule that shares delivery records matching the Distributor to users of a Public Group created for the distributor."},
                {k:"C", t:"Give ownership of the delivery record to a distributor user."},
                {k:"D", t:"Create a Sharing Set for the Distributor Profile to grant access to the Delivery Object."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Partner Community users have roles. When the first partner user is created on a partner account, Salesforce automatically creates a portal role for that account, and every user at that distributor sits in it. A criteria-based sharing rule can match each delivery record to its distributor (the distributor value on the record) and share it with that distributor's role, so every user at the distributor gets access. Sharing rules work the same way for external users as for internal ones, and criteria-based rules don't depend on who owns the record.

**Why B is wrong.** A public group per distributor would mean building and maintaining 200 groups and keeping each one's membership current as partner users join and leave. The distributor's role already contains exactly those users, so the groups add upkeep for nothing.

**Why C is wrong.** A record has a single owner. Making one distributor user the owner doesn't give the other users at that distributor access, and ownership has to be maintained on every record.

**Why D is wrong.** Sharing sets are built for high-volume users (Customer Community and similar licenses), which don't have roles and so don't use the role-based sharing model. Partner Community users have roles, so they are handled with sharing rules instead.`,
            sources:[
                {l:"Use Sharing Rules for External Users — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/sharing_rules"},
                {l:"Use Site-Specific Sharing (sharing sets) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/external_user_sharing"},
                {l:"Platform Sharing Architecture — Salesforce Architects", u:"https://architect.salesforce.com/fundamentals/platform-sharing-architecture"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"The architect has a requirement to create a criteria-based sharing rule based on the customer Social Security number. However, when setting up the rule in Contact Sharing, the field is not shown on the list of available fields. What might cause this?",
            options:[
                {k:"A", t:"Text Fields with Validation Rules are not available for Sharing Rules."},
                {k:"B", t:"The Architect's Profile does not have Field Level Security (FLS) for this field."},
                {k:"C", t:"The Field has been configured for encryption."},
                {k:"D", t:"The Architect does not have the permission to Compliance Fields."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** Encrypted fields can't be used in criteria-based sharing rules. Salesforce states that currently or previously encrypted custom fields can't be used in criteria-based sharing rules (or in custom formula fields). A Social Security number is exactly the kind of field an organization encrypts, and once it is encrypted it no longer appears among the fields you can pick when you build the rule.

**Why A is wrong.** Validation rules don't affect whether a field can be used as sharing rule criteria. Text fields are supported in criteria-based sharing rules, whether or not they have validation rules.

**Why B is wrong.** The limitation comes from the field itself being encrypted, not from the architect's personal field-level security. Giving the architect more access to the field would not make an encrypted field eligible as sharing rule criteria.

**Why D is wrong.** The reason the field is missing is a platform restriction on encrypted fields, not a user permission. "Permission to Compliance Fields" is not the setting that decides which fields a criteria-based sharing rule can use.`,
            sources:[
                {l:"Which Fields Can I Encrypt? — Shield Platform Encryption, Salesforce Security Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.204.0.securityImplGuide.meta/securityImplGuide/security_pe_overview_fields.htm"},
                {l:"Criteria-Based Sharing Rules — Salesforce Security Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.216.0.securityImplGuide.meta/securityImplGuide/security_sharing_cbs_about.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"What should a Salesforce architect recommend to make sure that users that gained access to a custom object record through Apex managed sharing do not lose access to it when its owner is changed?",
            options:[
                {k:"A", t:"Use \"With Sharing\" Keyword to make sure record visibility will be considered."},
                {k:"B", t:"Create a specific Apex Sharing Reason for the custom Object."},
                {k:"C", t:"Create a new record in -Share Object with RowCause \"Manual\"."},
                {k:"D", t:"Use \"runAs\" system method in Apex Classes to enforce visibility."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Apex managed sharing requires an Apex sharing reason: the share record is created with a custom row cause that the developer defines on the custom object. Share records that carry an Apex sharing reason are kept when the record owner changes or is deactivated, which is what the requirement asks for. Sharing reasons can be created in the UI for custom objects, so this fits a custom object.

**Why A is wrong.** The "with sharing" keyword only makes a class enforce the sharing rules of the current user when it runs. It doesn't create share records and doesn't protect existing ones from being removed when the owner changes.

**Why C is wrong.** A share record with the row cause "Manual" is user managed (manual) sharing, not Apex managed sharing. Manual shares are deleted automatically when the record owner changes, so the users would lose access, which is exactly the problem to avoid.

**Why D is wrong.** The runAs method is for test methods. It lets a test run code as a given user so that user's sharing and permissions are enforced during the test. It has no effect on production sharing records or on what happens when an owner changes.`,
            sources:[
                {l:"Sharing a Record Using Apex — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_creating_with_apex.htm"},
                {l:"Understanding Sharing — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"},
                {l:"Enforce Sharing Rules — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/pages/apex_security_sharing_rules.htm"},
                {l:"Using the runAs Method — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/pages/apex_testing_tools_runas.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"The sales managers at Universal Containers (UC) requested their teams to define each user's role on their accounts in order to provide an easy way to establish accountability and collaboration. Sales managers also requested that sales associates should only get the following permissions: Read access to the accounts. Read access to cases related to the accounts. No access to deals related to the accounts. The sales associates may be granted access to opportunities when needed. Assuming the overall sharing model of the organization is private and no sharing rules are configured on the account object. How can an Architect achieve these requirements?",
            options:[
                {k:"A", t:"Use Account Teams to define access to Accounts as well as Opportunities and Cases related to Accounts."},
                {k:"B", t:"Use Account Teams, Opportunity Teams, and Case Teams."},
                {k:"C", t:"Use Account Teams and use Sharing Rules to share Cases with Sales Associates. No change required to the Opportunity Object."},
                {k:"D", t:"Use Account Teams, Case Teams. No configuration required for the Opportunity Object."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** An Account Team lets each team member have a defined role on the account, which meets the accountability requirement. The same team also sets the member's level of access to the account and to related records such as opportunities and cases. So one Account Team can give sales associates Read on the account, Read on its cases and no access to its opportunities, and the opportunity access can be raised later for a particular associate when it is needed. Everything is managed in one place.

**Why B is wrong.** Opportunity Teams and Case Teams work record by record. Adding them means people have to build a team on every opportunity and every case, when the Account Team already controls access to those related records for the whole account.

**Why C is wrong.** The sharing rules aren't needed. The Account Team already provides the Read access to cases, and a sharing rule gives access by role or group instead of by each person's role on a specific account. Leaving the Opportunity object unchanged also gives no simple way to open opportunities to an associate when needed.

**Why D is wrong.** Case Teams are built per case, so they would have to be added to every case, when the Account Team can already set the case access for the account. Not configuring anything for opportunities also leaves no easy way to grant an associate access to the opportunities of an account when needed.`,
            sources:[
                {l:"Sell as a Team (Account Teams) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/sales-team-collaboration/sell-as-a-team"},
                {l:"AccountTeamMember — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.218.0.api.meta/api/sforce_api_objects_accountteammember.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers (UC) has implemented Customer Community with Customer Community Plus Licenses for its distributors. Some distributors requested granting specific community users (agents) to view cases submitted by other agents of the same distributor. Which feature only supports these requirements?",
            options:[
                {k:"A", t:"Permission Set to grant Community Admin Permission"},
                {k:"B", t:"Delegate External User"},
                {k:"C", t:"Partner Community Admin"},
                {k:"D", t:"Partner Super User"}
            ],
            correct:["D"],
            explanation:
`**Why D is right.** Super user access is the feature built for this. It lets specific users in an account see records owned by other community users of the same account (cases, opportunities, leads and custom objects), including users in lower roles, without opening those records to everyone. It is available for Partner Community and Customer Community Plus licenses. For Customer Community Plus users it is given through the "Portal Super User" permission (for example in a permission set), so only the chosen agents get the wider visibility.

**Why A is wrong.** A community admin permission is about administering the community itself, not about seeing other users' cases. It is far broader than what the distributors asked for.

**Why B is wrong.** Delegated external user administration lets a designated user manage other external users of the account (for example creating users or resetting passwords). It is about administering users, not about record access.

**Why C is wrong.** "Partner Community Admin" is not a standard Salesforce feature for sharing records.`,
            sources:[
                {l:"Sharing within Salesforce communities (partner and customer super user access)", u:"https://ibooks.qq.com/read/1036698362/44"},
                {l:"Delegated External User Administration — Salesforce Help", u:"https://help.salesforce.com/HTViewHelpDoc?id=networks_DPUA.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:2,
            prompt:"Universal Containers (UC) uses a custom Lightning component with an Apex class to display shipment information (custom object, private OWD). UC sales managers are complaining about two important points: Shipment records that belong to their teams can be seen by other users. Shipment amount should be visible only by managers, but sales reps are able to view it. Which two features did the development team miss that is causing the problems? (Choose two.)",
            options:[
                {k:"A", t:"Use isSearchable keyword in Apex classes to assure record visibility."},
                {k:"B", t:"Use With Sharing keyword in Apex classes to enforce sharing rules evaluation."},
                {k:"C", t:"Use runAs in test class to enforce user permissions and field-level permissions."},
                {k:"D", t:"Use isAccessible() method in Apex classes to check field accessibility."}
            ],
            correct:["B","D"],
            explanation:
`**Why B is right.** Apex normally runs in system context, so the current user's sharing rules aren't applied unless the class asks for them. Declaring the class with the "with sharing" keyword makes it enforce record-level security, so users only get the shipment records they are allowed to see. That fixes the first complaint, records of a team being visible to other users, even though the object's organization-wide default is private.

**Why D is right.** Lightning components don't enforce field-level security on their own, and the "with sharing" keyword doesn't enforce it either. The Apex class has to check field accessibility itself, for example with the isAccessible() method on the field's describe result, before returning the shipment amount. With that check and the right field-level security on the field, sales reps no longer get the amount and only managers do. That fixes the second complaint.

**Why A is wrong.** isSearchable is a describe method that tells you whether an object can be searched by the current user. It isn't a keyword, and it doesn't control which records or fields a user can see.

**Why C is wrong.** The runAs method can only be used in test methods, to run a test as a given user. It doesn't enforce permissions in the production code, which is where the problem is.`,
            sources:[
                {l:"Securing Data in Apex Controllers — Lightning Aura Components Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.214.0.lightning.meta/lightning/apex_crud_fls.htm"},
                {l:"Secure Apex Classes — Lightning Web Components Developer Guide", u:"https://developer.salesforce.com/docs/platform/lwc/guide/apex-security"},
                {l:"Using the runAs Method — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/pages/apex_testing_tools_runas.htm"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"Universal Containers (UC) is a non-profit organization and has over 20,000,000 members (donors). The company decided to assign those accounts to Donations Reps based on their regions. Donations Reps ended up owning over 50,000 donors each. The donation reps started to see significant degradation of the system performance. What could be the reason for this problem?",
            options:[
                {k:"A", t:"The Donations Reps access to the assigned accounts."},
                {k:"B", t:"The Account (donor) object OWD is Private."},
                {k:"C", t:"There is an Account ownership data skew problem."},
                {k:"D", t:"Salesforce sharing recalculation kicked off."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** Ownership data skew is when a single user owns more than 10,000 records of an object. Each Donations Rep owns over 50,000 accounts, five times that threshold. When that much data is concentrated in one owner, any change that affects sharing (a record changing owner, the user moving in the role hierarchy, a change to a group or sharing rule involved) forces Salesforce to adjust a very large number of entries in the sharing tables. That is slow and shows up as degraded performance. Spreading the accounts across more owners, or giving the heavy owners no role (or a role at the top of the hierarchy), reduces the problem.

**Why A is wrong.** Owning records and having access to them is how the model is supposed to work. The problem is how much data a single owner holds, not the fact that the reps have access to their assigned accounts.

**Why B is wrong.** A Private default is a normal setting and not the root cause. The slowdown comes from the concentration of ownership. With the same ownership pattern, it is the heavy sharing maintenance that hurts.

**Why D is wrong.** A sharing recalculation is a consequence, not the underlying cause. Ownership skew is what makes those recalculations long-running and costly.`,
            sources:[
                {l:"Ownership Data Skew — Designing Record Access for Enterprise Scale", u:"https://developer.salesforce.com/docs/atlas.en-us.draes.meta/draes/draes_group_membership_data_skew.htm"},
                {l:"Architect Salesforce Record Ownership Skew for Peak Performance — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/2012/06/architect-salesforce-record-ownership-skew-for-peak-performance-in-large-data-volume-environments"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"What vulnerability can exist when controllers use dynamic rather than static queries and bind variables?",
            options:[
                {k:"A", t:"Buffer Overflow Attacks"},
                {k:"B", t:"Record Access Override"},
                {k:"C", t:"SOQL Injection"},
                {k:"D", t:"Cross-site scripting"}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** SOQL injection takes user-supplied input and uses it to build a dynamic SOQL query. If the input isn't validated, it can contain SOQL that changes the query and makes the application do something the developer never intended, such as returning records or fields the user shouldn't see. Because Apex queries run in system mode, an injection can effectively bypass the user's CRUD and field-level security. Static queries with bind variables avoid the problem, because user input is treated only as a value and can't change the structure of the query. If dynamic SOQL can't be avoided, the input has to be sanitized, for example with escapeSingleQuotes.

**Why A is wrong.** A buffer overflow comes from writing beyond a memory buffer, which has nothing to do with how a query is built from user input.

**Why B is wrong.** "Record Access Override" is not a recognized vulnerability tied to dynamic queries.

**Why D is wrong.** Cross-site scripting is about untrusted input being rendered in a page and run as script in the user's browser. It is a different attack, with different defenses, from altering a query.`,
            sources:[
                {l:"SOQL Injection — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexref/pages_security_tips_soql_injection.htm"},
                {l:"SOQL Injection Due to Insecure Database Query Construction — Packaging Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/secure_code_violation_soql_injection.htm"},
                {l:"SQL Injection — Secure Coding Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.258.0.secure_coding_guide.meta/secure_coding_guide/secure_coding_sql_injection.htm"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:2,
            prompt:"Universal Containers has a large network of partners, who each have seasonal workers that need short-term access to the community. How might the Architect design the solution to federate user setup to the Partners? (Choose two.)",
            options:[
                {k:"A", t:"Assign delegated external administrators at each partner."},
                {k:"B", t:"Grant the Modify Users permission to the partner managers."},
                {k:"C", t:"Create a permission set giving Read/Write to the User object to partner manager."},
                {k:"D", t:"Allow external users to self register."}
            ],
            correct:["A","D"],
            explanation:
`**Why A is right.** Delegated external user administration lets a designated user at each partner manage the external users of their own account. The administrator can only manage users under the same account and with the profiles the admin chose to delegate, so the partner can enable or disable users and reset passwords itself without anyone at UC being involved. That moves the setup of seasonal workers to the partners.

**Why D is right.** With self-registration, the seasonal workers can sign up on the community themselves, and Salesforce creates the user and contact from what they enter. UC and the partner don't have to create each short-term user by hand. Use a custom profile for this, because standard external profiles are not recommended for self-registration.

**Why B is wrong.** The Modify Users permission is a broad user administration permission. It isn't how user setup is delegated to external partners, and it doesn't limit a partner manager to the users of their own partner account.

**Why C is wrong.** Read/Write access to the User object is an object permission. It doesn't give partner managers a controlled way to create and manage the users of their own account, and it isn't the feature built for delegating user setup.`,
            sources:[
                {l:"Delegated External User Administration — Salesforce Help", u:"https://help.salesforce.com/HTViewHelpDoc?id=networks_DPUA.htm"},
                {l:"Create a Self-Registration Page — Trailhead", u:"https://trailhead.salesforce.com/identity_external/identity_external_registration"},
                {l:"Set Up the Community (self-registration and standard external profiles) — Trailhead", u:"https://trailhead.salesforce.com/es/content/learn/projects/create-a-partner-community/setup-the-community"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers (UC) has Affiliates who sell containers in countries where UC does not have a local office. UC has leveraged the Partner Community to manage the sales cycle. One of their affiliates has exponentially grown in the last years and restructured its internal sales team with the following structure: Sales VP –> Director of Sales –> Sales Manager –> Sales Reps. UC would like to have the ability to open up access to the sales opportunities according to the above structure. What is the main problem a Salesforce Architect will face to provide a solution?",
            options:[
                {k:"A", t:"Partner User Roles are limited to three levels."},
                {k:"B", t:"Partner Community does not support Role Hierarchy."},
                {k:"C", t:"Super User does not work in Partner Community."},
                {k:"D", t:"The Channel manager Role cannot be shared with Partner Community."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The affiliate's structure has four levels (Sales VP, Director of Sales, Sales Manager, Sales Reps), and sharing opportunities up that structure would normally be done with a role hierarchy. A partner account can have at most three account roles (for example Executive, Manager and User). So four levels can't be represented, and that is the main problem the architect runs into. Options to work around it are to collapse the structure into three levels or to use other sharing tools, such as super user access or sharing rules, for the extra level.

**Why B is wrong.** Partner Community does support a role hierarchy. Partner users get roles per partner account, and managers above users in that hierarchy can see the records of the users below them. What is limited is the depth, not the existence of the feature.

**Why C is wrong.** Super user access does work in Partner Community. It is available for Partner Community and Customer Community Plus licenses, so it is one possible way to give specific people wider access.

**Why D is wrong.** The channel account manager role is not a barrier. An internal channel manager sits above the partner account roles in the org's role hierarchy and owns the partner accounts, and that is how the internal hierarchy gets access to the partner users' records.`,
            sources:[
                {l:"Set Up Account Roles and the Role Hierarchy — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/account_roles_hierarchy"},
                {l:"Sharing within Salesforce communities (partner roles and super user access)", u:"https://ibooks.qq.com/read/1036698362/44"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"Universal Containers (UC) has a custom Apex class that enforces a business process and updates opportunities. UC has noticed that fields with field-level security permission of read only on certain users' profiles are being updates by this class. How should the architect fix this problem?",
            options:[
                {k:"A", t:"Use the WITH SECURITY_ENFORCED keyword in the SOQL statement."},
                {k:"B", t:"Put the code in an inner class that uses the With Sharing keyword."},
                {k:"C", t:"Use the ISUpdatetable() Apex method to test each field prior to allowing update."},
                {k:"D", t:"Add With Sharing keyword to the class."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** Apex generally runs in system context, so the current user's field-level security isn't applied to an update unless the code checks it. The isUpdateable() method on a field's describe result tells you whether the current user can update that field. Testing each field with it before the update means a field that is read-only for that user's profile isn't changed by the class. (The stripInaccessible method is another way to remove such fields before a DML operation.)

**Why A is wrong.** WITH SECURITY_ENFORCED is a clause for SOQL SELECT queries. It checks that the user can read the fields being queried. It does nothing about whether the user is allowed to update a field, which is the problem here.

**Why B is wrong.** The "with sharing" keyword enforces record-level sharing rules. It does not enforce object-level or field-level permissions, whether it is on an inner class or on the outer one.

**Why D is wrong.** For the same reason as B: "with sharing" controls which records the code can see, not which fields it can update.`,
            sources:[
                {l:"Enforce Security with Field and SObject Describe Methods — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_field_object_describe.htm"},
                {l:"Enforcing Object and Field Permissions — Apex Reference Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.246.0.apexcode.meta/apexref/apex_classes_perms_enforcing.htm"},
                {l:"Learn MOAR in Spring '20: Field-Level Security in Apex — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/2020/01/learn-moar-in-spring-20-with-field-level-security-in-apex"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"A healthcare organization wants to prevent duplicate patient intake records and ensure that only the record owner can edit or transfer ownership of their patients. Which Organization‑Wide Default (OWD) setting should be recommended to satisfy both requirements?",
            options:[
                {k:"A", t:"Public Read-Only OWD on the Patient Object."},
                {k:"B", t:"Private OWD on the Patient Object."},
                {k:"C", t:"Public Read-Only with Transfer OWD on the Patient Object."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Public Read Only lets every user view and report on patient records they don't own, so intake staff can look up a patient before creating a new record, which is what prevents duplicates. Editing stays with the record owner, users above the owner in the role hierarchy, and anyone you deliberately give more access to (a sharing rule or manual share can add Read/Write, and the Modify All permissions override sharing). Transferring ownership needs Full Access, which only the owner and users above the owner in the hierarchy hold, so an ordinary user with Public Read Only access can neither edit nor transfer someone else's patient. Public Read Only is the standard setting for "everyone can see it, only the owner can change it." Trailhead's definition says the same: all users can view and report on records, but only the owner and users above the owner in the hierarchy can edit them.

**Why B is wrong.** Private hides every patient record owned by someone else. A user creating a new intake can't see whether the patient already exists, so duplicates become more likely, not less. Private would satisfy the edit and transfer requirement but fails the duplicate-prevention requirement.

**Why C is wrong.** "Public Read-Only with Transfer" is not an OWD value. The nearest option, Public Read/Write/Transfer, is available only for the lead and case objects, not for a custom Patient object. It would also let every user edit and transfer every record, which is the opposite of the requirement. Custom objects offer only Private, Public Read Only, and Public Read/Write.`,
            sources:[
                {l:"Tips and Hints for Sharing Data — Salesforce Sharing Cheat Sheet (read access for all, editing restricted to owner = Public Read Only)", u:"https://developer.salesforce.com/docs/atlas.en-us.212.0.salesforce_sharing_cheatsheet.meta/salesforce_sharing_cheatsheet/sharing_cheatsheet.htm"},
                {l:"Organization-Wide Defaults (Public Read/Write/Transfer is available only for lead and case) — CFPB Salesforce docs", u:"https://github.com/cfpb/salesforce-docs/blob/master/_pages/Record-Level-Sharing.md"},
                {l:"Control Access to Records — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"},
                {l:"Understanding Sharing (owner Full Access, role hierarchy, Read/Write vs Full Access) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"A sales representative uploaded a confidential price list to their personal library in Salesforce Files. A colleague needs to view the file but cannot see it. By default, which users can access a file stored in a user's private library?",
            options:[
                {k:"A", t:"Only the user who uploaded the file."},
                {k:"B", t:"The file Owner and any User with the View All Data permission."},
                {k:"C", t:"The file Owner and all users above them in the role hierarchy."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Uploading a file in Files home, or publishing it to your private library, makes the file private: it hasn't been shared with anyone besides the owner. Salesforce's "Who Can See My File?" help page states that when a file is in a private library, only the file owner has access to it. The colleague can't see the price list until the sales rep shares it, for example with that person, a group, a shared library, or a record.

**Why B is wrong.** Normally, users with View All Data can view and preview files they don't own, and users with Modify All Data have built-in access to files they don't own. The same help page makes an explicit exception for private libraries: those admin permissions don't reach a file there, and only the owner keeps access.

**Why C is wrong.** Salesforce Files don't use the role hierarchy. File access comes from how the file is shared (with people, groups, libraries, or records), so being above the owner in the hierarchy gives no access to a file in their private library.`,
            sources:[
                {l:"Who Can See My File? (Private: if the file is in a private library, only the file owner has access) — Salesforce Help", u:"https://help.salesforce.com/s/articleView?language=en_US&id=sf.collab_files_settings_perms.htm&type=5"},
                {l:"Users Files, General (a file uploaded to Files home is private and available only to the file owner) — Connect REST API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.258.0.chatterapi.meta/chatterapi/connect_resources_users_files_general.htm"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"A company has already enabled Shield Platform Encryption. After a security audit, three new fields on the Supplier__c object—Tax_ID__c, Bank_Account__c, and Certification_Level__c—must be encrypted. What is the correct procedure for the architect to implement this?",
            options:[
                {k:"A", t:"Add the fields to the Encryption Policy; Salesforce automatically encrypts existing and new data in the background and sends an email when complete."},
                {k:"B", t:"Use the Classic Encryption wizard to encrypt each field individually."},
                {k:"C", t:"Add the fields to the Encryption Policy and file a support ticket to trigger encryption of existing records."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** Adding a field to the encryption policy only encrypts data going forward: field values are encrypted automatically in records created or updated after encryption is enabled. Existing Supplier__c records keep their old, unencrypted values until something touches them. Salesforce's "Synchronize Your Data Encryption with the Background Encryption Service" page states it plainly: data that's already in your org doesn't automatically get encrypted; only newly created and edited data is encrypted when you turn on encryption for fields. Salesforce's documentation for this step says to contact Salesforce (Customer Support) to have existing data encrypted, through its background encryption service. So the procedure is: mark the three fields as encrypted, then open a support case to encrypt the records already in the org. Salesforce's Knowledge article "Encrypt Custom Fields with Shield Platform Encryption" spells out this exact step: after marking fields for encryption, if historical data is present, you export and import the records to trigger encryption, or log a case with Salesforce Support to have a back-end encryption job processed (or, since Spring '19, run the sync yourself). The same page asks you to contact Support 2–3 business days before you need the encryption completed and to list the objects and fields to process, because the job can take several days depending on data volume.

**Why A is wrong.** Salesforce does not automatically encrypt existing records in the background when you add a field. Only new and updated data is encrypted automatically. Existing data is encrypted only after a separate step, so expecting a "done" email without doing anything else leaves the old records unprotected.

**Why B is wrong.** Classic Encryption is a separate, older feature (encrypted text fields with masking), not a way to apply Shield Platform Encryption. It has no wizard that encrypts existing fields, and it can't convert Tax_ID__c, Bank_Account__c, or Certification_Level__c to Shield encryption. Salesforce describes Shield Platform Encryption as building on the classic encryption options, not as something you set up through them.

**Note on newer releases.** Recent versions of the documentation add a self-service option: an admin can synchronize existing data with the active key from the Encryption Statistics and Data Sync page, as an alternative to asking Support for background encryption. That option isn't offered here, so among A, B, and C the answer is still C. Salesforce's "General Shield Platform Encryption Considerations" page confirms this sync is always started by someone: from the Encryption Statistics and Data Sync page, or by Salesforce Customer Support at your request. The only sync that runs on its own is the one triggered when you turn encryption off on a field. Self-service background encryption also can't run on an object with more than 10 million records, which is another case where Support is needed.`,
            sources:[
                {l:"Encrypt Custom Fields with Shield Platform Encryption (historical data: export/import, log a case with Support, or self-service sync) — Salesforce Knowledge Article 000382948", u:"https://help.salesforce.com/s/articleView?id=000382948&type=1"},
                {l:"Synchronize Your Data Encryption with the Background Encryption Service (data already in your org doesn't automatically get encrypted) — Salesforce Help", u:"https://help.salesforce.com/s/articleView?id=xcloud.security_pe_mass_encryption.htm&type=5"},
                {l:"Encrypt New Data in Custom Fields in Lightning Experience (only records created or updated after enabling are encrypted; contact Salesforce for existing data) — Security Implementation Guide, v214", u:"https://developer.salesforce.com/docs/atlas.en-us.214.0.securityImplGuide.meta/securityImplGuide/security_pe_custom_fields_lightning.htm"},
                {l:"Encrypt New Data in Custom Fields in Lightning Experience (Data Sync page or Customer Support background encryption service) — Security Implementation Guide, v222", u:"https://developer.salesforce.com/docs/atlas.en-us.222.0.securityImplGuide.meta/securityImplGuide/security_pe_custom_fields_lightning.htm"},
                {l:"Use Field-Level, Event Bus, and Search Encryption — Shield Platform Encryption for Admins, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/spe_admins/spe_admins_deploy"},
                {l:"General Shield Platform Encryption Considerations (sync is started from the Data Sync page or by Customer Support at your request) — Salesforce Help", u:"https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.security_pe_considerations_general.htm&type=5"},
                {l:"Strengthen Your Data's Security with Shield Platform Encryption (Shield builds on the classic encryption options) — Salesforce Help", u:"https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&type=5"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"A construction firm uses a custom object Site_Inspection__c with a Private OWD. Regional managers cannot view inspections created by the field inspectors who report to them in the role hierarchy. What is the most likely cause?",
            options:[
                {k:"A", t:"The \"Grant Access Using Hierarchies\" checkbox is disabled on the Site_Inspection__c sharing setting."},
                {k:"B", t:"The regional managers lack the View All Data permission."},
                {k:"C", t:"The role hierarchy has not been activated for custom objects."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** On a Private object, managers normally see their subordinates' records because the role hierarchy grants users above the record owner the same access as the owner. For standard objects that behavior is always on, but for custom objects it can be turned off: the "Grant Access Using Hierarchies" option in Sharing Settings (Organization-Wide Defaults) can only be changed for custom objects. If it is deselected for Site_Inspection__c, only the record owner and users granted access by the org-wide defaults (or other sharing) get access, so regional managers lose visibility of their inspectors' records. Re-enabling the checkbox, or adding sharing rules, fixes it.

**Why B is wrong.** View All Data is an administrator-level permission that overrides sharing for every object. Managers don't need it to see subordinates' records; the role hierarchy provides that access. Missing View All Data is normal for managers and doesn't explain the problem.

**Why C is wrong.** The role hierarchy isn't something you "activate" per object type. It applies to custom objects by default, because Grant Access Using Hierarchies is enabled for all objects by default. The only per-object switch is that checkbox, which is option A.`,
            sources:[
                {l:"Create a Role Hierarchy (Grant Access Using Hierarchies is enabled by default and can only be changed for custom objects) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_roles"},
                {l:"Locking Down Record Access in Salesforce (Private OWD + Grant Access Using Hierarchies deselected) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/2013/12/locking-down-record-access-in-salesforce"},
                {l:"Introducing Role Hierarchies — Force.com Fundamentals", u:"https://developer.salesforce.com/docs/atlas.en-us.192.0.fundamentals.meta/fundamentals/adg_securing_data_role_hierarchies.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"A consulting firm uses a private custom object Engagement__c. Consultants assigned to an engagement are tracked in a junction object Engagement_Assignment__c. To give assigned consultants edit access, what is the most scalable solution?",
            options:[
                {k:"A", t:"Use a trigger on the junction Object that creates Apex Managed Sharing Records for the Related Engagement."},
                {k:"B", t:"Grant Object-level Edit Permissions via a Permission Set to all consultants."},
                {k:"C", t:"Manually add each consultant to a Sharing Rule."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Who should see an engagement isn't based on ownership, role, or a field value on Engagement__c; it's based on the related Engagement_Assignment__c records, which declarative sharing rules can't read. Apex managed sharing exists for exactly this: it lets developers grant access programmatically to meet an application's particular sharing requirements. A trigger on the junction object inserts an Engagement__Share row (AccessLevel = Edit) for the consultant when an assignment is created, and deletes it when the assignment is removed. Use a custom Apex sharing reason as the RowCause so the shares survive owner changes and can be recalculated; Apex sharing reasons are available only for custom objects, which Engagement__c is. Access then follows assignments automatically, with no admin work per engagement.

**Why B is wrong.** Object-level Edit permission only lets consultants edit Engagement__c records they can already reach through sharing. With a Private OWD it doesn't give them access to any engagement they don't own, and it would also apply to every consultant rather than only the assigned ones.

**Why C is wrong.** Sharing rules share records with groups or roles based on ownership or criteria; you can't add individual users to them, and they can't use junction-object data. Maintaining per-engagement groups or rules by hand doesn't scale as consultants are assigned and unassigned.`,
            sources:[
                {l:"Sharing a Record Using Apex (share objects, Apex sharing reasons, trigger example) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_creating_with_apex.htm"},
                {l:"Understanding Sharing (managed, user managed, and Apex managed sharing) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"A bank has a custom field Credit_Score__c on Contact. Bank tellers need to view it, but only loan officers can edit it. How should this be implemented?",
            options:[
                {k:"A", t:"Set Field-Level Security so tellers have Visible (Read-Only) and loan officers have Visible & Editable."},
                {k:"B", t:"Add the Field to the Search Layout and make it required on the loan officer Page Layout."},
                {k:"C", t:"Use a Validation Rule that blocks tellers from saving changes to that field."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Field-level security (FLS) controls whether users can view or edit each field, and it's enforced everywhere: detail and edit pages, related lists, list views, reports, the API, and imports. Give tellers Read access ("Visible" + "Read-Only" in the original profile UI) and loan officers Read and Edit ("Visible" only) on Credit_Score__c, through their profiles or, as Salesforce recommends, permission sets. Tellers then see the score but can't change it anywhere, and loan officers can edit it. FLS also wins over page layouts: a field that's required on a layout but read-only in FLS stays read-only.

**Why B is wrong.** Search layouts only control which columns appear in search results, lookups, and list keys, and making a field required on a layout only forces loan officers to fill it in. Neither setting stops tellers from editing the field, for example through another layout, a list view inline edit, the API, or a data import.

**Why C is wrong.** A validation rule could technically block tellers' saves, but it's a workaround, not access control: the field still looks editable, users get an error only after trying, and the rule has to be maintained whenever profiles change. Field access requirements belong in FLS, which is declarative and enforced consistently.`,
            sources:[
                {l:"Field Permissions (Read vs Read and Edit; Visible vs Visible and Read-Only) — Salesforce Help", u:"https://help.salesforce.com/HTViewHelpDoc?id=admin_fls.htm"},
                {l:"Field-Level Security (FLS overrides the page layout) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.246.0.securityImplGuide.meta/securityImplGuide/admin_fls.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"A global retailer with a Private sharing model for Product_Catalog__c needs to give a compliance team read access to only Products flagged as \"Restricted\". What is the most efficient approach?",
            options:[
                {k:"A", t:"Create a criteria-based Sharing Rule that shares Restricted products with a Public Group containing the Compliance Team."},
                {k:"B", t:"Place the compliance team at the top of the Role Hierarchy."},
                {k:"C", t:"Manually share each Restricted Product with every Compliance member."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The requirement is "these specific records, for this specific team, read only", which is exactly what a criteria-based sharing rule does: it decides whom to share records with based on field values, and it's available for custom objects like Product_Catalog__c. Define the rule on the Restricted flag (a checkbox, picklist, or text value), share with a public group containing the compliance team, and set access to Read Only. It's declarative, needs no code, and stays current automatically: products flagged later are shared, and products un-flagged lose the share. Adding or removing compliance members only means updating the group.

**Why B is wrong.** Putting the compliance team at the top of the role hierarchy would give them access to every Product_Catalog__c record owned by anyone below them, not just Restricted ones. The role hierarchy also grants the same access as the owner (often edit), not read only. It over-shares and distorts the hierarchy, which should reflect data-access levels for the business.

**Why C is wrong.** Manual sharing is record by record and user by user. It doesn't react when products are flagged or un-flagged, or when compliance members join or leave, so it can't keep up at a global retailer's scale and is error-prone.`,
            sources:[
                {l:"Sharing Rule Types (criteria-based sharing rules share records based on field values) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"},
                {l:"Create Sharing Rules — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.226.0.securityImplGuide.meta/securityImplGuide/security_sharing_rules_create.htm"},
                {l:"Create Sharing Rules and Public Groups — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_sharing_rules"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"A hospitality company's sales team uses multiple devices. The current Booking__c page layout does not display well on mobile, causing errors. What is the recommended declarative solution?",
            options:[
                {k:"A", t:"Use Dynamic Forms to show/hide sections based on the User's device form factor."},
                {k:"B", t:"Build a responsive Visualforce Page and override the standard view."},
                {k:"C", t:"Create separate Page Layouts for each device type and assign by Profile."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Dynamic Forms breaks the single Record Detail component into individual fields and field sections that you place on the Lightning record page in the Lightning App Builder, with no code. Each field or section can have component visibility rules, and one of the filter types is Device (form factor), so you can show a slimmed-down set of sections on phones and the full layout on desktop. After turning on Dynamic Forms on Mobile in Setup (Salesforce Mobile App settings), the same Booking__c record page serves every device, and you maintain one page instead of several layouts. Booking__c is a custom object, which Dynamic Forms supports.

**Why B is wrong.** A responsive Visualforce page that overrides the standard view is a code solution, not a declarative one. It also has to be built, tested, and maintained by developers, and it replaces the standard Lightning record page experience instead of configuring it.

**Why C is wrong.** Page layouts are assigned by profile and record type, not by device. A sales rep who uses both a laptop and a phone has one profile, so they would get the same layout on every device. Creating separate layouts per device type can't target the form factor and only adds layouts to maintain.`,
            sources:[
                {l:"Add Visibility Rules for Dynamic Pages (filter type Device / form factor) — Lightning App Builder, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder/add-visibility-rules-for-dynamic-pages-lab"},
                {l:"Get Started with Dynamic Forms — Lightning App Builder, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder/get-started-with-dynamic-forms-lab"},
                {l:"3 Ways to Drive Productivity with Dynamic Forms (Dynamic Forms on Mobile, device-based visibility) — Salesforce Admins blog", u:"https://admin.salesforce.com/blog/2023/3-ways-to-drive-productivity-with-dynamic-forms"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"A junior account manager creates a Deal__c record and needs to collaborate with a legal specialist and a compliance officer. The account is likely to be reassigned soon. Under Private sharing, what is the best way to grant access that persists after reassignment?",
            options:[
                {k:"A", t:"Add the Specialists to Deal Team as team members."},
                {k:"B", t:"Use Manual Sharing on the Deal record."},
                {k:"C", t:"Use Manual Sharing on the Account record."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The goal is access that survives a change of owner. Team membership is designed for that: when the owner changes, the team can be kept ("Keep Opportunity Team" / "Keep Account Team" in the change-owner step, or the KeepSalesTeam and KeepAccountTeam owner-change options in the API). Adding the legal specialist and the compliance officer as team members, each with the access level they need, gives them a role on the deal that isn't tied to the junior manager personally, so when the record moves to a new owner they keep their access. Teams also show everyone who works on the deal and why.

**Why B is wrong.** Manual sharing is user managed sharing, and Salesforce removes it when the record owner changes. The legal specialist and compliance officer would lose access exactly when the reassignment happens, which is what the requirement is trying to avoid. (Winter '27 added an org-wide Sharing Settings option, "Keep Manual Shares When Transferring Records", that keeps manual shares on an owner change. It's off by default and changes behavior for every record in the org, so it isn't the intended answer here.)

**Why C is wrong.** Manually sharing the Account has the same weakness: the share is deleted when the Account's owner changes, and the scenario says the account is likely to be reassigned. Sharing the Account also doesn't grant access to a Private Deal__c record unless Deal__c is a detail in a master-detail relationship with Account, and even then it would expose every deal on that account, not just this one.

**Note on Deal__c.** Native teams exist only for accounts, opportunities, and cases. If Deal__c is a true custom object, the same idea is built as a custom team: a junction object for team members plus Apex managed sharing with a custom sharing reason, which is also kept when the owner changes.`,
            sources:[
                {l:"Understanding Sharing (user managed sharing is removed when the record owner changes; Apex managed sharing is kept) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"},
                {l:"OwnerChangeOptions (KeepAccountTeam, KeepSalesTeam) — SOAP API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_ownerchangeoptions.htm"},
                {l:"Protecting Force.com Custom Sharing Code (owner change deletes manual shares) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/engineering/2013/02/protecting-force-com-custom-sharing-code"},
                {l:"Jen's Top Winter '27 Release Features for Admins (Keep manual shares when transferring records) — Salesforce Admins", u:"https://admin.salesforce.com/blog/2026/jens-top-winter-27-release-features-for-admins"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"A telecom company has field technicians using mobile to edit Service_Ticket__c records and capture photos. Desktop representatives use the same Lightning pages and should not be affected. What solution minimizes custom code and maintains desktop training?",
            options:[
                {k:"A", t:"Override the standard Edit action only for Mobile, using a Lightning Component with image capture. Desktop users keep the standard page."},
                {k:"B", t:"Override Edit for all users with a Component that detects form factor and redirects Desktop Users."},
                {k:"C", t:"Create a separate \"Mobile Edit\" button on the mobile Layout."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Standard action overrides are set per experience. On the object's Buttons, Links, and Actions page, the Edit action has separate override settings for Salesforce Classic, Lightning Experience, and mobile (the Salesforce mobile app). Set only the mobile override to a Lightning component that implements lightning:actionOverride and adds image capture, and leave Lightning Experience on the standard behavior. Technicians on phones get the photo-capture edit screen, while desktop representatives keep the standard Edit page they were trained on. The only custom code is the one component, and there's no device-detection logic to write or maintain.

**Why B is wrong.** Overriding Edit for everyone means desktop users also go through the custom component, which then has to detect the form factor and redirect them. That's extra custom code, an extra hop for every desktop edit, and a risk of changing desktop behavior. It's unnecessary, because the platform already lets you override for mobile only.

**Why C is wrong.** A separate "Mobile Edit" button leaves the standard Edit action in place, so technicians can still use the standard edit without image capture, and the button itself still needs a custom component behind it. Mobile users also see the same Lightning pages, so a page-layout button alone doesn't give a mobile-only experience.`,
            sources:[
                {l:"Standard Actions and Overrides Basics (overrides per Salesforce Classic, Lightning Experience, and mobile) — Lightning Aura Components Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_using_lex_s1_action_overrides_basics.htm"},
                {l:"Override a Standard Action with an Aura Component — Lightning Aura Components Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_using_lex_s1_action_overrides_create.htm"},
                {l:"ActionOverride (formFactor: Large = Lightning Experience desktop, Small = Salesforce mobile app) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/actionoverride.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"GlobalTech Solutions has deployed a custom Lightning component that utilizes an Apex controller to display confidential employee performance review records. The Performance_Review__c object has Organization-Wide Default set to Private. After launch, the HR team discovers two critical security gaps: (1) employees can view review records belonging to their colleagues in other departments, and (2) the salary adjustment field on the review record is visible to all employees, although it should only be accessible to HR managers. Which security feature was overlooked by the development team that directly addresses both of these issues?",
            note:"Option A has been reworded. In the dump it read only \"Using WITH SECURITY_ENFORCED in all SOQL queries and checking isAccessible() on the Salary Field before rendering it.\" Those checks enforce object and field permissions, not record sharing, so on their own they don't cover both gaps. The option was extended so that one answer actually does.",
            options:[
                {k:"A", t:"Declaring the Apex Controller with sharing and enforcing field-level security in its SOQL queries (WITH USER_MODE, or WITH SECURITY_ENFORCED and checking isAccessible() on the Salary Field before rendering it)."},
                {k:"B", t:"Adding the with sharing keyword to the Apex Controller class to enforce record-level sharing."},
                {k:"C", t:"Creating a Trigger that runs on the Performance_Review__c Object to dynamically hide the Salary Field based on the User's Profile."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The two gaps come from two different security layers, and Apex controllers need both enforced. Gap 1 (seeing colleagues' reviews despite a Private OWD) is record-level security: declaring the controller with sharing makes its queries respect the OWD, role hierarchy, and sharing rules for the running user. Gap 2 (the salary adjustment field shown to everyone) is field-level security: with sharing doesn't enforce FLS, so the queries also need WITH USER_MODE, or the older WITH SECURITY_ENFORCED, plus an isAccessible() check on the salary field before rendering it. Only this combination closes both gaps. WITH USER_MODE is the modern option: it enforces sharing, object permissions, and FLS together, and in API version 67.0 and later it replaces WITH SECURITY_ENFORCED, which can no longer be used in SOQL there.

**Why B is wrong.** with sharing fixes gap 1 only. Salesforce states that the with sharing keyword sets record-level security and doesn't enforce object-level or field-level security, so employees could still see the salary adjustment field on the reviews they're allowed to read.

**Why C is wrong.** Triggers run when records are inserted, updated, or deleted, not when they're read or displayed, so a trigger can't hide a field from a user. Field visibility belongs in field-level security, enforced in the controller, not in data-change automation.

**Note on the original wording.** In the source of this question, option A read only "Using WITH SECURITY_ENFORCED in all SOQL queries and checking isAccessible() on the Salary Field before rendering it." Those two checks both enforce field and object permissions, not sharing, so on their own they fix gap 2 but not gap 1. The option was reworded here so that one answer actually covers both gaps.`,
            sources:[
                {l:"Enforce Sharing Rules (with sharing doesn't enforce permissions or field-level security) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_security_sharing_rules.htm"},
                {l:"Filter SOQL Queries Using WITH SECURITY_ENFORCED (field- and object-level checks) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_with_security_enforced.htm"},
                {l:"Apex Security and Sharing Model (WITH USER_MODE replaces WITH SECURITY_ENFORCED in API 67.0+) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_security_sharing_chapter.htm"},
                {l:"Securing Data in Apex Controllers (with sharing sets record-level security only) — Lightning Aura Components Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/apex_crud_fls.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"EcoMart Retailers wants to enable their supplier network to actively participate in the sales pipeline management process. The suppliers should be able to view, update, and track shared sales opportunities directly within the Salesforce community portal. What user license type must be assigned to these external users to provide native, out-of-the-box access to Opportunity objects?",
            options:[
                {k:"A", t:"Customer Community Plus License"},
                {k:"B", t:"Partner Community License"},
                {k:"C", t:"External Apps License"}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Opportunity access for external users is a license question first: a profile or permission set can't grant an object the user's license doesn't include. In Salesforce's Experience Cloud user license comparison, Opportunities (Read, Create, Edit) appear only for the partner-type licenses, Partner Community and Channel Account. Leads and Campaigns follow the same pattern. Partner Community is the license built for business-to-business partner relationship management (PRM), where resellers, distributors, and suppliers work deals with you, so suppliers can view, update, and track the shared opportunities natively in the portal. Partner users also get partner roles, so their access can follow the account's role hierarchy and sharing rules.

**Why A is wrong.** Customer Community Plus adds roles, sharing rules, and reports and dashboards on top of Customer Community, but it doesn't include the sales objects. Opportunities, Leads, and Campaigns aren't available to it out of the box, so suppliers couldn't work the pipeline with it.

**Why C is wrong.** The External Apps license is aimed at custom, high-volume external experiences built mostly on custom objects. It doesn't include native access to Opportunities, so giving suppliers pipeline access would need custom objects or code rather than the standard sales objects.`,
            sources:[
                {l:"Experience Cloud User Licenses (object access by license; Opportunities only for Partner Community and Channel Account) — Salesforce Help", u:"https://help.salesforce.com/s/articleView?id=users_license_types_communities.htm&language=en_US&type=0"},
                {l:"Experience Cloud Features: licensing (Partner license needed for Leads, Opportunities, Campaigns) — The Salesforce CTA Exam Guide", u:"https://the-salesforce-cta-exam-guide.com/docs/solution-architecture/experience-cloud-features/"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"MediHealth Pharmaceuticals operates in multiple regions through independent distributors who manage local sales. These distributors access a Partner Community to track their sales activities. One major distributor has expanded and reorganized its sales team into the following structure: Regional VP → Area Director → Territory Manager → Field Sales Agents. Field Sales Agents should have isolated access to their own deals, but visibility should progressively open upward through the management chain. What fundamental architectural limitation must the architect address with this distributor's structure?",
            note:"Option A says partner roles can't support \"more than two levels\", but the real limit is three roles per partner account. A is kept as correct because it names the actual constraint, a cap on partner role levels, and the four-level structure exceeds the limit either way. Option B also keeps the dump's typo \"managements levels\".",
            options:[
                {k:"A", t:"Partner Roles cannot support more than two levels of hierarchy within a single Partner Account."},
                {k:"B", t:"The Partner User Object does not support custom fields to store managements levels."},
                {k:"C", t:"Partner Community does not support Role-based Sharing models at all."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The distributor needs four levels of upward visibility (Regional VP → Area Director → Territory Manager → Field Sales Agent), but partner account roles are capped per partner account. The default is one role, and an admin can raise it in Experience Cloud settings to at most three (Executive, Manager, User). Users in these roles see the records of the roles below them, so isolation for agents and upward visibility work for up to three levels, but a fourth level can't be modeled with partner roles. The architect has to address that limit, for example by collapsing two levels into one role, or by adding sharing groups or Apex managed sharing for the extra level.

**Note on the wording.** Option A says partner roles can't support "more than two levels", but the real limit is three roles per partner account. A is still the intended answer because it names the actual constraint, a cap on partner role levels; the number in the option is just off by one. The four-level structure exceeds the limit either way.

**Why B is wrong.** The User object supports custom fields, including for partner users. Storing a management level in a field isn't the problem; the problem is that sharing visibility comes from the role hierarchy, and a field doesn't create one.

**Why C is wrong.** Partner Community does support role-based sharing: partner users get partner account roles that sit in the org's role hierarchy below the partner account owner, and sharing rules can target them. Only the number of roles per partner account is limited.`,
            sources:[
                {l:"Use Account Roles to Share Records (default 1, up to three account roles for partner accounts) — Share CRM Data with Your Partners, Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/account_roles_hierarchy"},
                {l:"Affiliates with a four-level hierarchy: partner user roles are limited to three levels — CertMage practice question", u:"https://certmage.com/practice-tests/sharing-and-visibility-architect/question/universal-containers-uc-has-affiliates-who-sell-containers-in-gzqisf/"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"GreenEnergy Corp has implemented Salesforce Sales Cloud for its solar panel distribution business. Only sales representatives who have completed specialized certification training should be permitted to create opportunities for premium solar panel products. What is the architect's recommended approach to restrict opportunity creation based on this requirement?",
            note:"Option B says to set the Price Book OWD to \"Read Only\", but Salesforce calls that Price Book sharing setting View Only. The approach the option describes is still the right one.",
            options:[
                {k:"A", t:"Create a Validation Rule on the Opportunity Object that checks a custom field and prevents saving if the User is not certified."},
                {k:"B", t:"Set the Premium Products Price Book OWD to Read Only and manually share that Price Book with the only certified representatives."},
                {k:"C", t:"Use criteria-based Sharing Rules on the Price Book to share it with a Public Group containing certified reps."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** The requirement is about who is allowed to sell premium solar panels, and in Salesforce that is controlled by who can use the Premium Products price book, because products can only be added to an opportunity from a price book the user can access. Price book access is record-level sharing: the organization-wide default for the Price Book object can be set to View Only or No Access, and administrators and users with the Edit permission on price books can then extend access to one specific price book through its Sharing button. Trailhead's own price book exercise follows this pattern: it sets the default to View Only, notes that nobody can use the price books afterwards, and then shares the chosen price book with the team that needs it at the Use level. Here that means the certified representatives, ideally through a public group or role so it is easy to maintain.

**Note on the wording.** Salesforce calls the default **View Only**, not "Read Only". Setting the Price Book default also applies to every price book, so the other price books the reps need must be shared too. A price book default can't be made more restrictive than the org-wide setting, so the premium book is hidden by lowering the default and then sharing up, which is exactly what option B describes.

**Why A is wrong.** A validation rule can be written, but it is a data-quality guard, not a security control. It needs a certification field kept up to date on the user, it only fires when someone tries to save, and the uncertified rep still sees and can select the premium price book. It also isn't the architect's recommended way to limit access to a set of records, which is the sharing model.

**Why C is wrong.** Salesforce documents sharing a price book through the Sharing button on the price book itself, which is manual sharing. Price books are not among the objects that Salesforce lists for criteria-based sharing rules (accounts, assets, campaigns, cases, contacts, leads, opportunities, work orders and custom objects), and a criteria-based rule would also need a field value on the price book to match, which isn't how this requirement is defined.`,
            sources:[
                {l:"Control Access to Price Books and Products (set the default to View Only, then share a price book at the Use level) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/manage-products-prices-quotes-orders/control-access-price-books-products"},
                {l:"User can't add product to an opportunity: price book access extended with a View Only or No Access default (Knowledge 000004648) — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/feed/0D54S00000A7W1hSAF"},
                {l:"Sharing Rule Types (criteria-based rules listed for specific objects) — Salesforce Security Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"FinServe Insurance processes customer complaints through Cases assigned to internal compliance officers. When a customer files a formal grievance against a specific agent, that agent must not be able to view the case record under any circumstances. However, the agent's direct supervisor must have full visibility to investigate and respond. How should the system be configured to achieve this requirement?",
            note:"Option A says \"Managed Sharing\", but Apex managed sharing with a custom sharing reason exists only for custom objects. On Case, the trigger inserts a CaseShare with the Manual row cause, which is removed when the case owner changes. The idea of A, a share created by Apex for the manager, is still the right one.",
            options:[
                {k:"A", t:"Implement an Apex Trigger that uses Managed Sharing to add the Subject agent's manager as CaseShare record."},
                {k:"B", t:"Create a criteria-based Sharing Rule that shares the Case with the Role of the Subject Agent when a custom field is populated."},
                {k:"C", t:"Assign the Case Owner as the subject Agent and ensure the Agent's Manager is above the Owner in the Role Hierarchy."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The agent must be blocked and one specific person, the agent's manager, must get access. That only works if the Case default is Private, so nobody sees a complaint just because they have the Case object. The case is owned by a compliance officer, so the manager has no access through the role hierarchy unless that manager happens to sit above the compliance officer, which can't be relied on. A different agent and manager are involved in every case, so a fixed role or group can't express the rule. The pattern that fits is code that reads the subject agent's manager and inserts a CaseShare row for that user, which adds access for the manager and gives nothing to the agent.

**Note on the wording.** Sharing entries on a standard object like Case can only be written with the Manual row cause, so it isn't a custom Apex sharing reason. A Manual share is removed when the case owner changes, so the trigger should re-create it on owner change. CaseAccessLevel also can't be set to All when creating a share, so "full visibility to investigate and respond" is Edit access. Nothing here blocks an agent who already has View All or Modify All on Cases, or Modify All Data, so the "under any circumstances" part assumes those permissions are not given to agents.

**Why B is wrong.** A sharing rule that shares the case with the role of the subject agent grants access to every user in that role, and that includes the agent being complained about, which is the opposite of the requirement. A criteria-based rule also can't pick out one agent's own manager per record, it can only point at a role chosen when the rule is built.

**Why C is wrong.** The owner of a record has full access, so making the subject agent the owner would let that agent see and edit the complaint. It also contradicts the process, where cases are assigned to internal compliance officers. Role hierarchy only lets managers see what their subordinates own, so it can't be the tool for hiding a case from its owner.`,
            sources:[
                {l:"CaseShare (only the Manual row cause can be created; All access level not valid on create) — Salesforce Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/api/sforce_api_objects_caseshare.htm"},
                {l:"Sharing a Record Using Apex (Manual shares are removed when ownership changes) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/api/apex_bulk_sharing_creating_with_apex.htm"},
                {l:"Understanding Sharing (sharing rules grant a role or group access; role hierarchy gives access above the owner) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/api/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"CloudTech Systems uses a private sharing model for its Customer Accounts. A public group named \"Account Reviewers\" was created to allow a select team to review inactive customer accounts. A sharing rule was configured to share all inactive accounts with this public group. Despite this configuration, several members of the group report they cannot see any accounts. What is the most likely cause of this access issue?",
            options:[
                {k:"A", t:"The Profiles assigned to the affected users lack Read Permission on the Account Object."},
                {k:"B", t:"The Sharing Rule was set to Read/Write instead of Read Only, causing a conflicts."},
                {k:"C", t:"The Accounts are owned by users outside the role hierarchy of the reviewers."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Salesforce checks access in two layers. The profile and permission sets decide whether a user can work with the object at all (Read, Create, Edit, Delete), and the sharing model decides which individual records that user can see. A sharing rule only adds record access, so it can't give a user access to the Account object itself. If the reviewers' profiles don't include Read on Accounts and no permission set adds it, they see no accounts even though the rule shares every inactive account with their public group. It is also the one cause that fits "several members" failing while the rule itself is correct: it depends on the user's profile, and not on the group or the records. The fix is to give those users Read on Account with a permission set, for example one assigned only to the Account Reviewers group.

**Why B is wrong.** Read Only and Read/Write are both valid access levels for a sharing rule, and either one grants visibility. Choosing Read/Write instead of Read Only doesn't create a conflict that hides the records. It would only change what members can do with them, and a user's object permissions still cap that.

**Why C is wrong.** The rule is based on a criterion (inactive accounts), so it shares every matching account whatever the owner is, and the owner's place in the role hierarchy doesn't matter. Role hierarchy would only explain why a manager sees a subordinate's records, which isn't the route these reviewers use.`,
            sources:[
                {l:"Tips and Hints for Sharing Data (profiles and permission sets set object permissions first; record access comes after) — Salesforce Developer Docs", u:"https://developer.salesforce.com/docs/atlas.en-us.salesforce_sharing_cheatsheet.meta/salesforce_sharing_cheatsheet/sharing_cheatsheet.htm"},
                {l:"Define Sharing Rules (rules extend access for Private or Public Read Only objects; Read-Only or Read/Write) — Trailhead", u:"https://trailhead.salesforce.com/en/content/learn/modules/data_security/data_security_sharing_rules"},
                {l:"Object access comes only from profiles and permission sets; a sharing rule does not add object permissions — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/topics/sharingrules"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"DataSecure Financial has implemented a custom object to store confidential employee satisfaction survey responses. The survey results are highly sensitive and should never be visible to a respondent's manager, even though the manager is positioned above the respondent in the role hierarchy. The object currently has no sharing rules configured. What configuration change will prevent managers from accessing their subordinates' survey records?",
            options:[
                {k:"A", t:"Change the Organization-Wide Default for the Survey Object to Private and uncheck the \"Grant Access Using Hierarchies\" option."},
                {k:"B", t:"Remove Read Permission on the Survey Object from all manager Profiles using Permission Sets."},
                {k:"C", t:"Create an Apex Class that deletes Sharing Records for manager Roles every time a Survey is created."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Managers see their subordinates' survey records only because of the role hierarchy, which gives users above a record owner the same access as the owner. For a custom object, that behavior is controlled by the Grant Access Using Hierarchies checkbox in the organization-wide defaults. With the default set to Private and that checkbox cleared, only the record owner (and users with administrative permissions) can access the records, and managers get nothing from their position in the hierarchy. The survey object has no sharing rules, so nothing else would open the records back up.

**Note on the wording.** The checkbox can be cleared only on custom objects, which is why the question specifies one. Users who have View All or Modify All on the object, or View All Data or Modify All Data, still see the records, because those permissions ignore the sharing model. The managers must not hold those permissions for the lock to hold.

**Why B is wrong.** Removing Read on the object from the manager profiles would stop managers from using the survey object at all, including their own responses, and it would not be done with permission sets, because a permission set can only add permissions and can't take away what a profile gives. The real problem is record access through the hierarchy, and that is solved at the sharing level.

**Why C is wrong.** Role hierarchy access is not stored as sharing records. It is worked out at runtime, so there are no manager rows to delete, and Apex can't edit that kind of access. The class would also be an unnecessary custom build for something a single checkbox handles.`,
            sources:[
                {l:"Locking Down Record Access in Salesforce (Private plus deselect Grant Access Using Hierarchies on a custom object) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/2013/12/locking-down-record-access-in-salesforce"},
                {l:"Create a Role Hierarchy (Grant Access Using Hierarchies can be disabled for custom objects) — Trailhead", u:"https://trailhead.salesforce.com/data_security/data_security_roles"},
                {l:"Understanding Sharing (role hierarchy access is derived at runtime and not stored in sharing records) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/api/apex_bulk_sharing_understanding.htm"},
                {l:"Permission sets add object access but cannot remove it — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/feed/0D5KX00000j8tmz0AA"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"Global Logistics Inc. sales directors require filtered Opportunity list views that highlight high‑value deals in critical negotiation stages. These list views must be accessible only to senior sales specialists who are authorized to intervene in complex, at‑risk opportunities. What is the most scalable and maintainable approach to restrict access to these specialized list views?",
            options:[
                {k:"A", t:"Place all authorized Users into a Public Group and share the List View with that group."},
                {k:"B", t:"Share the List View the entire Sales Role Hierarchy and rely on Role-based access."},
                {k:"C", t:"Share the List View individually with each authorized user directly."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** A list view can be shared with a set of users instead of everyone, and the sharing targets include public groups, roles and territories. A public group holding the authorized senior sales specialists is the most scalable choice: the list view is shared once with the group, and from then on access is managed by changing the group's membership. When a specialist is promoted, moves or leaves, an admin updates the group and the list view needs no edit. The same group can also be reused for other things these specialists need, such as sharing rules.

**Note on the wording.** Sharing a list view only decides who can pick the view. It doesn't open up any records, so group members still see only the Opportunities their own record access allows. Users need the Manage Public List Views permission to share a list view with a group, and a view shared with any group counts as a public view, so users with that permission can see it as well.

**Why B is wrong.** The Sales role hierarchy contains every sales user and manager, not only the senior specialists who are authorized to intervene. Sharing with it would show the view to people who shouldn't see it, which defeats the restriction. A role describes where someone sits in the org chart, not whether they hold this specialist authority.

**Why C is wrong.** Sharing with one user at a time doesn't scale and isn't maintainable. Each addition or departure means editing the list view itself, the list is easy to leave out of date, and the same specialist set can't be managed in one place.`,
            sources:[
                {l:"Creating Custom List Views (share with roles, territories or public groups; Manage Public List Views permission) — Salesforce Ben", u:"https://salesforceben.com/creating-custom-list-views/"},
                {l:"Create a Custom List View (Visible to certain groups of users) — Salesforce Help", u:"https://help.salesforce.com/apex/HTViewHelpDoc?id=customviews.htm"},
                {l:"SharedTo (sharing access for a list view or a folder) — Salesforce Metadata API", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharedto.htm"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"OmniRetail Group operates in 150 markets across 12 countries with an intricate role hierarchy. For the upcoming fiscal year, the organization plans a major restructuring that includes merging roles and reassigning ownership of thousands of Accounts. What Salesforce feature should the architect recommend to prevent system performance degradation during this large‑scale data operation?",
            note:"Option A says \"Deferred Sharing Recalculation\" and only mentions sharing rule recalculations. The feature is called Deferred Sharing Calculation, and it covers both group membership calculation and sharing rule calculation. A role reorganization mostly needs group membership calculation deferred.",
            options:[
                {k:"A", t:"Implement Deferred Sharing Recalculation to postpone Sharing Rule Recalculations."},
                {k:"B", t:"Use Divisions to logically separate data by region and reduce recalc overhead."},
                {k:"C", t:"Create Skinny Tables to speed up query performance during the Ownership transfer."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Merging roles and moving thousands of Accounts to new owners are the kind of changes that trigger heavy sharing recalculation: group membership changes (roles, groups, territories, users) and sharing rule evaluation, which can run long or time out while users are working. Deferred Sharing Calculation lets an administrator suspend group membership and sharing rule calculations, make all the changes in one pass, and resume the recalculation during a maintenance window, for example overnight or over a weekend. That is the feature Salesforce documents for large-scale realignments like this one.

**Note on the wording.** Option A says only "Sharing Rule Recalculations", but the feature covers two processes: group membership calculation and sharing rule calculation. Role merges are group membership operations, and when group membership calculation is deferred, sharing rule calculation is deferred with it. Deferral doesn't cover everything: some recalculations can't be suspended, and group membership locking can still occur. You must resume the calculations and run a full sharing rule recalculation afterwards, or records can stay inconsistent, and the feature may need to be enabled by Salesforce Support first. Test it in a sandbox with realistic data volumes.

**Why B is wrong.** Divisions partition the data of large deployments to reduce the number of records returned by queries and reports. They narrow what a query scans. They don't reduce the sharing recalculation that role merges and ownership changes cause.

**Why C is wrong.** Skinny tables hold frequently used fields to avoid joins and improve read-only operations such as reports, list views and SOQL. The slowdown here comes from sharing recalculation triggered by writes (role changes and ownership transfers), and a skinny table does nothing about that.`,
            sources:[
                {l:"Deferred Sharing Calculations (suspend group membership and sharing rule calculations, resume in a maintenance window) — Salesforce Developers", u:"https://developer.salesforce.com/docs/platform/draes/guide/draes-tools-deferred-sharing-maintenance.html"},
                {l:"Defer Sharing Calculation — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-techniques-deferred-sharing-calculation.html"},
                {l:"Divisions (partitioning data to reduce records returned by queries and reports) — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-infrastructure-divisions.html"},
                {l:"Skinny Tables (speed up read-only operations such as reports) — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-infrastructure-skinny-tables.html"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"SecureCorp Financial Services needs to create a criteria-based sharing rule on the Contact object using a custom field that stores the employee's Tax Identification Number (TIN). However, when the administrator attempts to configure the sharing rule, this field does not appear in the list of available criteria fields. What is the most likely reason for this behavior?",
            note:"Option C keeps the dump's mismatched quotation marks around External ID. It should read \"External ID\" or \"Unique\".",
            options:[
                {k:"A", t:"The Administrator's Profile lacks Field-Level Security access to the TIN field, preventing it from appearing in the Sharing Rule builder."},
                {k:"B", t:"The TIN field has been configured with Platform encryption, making it unavailable for use as a Sharing Rule criterion."},
                {k:"C", t:"The TIN field is not marked as an 'External ID\" or \"Unique\", which is a prerequisite for fields to be used in Sharing Rules."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** A criteria-based sharing rule can only use field types that Salesforce supports for sharing criteria (for example Text, Text Area, Number, Date, Picklist, Checkbox and a few others), and a TIN stored in a custom Text field would normally be a valid choice. The one thing in this scenario that explains the field missing from the list is encryption. A TIN is exactly the kind of data an organization protects with Shield Platform Encryption, and encrypted fields lose some functionality: they can't be used where Salesforce has to evaluate the value in the database, and sharing rule criteria is one of those places. So the field is hidden from the sharing rule builder. The usual workaround is a separate, non-encrypted field, such as a status or category flag, that carries the business meaning, and then base the rule on that.

**Why A is wrong.** Field-level security decides what users can read or edit on records, not which fields an administrator sees when building a sharing rule. The sharing rule criteria list is built from the object's supported field types, so a missing field points to the field's type or configuration (here, encryption), not to a profile setting.

**Why C is wrong.** External ID and Unique are options you can switch on for a field, and they aren't prerequisites for sharing rule criteria. Salesforce's list of field types supported for sharing criteria doesn't mention either of them. A field that isn't encrypted and has a supported type, such as Text, can be used whether or not it is unique or an External ID.`,
            sources:[
                {l:"Sharing Rule Types (field types supported for criteria-based sharing rules; no External ID or Unique requirement) — Salesforce Help", u:"https://help.salesforce.com/s/articleView?id=platform.security_sharing_rule_types.htm&language=en_US&type=5"},
                {l:"Tips for Planning and Creating Salesforce Sharing Rules (encrypted fields cannot be used in criteria-based rules) — Salesforce Ben", u:"https://www.salesforceben.com/tips-for-planning-and-creating-salesforce-sharing-rules/"},
                {l:"Salesforce Shield (encrypted fields cannot be used in sharing rules) — Komodo Health Help", u:"https://help.komodohealth.com/mic/en/integrations/salesforce-shield.html"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"GlobalTech Manufacturing is planning a major reorganization of its sales division, which includes merging several regional roles and reassigning ownership of over 50,000 Account records. The IT team is concerned about system performance and record locking during this large-scale operation. Which Salesforce feature should the architect enable to minimize record contention during this process?",
            note:"Option A says granular locking locks \"only the specific records being modified\". In fact it narrows which parts of the group membership tables are locked, and it doesn't lock individual records. It is also on by default today, and moving a role within the hierarchy can still block other group updates.",
            options:[
                {k:"A", t:"Enable Granular Locking to reduce lock contention by locking only the specific records being modified."},
                {k:"B", t:"Implement Skinny Tables to accelerate query performance during the Sharing recalculation."},
                {k:"C", t:"Activate Divisions to logically separate the data and reduce the number of records affected by each update."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Role changes, group membership changes and portal account ownership changes take a lock on Salesforce's group membership structure while sharing is recalculated. By default the platform locks the whole group membership table, so these operations queue behind each other and can fail with a "could not acquire lock" error, which is what a reorganization with many role changes and mass ownership transfers tends to cause. With granular locking, updates can run at the same time when the roles or groups involved have no hierarchical or other relationship. That is the Salesforce feature aimed at reducing lock contention during large-scale group maintenance, and it lets the team run parts of the work in parallel.

**Note on the wording.** Option A says granular locking locks "only the specific records being modified". In fact it narrows which parts of the group membership structure are locked, and it doesn't lock individual Account records. Granular locking is on by default today, so the architect's job is to check that it hasn't been turned off. It also doesn't remove every conflict: operations such as moving a role within the hierarchy still block almost all other group updates, so those steps should be run one at a time, ideally in a maintenance window together with Deferred Sharing Calculation.

**Why B is wrong.** Skinny tables are copies of frequently used fields that make read-only operations such as reports, list views and queries faster. The problem here is contention between write operations, which skinny tables don't affect.

**Why C is wrong.** Divisions partition the data of large deployments to reduce the number of records that queries and reports return. They don't change how group membership locking works, and they don't reduce how many Accounts an ownership transfer touches.`,
            sources:[
                {l:"Group Membership Locking (granular locking is enabled by default; reparenting roles still blocks most group updates) — Salesforce Developers", u:"https://developer.salesforce.com/docs/atlas.en-us.draes.meta/draes/draes_group_membership_locking.htm"},
                {l:"Granular Locking (by default the whole group membership table is locked; granular locking allows concurrent operations) — Salesforce Developers", u:"https://developer.salesforce.com/docs/atlas.en-us.212.0.draes.meta/draes/draes_tools_granular_locking.htm"},
                {l:"Skinny Tables (speed up read-only operations such as reports) — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-infrastructure-skinny-tables.html"},
                {l:"Divisions (partitioning data to reduce records returned by queries and reports) — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-infrastructure-divisions.html"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"Premier Banking Group has a custom \"High Net Worth\" checkbox field on the Contact object. This field should only be visible to relationship managers in the Private Banking division. Other banking staff, such as tellers and loan officers, must not see this field under any circumstances. What is the recommended approach to enforce this restriction?",
            note:"The dump's typos are kept: option A says \"High Net Work\" (meaning High Net Worth) and option C says \"contracts\" (meaning contacts). Option B uses \"Visible\", the profile term, which is \"Read\" in permission sets.",
            options:[
                {k:"A", t:"Remove High Net Work field from all Page Layouts except the one assigned to Private Banking Profiles."},
                {k:"B", t:"Configure Field-Level Security on the High Net Worth to grant Visible access only to the Private Banking Profile."},
                {k:"C", t:"Create a separate Record Type for high-net-worth contracts and conditionally display the field based on record type assignment."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Field-level security is the control that decides whether a user can see or edit a field at all. When it is set to no access for a profile, the field is hidden everywhere that profile works: record pages, related lists, list views, reports and search results, and it is also blocked for API access. Granting Visible (Read) access to the High Net Worth field only to the Private Banking profile, and none to the teller and loan officer profiles, meets the requirement that other staff must not see it "under any circumstances". Salesforce's own guidance for making sure a user can't reach a field is to use field-level security.

**Note on the wording.** "Visible" is the profile-level setting, which is "Read" in permission sets. Today a permission set granting the field only to Private Banking relationship managers is usually the more maintainable way to apply it, as long as no other profile or permission set the tellers and loan officers hold also grants it, since field access is additive.

**Why A is wrong.** A page layout only controls how fields are arranged on detail and edit pages. A field removed from a layout can still be reached in other parts of the app, such as reports, list views or the API, so it doesn't meet "under any circumstances". Salesforce says page layouts should never be used to restrict access to sensitive data.

**Why C is wrong.** Record types control things like page layout assignment and picklist values, not who can see a field. A record type would only change what the layout shows, so it has the same weakness as option A, and it would also split the contacts into two groups, which the requirement doesn't ask for.`,
            sources:[
                {l:"Control Access to Fields (use field-level security to be sure a user can't access a field) — Trailhead", u:"https://trailhead.salesforce.com/data_security/data_security_fields"},
                {l:"Field Permissions (restrict access in detail pages, related lists, list views and reports) — Salesforce Help", u:"https://help.salesforce.com/HTViewHelpDoc?id=admin_fls.htm"},
                {l:"Page layouts should never be used to restrict access to sensitive data — Salesforce Developers", u:"https://developer.salesforce.com/docs/atlas.en-us.196.0.fundamentals.meta/fundamentals/adg_simple_app_adv_page_layout.htm"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"Apex Logistics has created over 60 custom list views on the Shipment object to support different regional teams. The operations team wants each user to see only the list views relevant to their specific region, without having to manually configure visibility for each individual user. What is the most efficient way to manage list view visibility across this large number of views?",
            note:"Option A works only if each region corresponds to a role. If regional teams cut across the role hierarchy, sharing each list view with a public group per region is the better target.",
            options:[
                {k:"A", t:"Share each List View with the Appropriate Role and ensure that the Role Hierarchy includes all relevant subordinates."},
                {k:"B", t:"Share each List View individually with every User who needs access to that view."},
                {k:"C", t:"Share each List View with a Queue that represents the regional Team responsible for that view."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** A list view can be shared with whole groups of users instead of individuals, and roles and roles-and-subordinates are among the supported targets, together with public groups and territories. With 60 list views and regional teams, sharing each view with the role that represents the region means nobody has to be set up user by user. Role membership is already maintained as people join, move or leave, so a new hire in the Europe role sees the Europe views right away, and the people who change region lose and gain the right views without any list view being edited. Choosing Roles and Internal Subordinates also covers a regional manager's team beneath that role, which is why the role hierarchy needs to include those subordinates.

**Note on the wording.** This works when each region corresponds to a role. If regional teams cut across the role hierarchy, a public group per region is the better target, and it is managed the same way: one group per view, membership updated in one place. Sharing a list view only controls who can pick the view. It doesn't open up any Shipment records, so users still see only the records their own access allows.

**Why B is wrong.** Sharing each of 60 list views with every individual user is exactly the manual, per-user configuration the operations team wants to avoid. It doesn't scale, and it has to be repeated every time someone joins, moves or leaves.

**Why C is wrong.** A queue exists to hold records for a team to work through and to route ownership. Queues aren't among the share targets Salesforce lists for list views, which are public groups, roles, roles and subordinates and territories, so the option doesn't describe a configuration that is available.`,
            sources:[
                {l:"SharedTo (list views can be shared to roles, roles and subordinates, and groups) — Salesforce Metadata API", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharedto.htm"},
                {l:"List Share Recipients (groups, roles, territories a list view can be shared with) — Connect REST API", u:"https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_list_share_recipients.htm"},
                {l:"Creating Custom List Views (share with roles, territories or public groups) — Salesforce Ben", u:"https://salesforceben.com/creating-custom-list-views/"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"OmniHealth Solutions uses a private sharing model for Accounts. Sales associates need read access to Account records and their related Cases, but they should have no access to Opportunities unless explicitly granted later. The sales managers also want to define each user's role on the Account for accountability purposes. Which solution should the architect recommend to meet all requirements?",
            note:"This is the dump's original wording. Account Teams have no \"Grant Access to Related Objects\" option: case and opportunity access are set per team member (Case Access, Opportunity Access). \"Leaving Opportunities unrestricted\" has to be read as granting no opportunity access. A is kept as correct because it is the only option that uses Account Teams to meet all three requirements.",
            options:[
                {k:"A", t:"Configure Account Teams with Read-Only access to Accounts and enable the \"Grant Access to Related Objects\" option for Cases, leaving Opportunities unrestricted."},
                {k:"B", t:"Create separate Account Teams and Case Teams, and configure Sharing Rules for Opportunities when needed."},
                {k:"C", t:"Use Account Teams for Account access and create Manual Sharing Rules for Cases and Opportunities separately."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** An Account Team gives each member a team role on the account, which covers the accountability requirement, and it sets that member's access separately for the account and for its related cases and opportunities (None, Read or Edit for each). So one Account Team entry per associate can be Read on the account, Read on the account's cases and no access to its opportunities. Because the opportunity default is Private, no access is allowed there, and opportunity access can be raised later for one associate by changing that entry. Everything stays in one place.

**Note on the wording of A.** Two phrases don't match how the feature works. Account Teams have no separate "Grant Access to Related Objects" option: case and opportunity access are the Case Access and Opportunity Access settings on each team member. And "leaving Opportunities unrestricted" has to be read as not granting any opportunity access. If it meant open access to opportunities, it would break the requirement. A is still the only option that uses the Account Team to meet all three requirements.

**Why B is wrong.** Case Teams are built case by case: people are added to each case, so they don't give associates Read on every case of an account the way the Account Team's case access does. Running both team types also doubles the administration for something one Account Team already does. Sharing rules for opportunities give access by owner or criteria to roles and groups, not per person and per account, so they are a poor fit for granting opportunity access to one associate later.

**Why C is wrong.** Manual sharing is not a sharing rule. It is a per-record action by the record owner or a user with full access, so "manual sharing rules" don't exist as a feature, and sharing every case by hand doesn't scale. Sharing Opportunities this way also does the opposite of the requirement, because it grants opportunity access now when it should be withheld. It also records no role for the user on the account, which the managers asked for.`,
            sources:[
                {l:"AccountTeamMember — separate Account, Contact, Opportunity and Case access levels and a Team Role — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_accountteammember.htm"},
                {l:"Set Up Account Teams (Account, Opportunity and Case Access plus Team Role per member) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/protect-your-data-in-salesforce/set-up-account-teams"},
                {l:"Sell as a Team (team roles for accountability, access to opportunities and cases) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/sales-team-collaboration/sell-as-a-team"},
                {l:"Understanding Sharing (manual sharing is user-managed, by the owner or a user with Full Access) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apex/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"TechNova Inc. has Organization-Wide Defaults set to Private for the Account object. A sales representative, Maria, owns two Opportunities that are associated with the same Account. Maria's profile grants her Create and Edit permissions on Opportunity records. What level of access does Maria have to the related Account record?",
            options:[
                {k:"A", t:"Read-Only access to the Account record."},
                {k:"B", t:"Full Read/Write/Edit Access to the Account record."},
                {k:"C", t:"No access to the Account record whatsoever."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Salesforce builds in implicit sharing. Parent implicit sharing gives a user read-only access to the parent account when they have access to one of its child opportunities, cases or contacts. Maria owns two opportunities on this account, so she can view the account even though the Account default is Private and she doesn't own it. She can't edit it. Owning two opportunities instead of one changes nothing: the access is still read-only.

**Why B is wrong.** Her Create and Edit permissions are object permissions on Opportunity. They decide what she can do with opportunity records, and they give nothing on Account. Edit access to the account would need another source, such as owning the account, a role above the owner, an account sharing rule, an account team or manual sharing. The scenario mentions none of these.

**Why C is wrong.** With a Private default and no other sharing she would normally see nothing, but implicit sharing is built in and can't be turned off. Her access to the child opportunities gives her read access to their account, so "no access whatsoever" is false.`,
            sources:[
                {l:"Implicit Sharing (read-only access to the parent account for a user with access to a child opportunity) — Designing Record Access for Enterprise Scale", u:"https://developer.salesforce.com/docs/platform/draes/guide/draes-object-relationships-implicit-sharing.html"},
                {l:"Sell as a Team (access to an opportunity gives read-only access to its primary account) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/sales-team-collaboration/sell-as-a-team"},
                {l:"Access Grants (built-in sharing: access to a child record lets users view the parent account) — Salesforce Record Access Under the Hood", u:"https://developer.salesforce.com/docs/platform/salesforce-record-access-under-the-hood/guide/uth-grants.html"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"EcoEnergy Solutions has a private sharing model for the Project object. A user uploads a document to the Chatter feed of a specific Project record. Which users will be able to view this document?",
            options:[
                {k:"A", t:"Only the User who uploaded the Document to the Chatter feed."},
                {k:"B", t:"The User who uploaded the document and any User with access to the underlying Project."},
                {k:"C", t:"The User who uploaded the document and any User who receives a direct link to the file via Chatter."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Posting a file to a record's Chatter feed shares the file with that record. Salesforce stores this as a ContentDocumentLink between the file and the Project record, and the access it gives is inferred: each user's access to the file is decided by their access to the related record. So whoever can see that Project record, through ownership, the role hierarchy, sharing rules or manual shares, can see the file, and nobody else gets it through the post. The user who uploaded it owns the file and always keeps access. The org-wide setting "Set by Record" decides whether users with Read/Write on the record get Collaborator (edit) access to the file instead of Viewer.

**Why A is wrong.** A file stays private to its owner only if it is uploaded to Files home and never shared. Posting it on the record feed is a share, so it doesn't stay private.

**Why C is wrong.** A link alone doesn't grant access. Someone who opens the file's link without access to the Project record, or any other share of the file, is refused. The file follows the record's sharing, so the Private model on Project still applies. A public link would be a separate, deliberate action, and the scenario doesn't mention one.`,
            sources:[
                {l:"ContentDocumentLink (a file can be shared with records; ShareType I = permission determined by the related record) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.230.0.api.meta/api/sforce_api_objects_contentdocumentlink.htm"},
                {l:"ContentDocumentLink, current version (file visibility on record posts) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentdocumentlink.htm"},
                {l:"Change File Access (Set by Record: file access follows record access) — Gyde, summarizing Salesforce Help", u:"https://gyde.ai/kb/change-file-access-in-salesforce-classic"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"MediCorp Pharmaceuticals has its Account OWD set to Public Read-Only. A sales representative, David, has read-only access to an Account record and needs temporary edit permission to update it. The Account owner, Sarah, manually shares the record with David, granting him edit rights. What happens in the system as a result of this manual share?",
            note:"Option A says AccessLevel \"Read/Write\". In the API the field is AccountAccessLevel and the value is Edit; \"Read/Write\" is the label shown in the sharing UI, so A still describes the right record. Option C keeps the dump's typo \"is update\" (meaning \"is updated\").",
            options:[
                {k:"A", t:"A new AccountShare record is created with RowCause set to \"Manual\" and AccessLevel set to \"Read/Write\"."},
                {k:"B", t:"A new AccountShare record is created with RowCause set to \"Owner\" and AccessLevel set to \"Full\"."},
                {k:"C", t:"The existing AccountShare record for David is update to change his AccessLevel from \"Read\" to \"Read/Write\"."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** A manual share is stored as a sharing entry in the object's share table, here AccountShare. Salesforce creates a row with RowCause Manual for David, and because Sarah granted edit rights its AccountAccessLevel is Edit, which the sharing UI labels Read/Write. Manual is also the only RowCause you can create, edit or delete yourself on a standard object's share table. The other values are maintained by Salesforce. David's edit access now comes from this row. If Sarah removes the share, or the account changes owner, the row is deleted and he falls back to the read-only access of the org-wide default.

**Why B is wrong.** RowCause Owner belongs to the record owner and to users above the owner in the role hierarchy, with All (Full Access). David doesn't own the account, and Sarah gave him edit rights, not full access. Full access would let him share, transfer or delete the record. All isn't valid when you create a share, and a manual share can't make someone the owner.

**Why C is wrong.** With the Account default at Public Read-Only, David's read access comes from the org-wide default itself. Salesforce doesn't store a sharing row for each user's default access, so there is no existing AccountShare for David to update. The manual share creates a new row next to the default access, and the higher of the two applies.`,
            sources:[
                {l:"AccountShare (only Manual entries can be created, edited or deleted; AccountAccessLevel Read, Edit, All) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_accountshare.htm"},
                {l:"AccountShare, older version (Manual Sharing: access because a user with All access shared the account; All not valid on create) — SOAP API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.188.0.api.meta/api/sforce_api_objects_accountshare.htm"},
                {l:"StandardObjectNameShare (access values: All = owner, Edit = read/write, Read = read only) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm"},
                {l:"Understanding Sharing (manual sharing by the owner or a user with Full Access) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"EduLearn Academy has implemented a Salesforce Customer Community for its students, who are assigned Customer Community licenses. Students need to view Cases that are related to their own Account (the educational institution they belong to). What is the most efficient and declarative way to share these Cases with the student community users?",
            options:[
                {k:"A", t:"Create a Sharing Set that automatically shares Cases with Community Users based on their relationship to the Account."},
                {k:"B", t:"Write an Apex Trigger that uses Managed Sharing to share Cases with each student based on Account membership."},
                {k:"C", t:"Create a criteria-based Sharing Rule on Cases that shares records with a Public Group containing all students."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Customer Community is a high-volume license. Its users have no roles and don't take part in the role-based sharing model, and sharing sets are the tool Salesforce provides to give them record access. A sharing set is applied to the students' profiles and holds an access mapping, here on Case: grant Read access where the user's Account matches the case's Account. Every student then sees all cases of their institution, new students get access as soon as they are created, and nothing has to be coded or maintained by hand.

**Why B is wrong.** It isn't declarative, so it fails "most efficient and declarative" straight away. It also doesn't work as described: Apex managed sharing with a custom sharing reason exists only for custom objects, so a trigger on Case could only write Manual shares. High-volume users aren't covered by share rows the way role-based users are, and Salesforce points to sharing sets and share groups for them.

**Why C is wrong.** High-volume users can't be added to public groups and aren't included in sharing rules, so a group "containing all students" can't be built for this license. Even with a license that allows it, one rule sharing every matching case with all students would let students see other institutions' cases, while the requirement is cases of their own account.`,
            sources:[
                {l:"Use Site-Specific Sharing (sharing set with a Case access mapping: user account matches case account) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/external_user_sharing"},
                {l:"SharingSet (grants community users access to cases related to their account; licenses that support it) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingset.htm"},
                {l:"A Guide to Sharing Architecture (high-volume users don't use the sharing model; use sharing sets or share groups) — Salesforce Developers", u:"https://developer.salesforce.com/page/A_Guide_to_Sharing_Architecture"},
                {l:"AccountShare (on standard objects only Manual sharing entries can be created) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_accountshare.htm"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"CloudServ Support has a support representative, Emily, who creates a report showing all open Cases created in the last 7 days. She saves this report in the \"My Private Reports\" folder. Who can view and run this report?",
            options:[
                {k:"A", t:"Emily, the Report Owner, and any users with the \"View All Data\" permission."},
                {k:"B", t:"Only Emily, the Report Owner."},
                {k:"C", t:"Emily and any Users who have been granted Access to her private folder."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Each user has a personal folder for reports, shown as Private Reports in Lightning Experience and My Personal Custom Reports in Classic. Reports saved there are visible only to the user who created them. Folder sharing doesn't apply to that folder, and the "View Reports in Public Folders" and "Manage Reports in Public Folders" permissions explicitly exclude other users' personal folders. To let anyone else run the report, Emily has to save it in a shared folder.

**Why A is wrong.** View All Data opens up record access, so its holder can see every Case, and it covers public report folders. It doesn't add other users' personal report folders. In current orgs an admin can see other users' private reports only through a separate permission, Manage All Private Reports and Dashboards, which isn't the permission named in this option.

**Why C is wrong.** The private folder can't be shared. Viewer, Editor and Manager access is granted on shared folders only. There is no way to grant other users access to Emily's personal folder, so this group can't exist.`,
            sources:[
                {l:"Analytics Folder Sharing cheat sheet (reports in a private folder are invisible to everyone except its creator) — Salesforce", u:"https://resources.docs.salesforce.com/210/latest/en-us/sfdc/pdf/salesforce_analytics_folder_sharing_cheatsheet.pdf"},
                {l:"Analytics Folder Sharing, older version (public-folder permissions don't include others' personal folders) — Salesforce", u:"https://resources.docs.salesforce.com/206/5/en-us/sfdc/pdf/salesforce_analytics_folder_sharing_cheatsheet.pdf"},
                {l:"Securing Private Reports and Dashboards (private reports are accessible to the report owner only) — Salesforce Lightning Reporting and Dashboards, Packt", u:"https://subscription.packtpub.com/book/programming/9781788297387/3/ch03lvl1sec16/securing-private-reports-and-dashboards"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"NovaTech Industries has created over 60 custom list views on the Product object to support different product lines. The sales operations team wants each user to see only the list views relevant to their specific product line, without manual intervention for each user. What is the most scalable way to manage list view visibility across this large number of views?",
            options:[
                {k:"A", t:"Share each List View with a Public Group that contains all Users from the relevant Product Line."},
                {k:"B", t:"Share each List View individually with every User who needs access to that View."},
                {k:"C", t:"Share each List View with a Queue representing the Product Line Team."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** A list view can be shared with a set of users instead of everyone, and public groups are one of the supported targets, along with roles and territories. Product lines rarely match the role hierarchy, so a public group per product line is the natural unit. Each of the 60 views is shared once with its group, and after that access is managed only through group membership. When someone joins a product line, moves or leaves, an admin changes the group and no list view has to be edited. Sharing a list view only controls who can pick the view, not which Product records they can see.

**Why B is wrong.** Sharing 60 list views user by user is exactly the manual, per-user work the team wants to avoid. It has to be repeated for every view whenever someone joins, moves or leaves, so it doesn't scale and quickly drifts out of date.

**Why C is wrong.** A queue holds records for a team to work through and is used to route ownership. Salesforce lists public groups, roles, roles and subordinates, and territories as the targets for sharing a list view, and queues aren't among them, so this configuration isn't available.`,
            sources:[
                {l:"SharedTo (list views can be shared to roles, roles and subordinates, and groups) — Salesforce Metadata API", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharedto.htm"},
                {l:"List Share Recipients (groups, roles, territories a list view can be shared with) — Connect REST API", u:"https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_list_share_recipients.htm"},
                {l:"Creating Custom List Views (share with roles, territories or public groups) — Salesforce Ben", u:"https://salesforceben.com/creating-custom-list-views/"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"GreenEnergy Corp has implemented a system where Work Orders for solar panel installations are automatically provisioned immediately upon creation and cannot be modified by sales representatives under any circumstances. What is the optimal approach to enforce this restriction",
            note:"Option A keeps the dump's typo \"form\" (meaning \"from\"). It names the profile, but Edit on Work Order must also be absent from every permission set and permission set group the sales reps hold, because object permissions add up.",
            options:[
                {k:"A", t:"Remove the Edit Permission on the Work Order Object form the Sales Representative Profile."},
                {k:"B", t:"Change the Page Layout Assignment for Work Orders to make all fields Read-Only for Sales Reps."},
                {k:"C", t:"Create a Validation Rule that prevents editing if the Work Order status is \"Provisioned\"."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** "Under any circumstances" calls for object-level security. Without the Edit object permission on Work Order, sales reps can still read work orders (sharing allowing) but can't update them anywhere: on the record page, inline in list views, through mass edit, imports, or the API. The API applies the same object and field security as the user interface. Because work orders are provisioned the moment they are created, there is no window in which reps need to edit them, so they never need the permission. Object permissions are additive, so the permission must also be absent from every permission set and permission set group the reps are assigned.

**Why B is wrong.** Read-only fields on a page layout only change how the record page looks. Reps could still edit through inline list view editing, mass updates or the API, which doesn't apply page layout settings. Users with the Edit Read Only Fields permission can also edit read-only layout fields. A page layout isn't a security control, so it can't guarantee "under any circumstances".

**Why C is wrong.** As described, the rule blocks every edit to a Provisioned work order for every user, including the integration, technicians and admins who may legitimately need to update it. Narrowing it to sales reps means adding a profile check to the formula, and validation rules aren't designed as a security control. They run only when a save is attempted, and they give no read-only experience. The object permission already handles this declaratively and more simply.`,
            sources:[
                {l:"Factors that Affect Data Access (object permissions Read/Edit; the API respects object- and field-level security; UI-only rules are not enforced in the API) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/obj_ref_data_access.htm"},
                {l:"Tips and Hints for Page Layouts and Field-Level Security — Salesforce", u:"https://developer.salesforce.com/docs/atlas.en-us.salesforce_pagelayouts_cheatsheet.meta/salesforce_pagelayouts_cheatsheet/pagelayouts_cheatsheet.htm"},
                {l:"Field Permissions (field-level security restricts access in pages, related lists, list views and reports) — Salesforce Help", u:"https://help.salesforce.com/HTViewHelpDoc?id=admin_fls.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"OmniRetail Group sales representatives frequently need to collaborate with internal support teams (legal, finance, marketing) on customer Accounts. These support teams are consistent across all deals, and sales reps are frustrated by the manual effort required to grant access to each new Account. The Account OWD is Private. How should the architect improve sales reps' productivity while maintaining security?",
            note:"Option A says the support teams are added \"to every new Account\". A default account team belongs to one user. It's added automatically to the accounts that user creates or receives by transfer, once \"Automatically add my default account team\" is checked. So each sales rep, or an admin on their user record, sets up the default team once.",
            options:[
                {k:"A", t:"Configure Default Account Teams to automatically add the Support Teams to every new Account with the appropriate access levels."},
                {k:"B", t:"Create a criteria-based Sharing Rule that grants the Support Teams access to all Accounts based on a standard Field value."},
                {k:"C", t:"Assign the View All Data Permission Set to all Support Users so they can access any Account without Sharing Rules."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** A default account team is a predefined list of colleagues, each with a team role and their own Account, Opportunity and Case access levels. With "Automatically add my default account team to accounts that I create or accounts that are transferred to me" checked, Salesforce adds the legal, finance and marketing members to each new account the rep owns, so the rep no longer grants access account by account. Security stays tight: the Account default remains Private, and the support users get access only to the accounts of the reps they work with, at the level set for each of them, such as Read on the account and none on opportunities.

**Why B is wrong.** A criteria-based rule that matches all accounts on a standard field value effectively opens every account to the support teams. That is far more than the accounts they actually help with, so it weakens the Private model for the sake of convenience. It also can't set different access per team role, and it records nobody's role on the account.

**Why C is wrong.** View All Data ignores sharing entirely. The support users could read every record of every object in the org, not only accounts. It's an admin-level permission, and handing it out to remove a few manual steps is the opposite of maintaining security.`,
            sources:[
                {l:"UserAccountTeamMember (a user's default account team and each member's access levels) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_useraccountteammember.htm"},
                {l:"Sell as a Team (default account team per rep, added automatically or by choice) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/sales-team-collaboration/sell-as-a-team"},
                {l:"Set Up Account Teams (create a default account team, Add Default Team) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/protect-your-data-in-salesforce/set-up-account-teams"},
                {l:"Best Practices for Using Salesforce Account Teams (one default team per user, set under Advanced User Details) — Salesforce Ben", u:"https://www.salesforceben.com/best-practices-for-using-salesforce-account-teams/"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"Global Freight Solutions operates with 80,000 distributor partners who collectively have over 1.2 million users. These distributors need to access the Salesforce community to view closing Opportunities that are assigned to their respective distributor accounts. What license type should be assigned to these distributor users to meet this requirement?",
            options:[
                {k:"A", t:"Partner Community License"},
                {k:"B", t:"Customer Community License"},
                {k:"C", t:"Customer Community Plus License"}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The deciding factor is the Opportunity object. A profile or permission set can't grant an object the user's license doesn't include, and among these three Experience Cloud licenses, only Partner Community includes the sales objects (Leads, Opportunities and Campaigns). It is built for business-to-business relationships such as distributors and resellers. Partner users get roles under their partner account, so opportunities assigned to a distributor's account can be shared with that distributor's users and nobody else.

**Scale consideration.** With 80,000 partner accounts, the number of partner roles matters. Keep the default of one role per partner account. Even then, 80,000 roles exceeds the default limit of 50,000 account roles for Experience Cloud users, so Salesforce Support has to raise it to 100,000. The role count doesn't change which license is needed.

**Why B is wrong.** Customer Community is the high-volume, business-to-consumer license. It scales to very large user numbers, but it has no access to Opportunities and no roles, so distributors couldn't see their closing opportunities with it.

**Why C is wrong.** Customer Community Plus adds roles, sharing rules, and reports and dashboards to Customer Community, but it still doesn't include the sales objects. Better sharing doesn't help when the Opportunity object isn't part of the license.`,
            sources:[
                {l:"Experience Cloud User Licenses (object access by license; Opportunities only for partner-type licenses) — Salesforce Help", u:"https://help.salesforce.com/s/articleView?id=users_license_types_communities.htm&language=en_US&type=0"},
                {l:"Create a Partner Portal (partner users access Opportunities, Leads and Campaigns) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/create_portal_and_users"},
                {l:"Set Up Account Roles and the Role Hierarchy (1 to 3 partner roles per account; 50,000 account roles by default, 100,000 via Support) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/account_roles_hierarchy"},
                {l:"Salesforce Experience Cloud – Licences Deep Dive — Salesforce Ben", u:"https://www.salesforceben.com/salesforce-experience-cloud-licences/"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Apex Financial Services has a team of auditors who are distributed across various departments and regions. These auditors need access to all high-value Opportunity records (those with Amount > $1,000,000) regardless of ownership, but they should not have access to other Opportunities. The Account OWD is Private. What is the most efficient solution to grant the auditors the required access?",
            note:"Option A keeps the dump's typos: \"user criteria-based Sharing Rule\" means \"use a criteria-based Sharing Rule\", and \"share high-Value\" means \"share high-value Opportunities\". The prompt gives the Account OWD, but what matters here is the Opportunity OWD, which has to be Private for the restriction to hold.",
            options:[
                {k:"A", t:"Create a Public Group containing all auditors and user criteria-based Sharing Rule on Opportunities to share high-Value with that Group."},
                {k:"B", t:"Add all auditors to the Opportunity Team for every high-value Opportunity as a standard practice."},
                {k:"C", t:"Place all auditors at the top of the role hierarchy so they inherit access to all subordinate records."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** A criteria-based sharing rule shares records based on a field value instead of the owner, which is exactly what "regardless of ownership" asks for. A rule on Opportunity with the criterion Amount greater than 1,000,000 shares those opportunities, Read Only, with a public group of auditors. A public group fits a team spread across departments and regions, because its members don't have to share a role. The rule is evaluated whenever records change: an opportunity that rises above the threshold is shared automatically, and one that drops below it loses the share. Every other opportunity stays private to the auditors. With the opportunity, they also get read access to its account through implicit sharing.

**Why B is wrong.** Adding every auditor to every high-value opportunity's team is manual, repeated work for each deal. It is easy to miss, and nothing removes the access when an amount drops below the threshold, so it isn't efficient or reliable.

**Why C is wrong.** At the top of the role hierarchy, the auditors would inherit access to every record owned by users below them, not only opportunities above $1,000,000. That breaks "should not have access to other Opportunities". It also distorts the role hierarchy, which should reflect who manages whom.`,
            sources:[
                {l:"Dynamic Data Sharing (criteria-based rule on Amount shared with a public group) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/engineering/2013/01/dynamic-data-sharing-on-force-com"},
                {l:"Sharing Rule Types (criteria-based rules use record values, not owners; available for opportunities) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"},
                {l:"Create Opportunity Sharing Rules (criteria-based rule shared with a group) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/protect-your-data-in-salesforce/create-opportunity-sharing-rules"},
                {l:"Implicit Sharing (read-only access to the parent account through a child opportunity) — Designing Record Access for Enterprise Scale", u:"https://developer.salesforce.com/docs/platform/draes/guide/draes-object-relationships-implicit-sharing.html"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"SecureTech Solutions has implemented Apex managed sharing to grant sales managers access to certain Shipment records. The IT security team is concerned about the risk of improper access being granted through this Apex logic. What should the architect recommend to mitigate this risk and validate the sharing implementation?",
            note:"Option A says \"verify that Sharing Rules are correctly applied\". Here the access comes from Apex managed sharing (share records the code inserts), not from declarative sharing rules, so read it as verifying that the sharing is correctly applied. Option B keeps the dump's typo \"Apes\" (meaning Apex).",
            options:[
                {k:"A", t:"Use the runAs() method in Apex test Classes to simulate different Users and verify that Sharing Rules are correctly applied."},
                {k:"B", t:"Implement the isShareable() method in Apes to enforce record-level Sharing at runtime."},
                {k:"C", t:"Use the isAccessible() method to check Field-Level Security before displaying any field values."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The concern is that the Apex sharing logic could give the wrong people access, so the logic has to be tested against real user contexts. System.runAs() in a test method switches the running user, and that user's record sharing is enforced inside the block. A test can create Shipment records, let the sharing code run, then query them as a sales manager who should see them and as other users who shouldn't. The test checks both cases: the right managers get access and nobody else does. Run on every deployment, these tests catch regressions before they reach production.

**Why B is wrong.** Apex has no isShareable() method that enforces record-level sharing at runtime. Sharing is enforced in code with the with sharing keyword or user-mode database operations. Even those control what the running code can see; they don't check whether Apex managed sharing grants the right access.

**Why C is wrong.** isAccessible() checks object or field permissions for the current user, which is field-level and object-level security. The risk here is record-level access granted by share records. Checking FLS before displaying fields doesn't show whether the wrong users were given access to Shipment records.`,
            sources:[
                {l:"Using the runAs Method (change the user context in test methods so that user's sharing is enforced) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_tools_runas.htm"},
                {l:"Using the with sharing, without sharing, and inherited sharing Keywords — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_keywords_sharing.htm"},
                {l:"Enforce Object and Field Permissions (isAccessible and other describe checks are separate from record sharing) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_perms_enforcing.htm"},
                {l:"Understanding Sharing (Apex managed sharing) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"FinServe Insurance has created a custom Claim object with a master-detail relationship to the Policy object. The Claims Adjuster team needs to access Claim records. However, Claims Adjusters do not own any Policy records and have not been granted access to the Policy object. The Policy OWD is Private. The Claims Adjusters report that they cannot find Claims in list views, reports, or global search. What is the most likely cause of this issue?",
            options:[
                {k:"A", t:"The Claims Adjuster Profile lacks Read Permission on the Claim Object."},
                {k:"B", t:"The Claims Adjusters do not have access to the parent Policy records, which is required because Claims inherit Visibility from their Parent."},
                {k:"C", t:"A Sharing Rule is missing to share Claims directly with Claims Adjuster Team."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** On the detail side of a master-detail relationship, the organization-wide default is Controlled by Parent: a user can see a Claim only if they can see its Policy. Salesforce's rule for viewing a detail record is Read permission on the object plus read access to the related master record. Policy is Private, the adjusters own no policies, and nothing shares policies with them. So every Claim is hidden from them, and list views, reports and global search all return nothing. The fix is to give them access to the relevant Policy records, for example with a sharing rule on Policy, and Read on Policy in their permissions if it's missing.

**Why A is wrong.** A missing Read permission on Claim is possible, but it would show differently: the adjusters couldn't use the Claim tab or object at all. The scenario stresses that they have no access to Policy and that Policy is Private, which points to the inherited record access. Even with Read on Claim, they still wouldn't see any claims until they can see the parent policies.

**Why C is wrong.** A detail object has no sharing model of its own, so you can't create sharing rules, or manual shares, for Claims. Access to claims can only be widened by sharing their Policy records.`,
            sources:[
                {l:"Custom Object Security (viewing a detail record needs Read permission and read access to the related master record) — Salesforce Help", u:"https://help.salesforce.com/HTViewHelpDoc?id=dev_security.htm"},
                {l:"Control Access to Records (Controlled by Parent) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"},
                {l:"Implicit Sharing (not used when sharing on the child is controlled by its parent) — Designing Record Access for Enterprise Scale", u:"https://developer.salesforce.com/docs/platform/draes/guide/draes-object-relationships-implicit-sharing.html"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"EcoEnergy Solutions is building a new Lightning Web Component to improve the user experience for service representatives. The LWC will serve as the view layer, and Apex classes will contain the business logic. The service representatives have varying levels of data access based on their roles. What critical security consideration must the development team address?",
            note:"Option A describes the classic behavior. Since API version 67.0 (Summer '26), Apex runs in user mode by default and classes without a sharing keyword run with sharing. Before that, an @AuraEnabled method called from an LWC with no declaration already ran with sharing. A is kept as correct because declaring with sharing (or inherited sharing) explicitly on controller classes is still the recommended practice. \"Manual sharing checks\" in A is loose wording, and B's \"is Shareable\" isn't an Apex keyword.",
            options:[
                {k:"A", t:"Since Apex runs in System Mode by default, the team must explicitly enforce Record Visibility using with sharing or manual sharing checks."},
                {k:"B", t:"The Team should use the is Shareable keyword in all Apex methods to ensure proper record visibility."},
                {k:"C", t:"The Team must ensure that all Apex Classes are defined as without sharing to allow the LWC to access all necessary data."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The LWC only displays what the Apex controller returns, so the controller has to respect each representative's record access. Apex has long run in system context, where the running user's sharing isn't applied unless the class says so. Declaring the controller classes with sharing makes queries return only the records the user can see through the role hierarchy, sharing rules and other sharing. Object and field permissions are a separate layer, handled with user-mode queries (WITH USER_MODE), Security.stripInaccessible() or describe checks.

**Why B is wrong.** Apex has no "is Shareable" keyword. Record-level security in a class is set with the with sharing, without sharing and inherited sharing keywords.

**Why C is wrong.** without sharing does the opposite of what is needed. The class would return records the representative isn't allowed to see, so the LWC would expose data beyond their role. Salesforce recommends without sharing only for classes that really need system-level access.`,
            sources:[
                {l:"Apex Security and Sharing Model (user mode by default; API 67.0 classes without a declaration run with sharing) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_security_sharing_chapter.htm"},
                {l:"Secure Apex Classes (with sharing sets record-level security, not object or field security) — Lightning Web Components Developer Guide", u:"https://developer.salesforce.com/docs/platform/lwc/guide/apex-security.html"},
                {l:"Use the with sharing, without sharing, and inherited sharing Keywords — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_keywords_sharing.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"OmniHealth Solutions has created a custom Patient_Record__c object. Standard clinical staff can see Patient records in search results, but when they click to view the detail page, only the Patient Name, Created Date, and Last Modified Date fields are visible. When a system administrator accesses the same record, all fields are displayed. What is the most likely cause of this discrepancy?",
            options:[
                {k:"A", t:"The Page Layout assigned to Clinical Staff is configured with only those fields visible."},
                {k:"B", t:"The clinical staff Profile does not have Field-Level Security (FLS) access to the remaining fields on the Patient_Record__c object."},
                {k:"C", t:"A Sharing Rule is missing to grant the clinical staff access to the hidden fields."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** The clue is which fields remain. Name, Created Date and Last Modified Date are system fields whose field-level security can't be removed, so they stay visible whatever the profile allows. Every other field, the ones whose FLS can be turned off, has disappeared. That is the pattern when the clinical staff profile (and their permission sets) give no Read access to the custom fields. The fields a user sees on a detail page are the combination of page layout and field-level security, and the more restrictive setting wins. Admins see everything because their profile has access to all the fields. The fix is to grant Read, or Read and Edit, on the needed fields, preferably through a permission set.

**Why A is wrong.** A page layout could in theory show only those three fields, but a layout built that way would be an unusual design choice. It also wouldn't hide the fields anywhere else: users could still see them in reports, list views and the API, because a page layout isn't security. The fact that exactly the fields FLS can't hide are the ones left points to FLS.

**Why C is wrong.** Sharing rules control which records a user can access, not which fields. The staff already have access to these records, since they find them in search and open the detail page. No sharing rule can reveal fields that field-level security hides.`,
            sources:[
                {l:"Field-Level Security (page layouts and FLS combine; the most restrictive applies) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.224.0.securityImplGuide.meta/securityImplGuide/admin_fls.htm"},
                {l:"Field Permissions — Salesforce Help", u:"https://help.salesforce.com/HTViewHelpDoc?id=admin_fls.htm"},
                {l:"Control Access to Fields (some field permissions are always enabled; FLS is what truly restricts a field) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_fields"},
                {l:"Limit Access to Fields (system-generated fields' security settings can't be modified) — Salesforce Fundamentals", u:"https://developer.salesforce.com/docs/atlas.en-us.200.0.fundamentals.meta/fundamentals/adg_securing_data_field_level_security_try_it_out.htm"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"DataVault Financial needs to store an API encryption key within Salesforce so that it can be accessed by Apex code. However, the key must never be visible to any users, even those with the \"View Setup and Configuration\" permission. Users require this permission for their daily work. How should the architect securely store this confidential key?",
            options:[
                {k:"A", t:"Create a protected Custom Metadata Type containing the encryption key, package it in a Managed Package, and install the package in the Production Org."},
                {k:"B", t:"Create a Custom Metadata Type and restrict access to the Admin Profile so that end Users cannot view the records."},
                {k:"C", t:"Store the encryption key in a Custom Setting and mark it as protected using the \"Protected\" checkbox."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Protection on a custom metadata type only takes effect inside a managed package. Once the protected type and its record are installed from a managed package, only Apex code in the same namespace can read them. Users in the production org can't see the records, including administrators and anyone with View Setup and Configuration, and neither can code written in the org or in other packages. The Apex that uses the key therefore has to ship in the same managed package. Users keep View Setup and Configuration for their daily work, and the key stays hidden.

**Why B is wrong.** Restricting a custom metadata type to the Admin profile still leaves the key readable by admins and by anyone else granted access to the type. In an unpackaged org, protection doesn't hide anything either. The requirement is that no user can see the key, and an access restriction that still lets admins in doesn't meet it.

**Why C is wrong.** The Protected checkbox on a custom setting also only works in a managed package. Marking a custom setting protected in the org itself changes nothing, so the value stays readable by users with access to custom settings, for example through View All Custom Settings. Salesforce's secure-secrets guidance is to keep protected custom settings or metadata inside a managed package.`,
            sources:[
                {l:"Custom Metadata Types: manageability (Protected: in a managed package only Apex in the same namespace can see the type) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/custom_metadata_types_adv/cmt_manageability"},
                {l:"Protect Secrets Using Platform Features (protected custom settings and metadata belong in a managed package) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/secure-secrets-storage/protect-secrets-using-platform-features"},
                {l:"Secure Custom Metadata Types and Custom Settings in Winter '20 (protection only works in a managed package) — Salesforce Admins Blog", u:"https://admin.salesforce.com/blog/2019/secure-custom-metadata-types-and-custom-settings-in-winter-20"},
                {l:"CustomMetadata Class (protected types behave like public ones outside a managed package) — Apex Reference Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_CustomMetadata.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"SecureBank Financial has an internal governance team responsible for conducting regular audits of user account configurations, including profile assignments, role memberships, and login history across the entire Salesforce org. The team needs the ability to review all user records but should not have access to other sensitive data such as Accounts, Opportunities, or Cases. Which permission should be granted to this team to fulfill their audit requirements?",
            note:"Option C says View All Users also shows \"their associated setup details\". It gives Read access to every user record, including each user's profile and role. Opening the profile and role setup pages also needs View Setup and Configuration, and reading other users' login history has generally required Manage Users. C is kept as correct because it is the only option that covers all users without opening Accounts, Opportunities or Cases.",
            options:[
                {k:"A", t:"Read Permission on the User Object via Field-Level Security Settings."},
                {k:"B", t:"View All Data Permission to ensure complete visibility of all system records."},
                {k:"C", t:"View All Users Permission to see all User records and their associated setup details."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** With user sharing, which records a user can see on the User object depends on the User organization-wide default, the role hierarchy and user sharing rules. View All Users is the permission built for this case: it gives Read access to all user records regardless of those sharing settings. The governance team sees every user's profile, role, status and login details. It doesn't touch Accounts, Opportunities, Cases or any other business object, so least privilege is kept.

**Why A is wrong.** Field-level security controls which fields on an object a user can see. It doesn't decide which records are visible. Opening up fields on the User object doesn't let the team see users that user sharing hides from them, so they still couldn't review the whole org.

**Why B is wrong.** View All Data overrides sharing for every object in the org. The team would get exactly the Accounts, Opportunities and Cases they must not see. It's an admin-level permission and breaks least privilege.`,
            sources:[
                {l:"Understanding User Sharing (View All Users gives Read access to all user records regardless of sharing settings) — Salesforce", u:"https://resources.docs.salesforce.com/242/latest/en-us/sfdc/pdf/salesforce_sharing_users_tipsheet.pdf"},
                {l:"Comparing Security Models (View All Data overrides sharing for all objects) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/users_sharing_vs_obj_level_perms.htm"},
                {l:"Understanding Salesforce Administrative Permissions (View All Data scope; login history for all users still needs Manage Users) — Cloud Security Alliance", u:"https://cloudsecurityalliance.org/blog/2020/08/19/saas-security-series-understanding-salesforce-administrative-permissions"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"MediHealth Insurance handles sensitive patient Cases with a Private OWD. When a Case requires legal review, the Case owner selects a specific corporate attorney from a custom lookup field called \"Legal_Counsel__c\". This attorney needs temporary access to the Case record to provide guidance. The attorney selected varies per Case. How should the system grant access to the specific attorney identified in the lookup field?",
            note:"Option A says \"Managed Sharing\", but Apex managed sharing with a custom sharing reason exists only for custom objects. On Case, the trigger inserts a CaseShare with the Manual row cause, which is removed when the case owner changes. The idea of A, an Apex-created share for the user in the lookup field, is still the right one.",
            options:[
                {k:"A", t:"Implement an Apex Trigger that uses Managed Sharing to create a CaseShare record for the User referenced in the Legal_Counsel__c field."},
                {k:"B", t:"Configure a Criteria-based Sharing Rule that shares Cases with the entire Legal Team Role when the Legal_Counsel__c field is populated."},
                {k:"C", t:"Create a Public Group containing all attorneys and use a criteria-based Sharing Rule to share Cases with that group when legal review is requested."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The recipient changes from case to case and is named in a user lookup field. Sharing rules can only target roles, groups and territories, not "whoever is in this field", so the share has to be created in code. A trigger on Case inserts a CaseShare for the user in Legal_Counsel__c, with CaseAccessLevel Read or Edit as the review needs. When the field changes or is cleared, the trigger deletes that share and, if needed, creates one for the new attorney. Access stays temporary and limited to the one attorney on that case. The trigger should also handle ownership changes, because Salesforce removes Manual shares when the owner changes.

**Why B is wrong.** Sharing with the whole Legal Team role gives every attorney in that role, and the people above it, access to the case. These are sensitive patient cases, and only the selected attorney should see this one.

**Why C is wrong.** A public group of all attorneys has the same problem. Every attorney can read every case under legal review, not just the one assigned to it, which breaks least privilege on sensitive data.`,
            sources:[
                {l:"CaseShare (only the Manual row cause can be created; All access level not valid on create) — Salesforce Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/api/sforce_api_objects_caseshare.htm"},
                {l:"Sharing a Record Using Apex (Manual shares are removed when ownership changes) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/api/apex_bulk_sharing_creating_with_apex.htm"},
                {l:"Understanding Sharing (Apex managed sharing; sharing rules grant access to roles and groups) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/api/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"CloudNova Technologies is developing Apex test classes for a custom sharing implementation on the Project__c object. The development team needs to verify that different users with varying roles and permissions receive the correct record access based on the sharing logic. Which Salesforce testing feature should the team use to validate that sharing rules are correctly enforced for different user contexts?",
            note:"Option B keeps the dump's spacing \"is Accessible()\". The method is isAccessible().",
            options:[
                {k:"A", t:"The runAs() System method to execute test code as different Users and verify record visibility."},
                {k:"B", t:"The is Accessible() method to check if the fields are visible to the test User context."},
                {k:"C", t:"The Schema.sObjectType methods to validate Object-Level Permissions for each User."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Testing sharing means checking record access as each kind of user. Inside a test method, System.runAs() switches the running user, and that user's record sharing is enforced in the block. The test creates users with different roles and permissions, creates Project__c records and lets the sharing logic run. Then, inside runAs() for each user, it queries the records and asserts that the right users see them and the others don't. Because it is a test, it runs on every deployment and catches regressions in the sharing logic.

**Why B is wrong.** isAccessible() reports whether the current user can read an object or a field. That is object-level and field-level security, not which Project__c records they can see. A user can pass every isAccessible() check and still be shown records they shouldn't see, or be denied records they should.

**Why C is wrong.** Schema.sObjectType describe methods also answer object-level questions, such as whether the user can read, create or edit Project__c at all. They say nothing about record-level access, which is what the sharing implementation controls.`,
            sources:[
                {l:"Using the runAs Method (change the user context in test methods so that user's sharing is enforced) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_tools_runas.htm"},
                {l:"Enforce Object and Field Permissions (isAccessible and other describe checks are separate from record sharing) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_perms_enforcing.htm"},
                {l:"Understanding Sharing (Apex managed sharing) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"GlobalRetail Partners operates in multiple geographic regions across North America, Europe, and Asia-Pacific. Regional managers and their staff should only see customer Accounts and related information for their specific region. Account records have a Private OWD. The organization has an established role hierarchy that follows the geographic structure. What combination of features should the architect use to achieve this regional data segmentation?",
            note:"Option A only mentions sharing rules for cross-region access. In practice, staff in the same region also need one: the role hierarchy only opens records upward, so peers in the same regional role don't see each other's accounts. That takes a rule sharing accounts owned by the region's role and subordinates with that same role and subordinates. Option A is still the right combination.",
            options:[
                {k:"A", t:"Configure the Role Hierarchy to reflect geographic regions and create Sharing Rules to grant cross-region access only when necessary."},
                {k:"B", t:"Set the Account OWD to Public Read-Only and rely on Page Layouts to limit visibility by region."},
                {k:"C", t:"Use Account Teams to manually add regional Staff to each Account record in their geography."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** This is the standard record-access design. The Private OWD locks accounts down, and a role hierarchy built by region (for example Global, then North America, Europe and Asia-Pacific, each with a manager role above staff roles) opens them upward. Each regional manager automatically sees the accounts owned by their staff, and nothing from the other regions. Sharing rules then add access where the hierarchy doesn't reach: between staff in the same region, and in the exceptional cases where another region needs access. Everything is declarative and follows role membership, so a user who moves region gets the right data when their role changes.

**Why B is wrong.** Public Read-Only lets every user read every account in every region, which is exactly what the requirement forbids. Page layouts only arrange fields on a page; they can't hide records, and the accounts would still appear in list views, reports, search and the API.

**Why C is wrong.** Adding regional staff to each account's team by hand doesn't scale across three regions and many accounts. Every new account, every new hire and every move needs manual updates, and it is easy to leave someone with access they no longer need.`,
            sources:[
                {l:"Create a Role Hierarchy (users see data owned by or shared with users below them; sharing rules for peers and other branches) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_roles"},
                {l:"Tips and Hints for Sharing Data (set OWD, define a role hierarchy, create sharing rules) — Salesforce", u:"https://developer.salesforce.com/docs/atlas.en-us.salesforce_sharing_cheatsheet.meta/salesforce_sharing_cheatsheet/sharing_cheatsheet.htm"},
                {l:"Behind the Scenes of Record Ownership (no default access to records of users in the same role) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/engineering/2013/10/behind-the-scenes-of-record-ownership-in-salesforce"},
                {l:"Tips and Hints for Page Layouts and Field-Level Security — Salesforce", u:"https://developer.salesforce.com/docs/atlas.en-us.salesforce_pagelayouts_cheatsheet.meta/salesforce_pagelayouts_cheatsheet/pagelayouts_cheatsheet.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"EduGlobal Academy delivers training programs across 500 locations worldwide. The Operations team manages course scheduling, venue setup, and trainer assignments, with team members working at the regional level. All Operations team members report to a single Operations Director. The Director needs visibility into all Course_Schedule__c records owned by any member of the Operations team. The Course_Schedule__c object has a Private OWD. How should this be achieved?",
            note:"Option A keeps the dump's typo \"record\" (meaning records). It assumes the Director's role sits above the team members' roles and that \"Grant Access Using Hierarchies\" is left on for Course_Schedule__c. Both are the defaults, but the checkbox can be turned off on custom objects.",
            options:[
                {k:"A", t:"The Operations Director will automatically inherit access to all Course_Schedule__c record owned by Operations team members through the role hierarchy."},
                {k:"B", t:"Create an ownership-based Sharing Rule that shares all Course_Schedule__c records with the Operations Director."},
                {k:"C", t:"Create a Public Group containing all Operations team members and the Director, then share Course_Schedule__c records with that Group."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The role hierarchy already does this. Users at a given role level can view, edit and report on all records owned by or shared with users in roles below them. If the team members' regional roles sit under the Operations Director's role, the Director automatically gets the same access as each team member to their Course_Schedule__c records, with nothing extra to configure. For custom objects, this inheritance comes from "Grant Access Using Hierarchies", which is on by default in the sharing settings and must stay on. New team members and new records are covered automatically, because access follows the role hierarchy.

**Why B is wrong.** Sharing rules share with roles, roles and subordinates, public groups or territories, not with one named user. More importantly, the rule isn't needed, because the hierarchy already gives the Director this access. An extra rule only adds sharing rows to maintain.

**Why C is wrong.** Sharing with a group that holds the whole team gives every team member access to every other member's records. The requirement is visibility for the Director, not opening each regional member's schedules to the rest of the team, so this overshares.`,
            sources:[
                {l:"Create a Role Hierarchy (users see records owned by or shared with users below them; Grant Access Using Hierarchies for custom objects) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_roles"},
                {l:"Tips and Hints for Sharing Data (access above record owners in the hierarchy; sharing rule targets) — Salesforce", u:"https://developer.salesforce.com/docs/atlas.en-us.salesforce_sharing_cheatsheet.meta/salesforce_sharing_cheatsheet/sharing_cheatsheet.htm"},
                {l:"Understanding Sharing (role hierarchy gives users above the same access as users below) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"OmniFleet Logistics is involved in a legal dispute regarding several Order records. The legal team discovered that these records were permanently deleted from the system, and the VP of Operations has mandated that no user should be able to delete Order records going forward. What is the most effective approach to enforce this requirement?",
            note:"Option C keeps the dump's typo \"then\" (meaning \"than\"). Option A covers every user whose access comes from object permissions. Users with Modify All Data, such as system administrators, can still delete any record. To block them too, add a before-delete trigger or a before-delete record-triggered flow with a custom error.",
            options:[
                {k:"A", t:"Remove the Delete Permission on the Order Object from all Profiles and Permission Sets across the organization."},
                {k:"B", t:"Remove Delete button from the Order Page Layout for all Users."},
                {k:"C", t:"Create a Validation Rule that prevents deletion if the Order Status is anything other then \"Draft\"."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The Delete object permission decides whether a user can delete records of an object at all, and it applies everywhere: record pages, list views, mass delete, Data Loader and the API. Object permissions are additive, so removing Delete on Order from every profile, permission set and permission set group ensures that no user gets it from any source. It is declarative and can't be bypassed through another interface.

**Why B is wrong.** Removing the Delete button from the page layout only hides one way to delete. Users with the Delete permission can still delete from list views, with the API or Data Loader, or from another layout or Lightning action. A layout isn't a security control.

**Why C is wrong.** Validation rules run when a record is saved (insert or update), not when it's deleted, so a validation rule can't block a deletion. Even if it could, the rule as written would still allow Draft orders to be deleted, which doesn't meet "no user should be able to delete Order records".`,
            sources:[
                {l:"Factors that Affect Data Access (object permissions: Delete means users can read, edit and delete records of this type) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/obj_ref_data_access.htm"},
                {l:"Tips and Hints for Page Layouts and Field-Level Security — Salesforce", u:"https://developer.salesforce.com/docs/atlas.en-us.salesforce_pagelayouts_cheatsheet.meta/salesforce_pagelayouts_cheatsheet/pagelayouts_cheatsheet.htm"},
                {l:"Using Flow to Prevent Record Deletion (before-delete flow with a custom error, or Apex) — Salesforce Time", u:"https://salesforcetime.com/2023/09/03/using-flow-to-prevent-record-deletion/"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"FinGuard Analytics has a Fraud Investigation team that needs access to Examination_Record__c records (a custom object with Private OWD). Access to these records is controlled by complex Apex managed sharing logic based on multiple criteria. The architect has recommended using Apex managed sharing to meet the requirements. What should the developer do to verify that the sharing logic correctly grants access to the intended users?",
            options:[
                {k:"A", t:"Use the runAs() method in Test Classes to simulate different Users and validate that the correct Share records are created and access is properly enforced."},
                {k:"B", t:"Use the with sharing keyword in Apex Classes to ensure Field-Level Security is automatically enforced."},
                {k:"C", t:"Use the without sharing keyword to bypass Sharing Rules during testing and confirm data availability."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The logic is complex and built on several criteria, so it has to be proven with tests, from two angles. First, the test runs the sharing code and queries Examination_Record__Share to check that the right rows exist: the right UserOrGroupId, access level and custom row cause for each criterion. Second, it uses System.runAs() to switch to each test user, since that user's record sharing is enforced inside the block. It queries the records as an investigator who should see them and as a user who shouldn't, and asserts both results. Run on every deployment, these tests catch any change that breaks the sharing logic.

**Why B is wrong.** with sharing makes a class respect the running user's record sharing. It doesn't enforce field-level security, which needs user-mode queries, stripInaccessible() or describe checks. It also doesn't verify anything: it changes how a class runs, so it doesn't test whether the Apex managed sharing grants the right users access.

**Why C is wrong.** without sharing ignores record sharing, so every record is visible no matter what the sharing logic did. A test written that way would pass even if the logic shared records with the wrong people, which hides the very bug the test should catch.`,
            sources:[
                {l:"Using the runAs Method (change the user context in test methods so that user's sharing is enforced) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_tools_runas.htm"},
                {l:"Use the with sharing, without sharing, and inherited sharing Keywords — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_keywords_sharing.htm"},
                {l:"Understanding Sharing (Apex managed sharing, share objects and row causes) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"HealthBridge Clinics has a custom Patient_Record__c object with OWD set to Public Read-Only. Jennifer is a Regional Manager and is positioned above Dr. Smith in the role hierarchy. However, Jennifer's profile does not have Read permission granted on the Patient_Record__c object. What level of access does Jennifer have to Dr. Smith's Patient records?",
            note:"The answer assumes no permission set or permission set group grants Jennifer Read on Patient_Record__c either. Object permissions add up, so a permission set granting Read would change the answer to Read/Write through the role hierarchy.",
            options:[
                {k:"A", t:"Full Read/Write Access"},
                {k:"B", t:"Read-Only Access"},
                {k:"C", t:"No Access at all"}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** Salesforce checks object permissions before record access. Read, Create, Edit and Delete decide what a user can do with an object's records at all, and sharing can never grant more than they allow. Jennifer has no Read on Patient_Record__c, so she can't see any of its records: no tab, list views, reports, search results or detail pages. The Public Read-Only default and her place above Dr. Smith in the role hierarchy would decide which records she could see, but only once she has the object permission. Without it, they give her nothing.

**Why A is wrong.** With Read and Edit on the object, the role hierarchy would give Jennifer the same access as Dr. Smith, the record owner, so Read/Write on his records. That access is still capped by object permissions, and with no Read permission there is nothing to inherit.

**Why B is wrong.** Public Read-Only would give every user who has Read on the object read access to all its records. Jennifer doesn't have that permission, so the default doesn't apply to her.`,
            sources:[
                {l:"Salesforce Record Access Under the Hood (Read, Create, Edit and Delete object permissions determine what a user can do with an object's records) — Salesforce", u:"https://resources.docs.salesforce.com/260/latest/en-us/sfdc/pdf/salesforce_record_access_under_the_hood.pdf"},
                {l:"Control Access to Records (baseline object permissions come from profile and permission sets; OWD and role hierarchy come after) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"},
                {l:"Platform Sharing Architecture (profiles and permission sets provide object-level security) — Salesforce Architects", u:"https://architect.salesforce.com/fundamentals/platform-sharing-architecture"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"EcoCommunity Hub has a Customer Community implementation where external users collaborate on sustainability projects. The community administrator is considering disabling the \"Site User Visibility\" setting in Sharing Settings. Which community functionality would be directly affected by this configuration change?",
            note:"Option A is cut short in the dump: it should end \"view other External Community Users.\" Salesforce describes the setting as letting site members be seen by all other users in their sites, which also covers internal users who are members of the site. A is kept as correct because external users seeing each other is the main thing it controls.",
            options:[
                {k:"A", t:"The ability for External Community Users to search for and view other External Community."},
                {k:"B", t:"The ability for External Community Users to search for Internal Salesforce Users."},
                {k:"C", t:"The ability for External Community Users to update their own Profile information and preferences."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Site User Visibility (formerly Community User Visibility) is a user-visibility setting in Sharing Settings. When it is selected, members of an Experience Cloud site can see the other members of that site, whatever the User organization-wide defaults say. This is what lets community users find each other in search, people lists and feeds and open each other's profiles to collaborate. When it's disabled, external users see only themselves and users above them in the role hierarchy, unless other user sharing (such as Portal User Visibility for users of the same account) grants more. In a community built for collaboration between external users, that is the feature that changes.

**Why B is wrong.** Whether external users can find internal users is mainly governed by the User object's external sharing default and user sharing rules. Internal users who are members of the site are also covered by Site User Visibility, but searching internal users in general isn't what this setting is about.

**Why C is wrong.** Users can always see and edit their own user record and preferences. Visibility settings control which other users someone can see, not access to their own profile.`,
            sources:[
                {l:"Restoring User Visibility Defaults (Community User Visibility lets site members be seen by all other users in their sites) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.204.0.securityImplGuide.meta/securityImplGuide/security_sharing_users_disabling.htm"},
                {l:"Restoring User Visibility Defaults, later version (with visibility off, external users see themselves and users above them) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.222.0.securityImplGuide.meta/securityImplGuide/security_sharing_users_disabling.htm"},
                {l:"Enable Community User Visibility (site users in the same site can see each other regardless of OWD) — Cortex posture rule documentation", u:"https://cortex-docs.paloaltonetworks.com/posture-rules/cloud-saas-active-directory-posture-rules/cortex-posture-query-based-rules/finding-rules-by-name/enable-community-user-visibility"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Precision Manufacturing uses Apex managed sharing to grant Quality Control engineers access to Quality_Issue__c records based on product categories. The sharing logic uses Apex triggers to insert records into the Quality_Issue__cShare object. The IT team is concerned that when the record owner changes, the QC engineers might lose access. How should the architect ensure that managed sharing persists through ownership changes?",
            note:"The prompt's \"Quality_Issue__cShare\" should be Quality_Issue__Share: a custom object's share object drops the c. Option C keeps the dump's typos \"user it\" (meaning \"use it\") and \"reccords\" (records).",
            options:[
                {k:"A", t:"Create Share records with RowCause set to \"Manual\" so they are independent of the record Owner."},
                {k:"B", t:"Use the with sharing keyword on the Apex Class to automatically maintain Share records."},
                {k:"C", t:"Define a custom Apex Sharing reason for the Quality_Issue__c Object and user it in the Share reccords."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** When a record's owner changes, Salesforce deletes the share rows whose row cause is Manual, which is the default when Apex inserts a share without setting one. An Apex sharing reason, defined on the custom object (here something like Product_Category__c), gives the code its own row cause. Shares written with RowCause = Schema.Quality_Issue__Share.RowCause.Product_Category__c survive ownership changes. Only code can change them, and they show the reason in the record's sharing list. The trigger should still update or remove these shares when a record's product category changes, and an Apex managed sharing recalculation class can rebuild them in bulk.

**Why A is wrong.** It's the opposite of what happens. Manual is the default row cause for Apex-created shares, and Manual shares are exactly the ones Salesforce deletes when the owner changes. That's the access loss the IT team is worried about.

**Why B is wrong.** with sharing only controls whether a class respects the running user's record access when it queries or changes data. It doesn't create, keep or protect share rows, so it does nothing about shares being removed when the owner changes.`,
            sources:[
                {l:"Sharing a Record Using Apex (Manual shares are removed when ownership changes; Apex sharing reasons; __Share naming) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_creating_with_apex.htm"},
                {l:"Protecting Force.com Custom Sharing Code (owner change deletes manual shares; use Apex sharing reasons) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/engineering/2013/02/protecting-force-com-custom-sharing-code"},
                {l:"Sample Scenarios (an owner change deletes sharing rows with the Manual row cause) — Salesforce Record Access Under the Hood", u:"https://developer.salesforce.com/docs/platform/salesforce-record-access-under-the-hood/guide/uth-examples.html"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"GlobalMedia Corp has implemented a private sharing model for its Advertising_Campaign__c object. The marketing team needs to grant access to campaign records based on the organizational structure. When creating a sharing rule for this object, which target entity can be directly selected to receive the shared access?",
            options:[
                {k:"A", t:"Public Groups containing the relevant Users."},
                {k:"B", t:"Individual Users by selecting them from a User Lookup."},
                {k:"C", t:"User Profiles that should receive the Shared Access."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** A sharing rule shares records with groups of users, not with individuals. The targets you can pick are public groups, roles, roles and subordinates (internal, or internal and portal), and territories where territory management is used. A public group holding the marketing users, which can itself contain roles or other groups that mirror the organizational structure, is a valid target and the only one among these options. Membership is then managed in the group, and the rule picks up changes automatically.

**Why B is wrong.** Sharing rules can't target a single user picked from a lookup. To share a record with one person, you'd use manual sharing, a team, or Apex managed sharing. To use a sharing rule, put the user in a public group and share with the group.

**Why C is wrong.** Profiles control object and field permissions, not record sharing, and they aren't available as sharing rule targets. Users who share a profile would have to be gathered in a public group, or matched to a role, to be targeted by a rule.`,
            sources:[
                {l:"Define Sharing Rules (share with groups of users defined by role, territory or public group) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_sharing_rules"},
                {l:"Tips and Hints for Sharing Data (roles, roles and subordinates, public groups as sharing targets) — Salesforce", u:"https://developer.salesforce.com/docs/atlas.en-us.salesforce_sharing_cheatsheet.meta/salesforce_sharing_cheatsheet/sharing_cheatsheet.htm"},
                {l:"Understanding Sharing (sharing rules give a role or group access; manual sharing for individuals) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"EduTech Institute has implemented a Salesforce Customer Community for its students, who are assigned Customer Community licenses. Students need to view Cases that are related to the Account they are associated with (their educational institution). What is the most efficient and declarative sharing technique to grant students access to these Cases?",
            note:"Option C is garbled in the dump: \"a criteria-based Sharing Rule on Cases records with a Public Group\" means a criteria-based sharing rule on Cases that shares records with a public group.",
            options:[
                {k:"A", t:"Create a Sharing Set that automatically shares Cases with Community Users based on their relationship to the Account."},
                {k:"B", t:"Write an Apex Trigger that uses Managed Sharing to share Cases with each student based on Account membership."},
                {k:"C", t:"Create a criteria-based Sharing Rule on Cases records with a Public Group containing all students."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Customer Community is a high-volume license. Its users have no roles and don't take part in the role-based sharing model, and sharing sets are the tool Salesforce provides to give them record access. A sharing set is applied to the students' profiles and holds an access mapping on Case: grant Read access where the user's Account matches the case's Account. Each student then sees all cases of their institution, new students get access as soon as they are created, and nothing has to be coded or maintained.

**Why B is wrong.** It isn't declarative, so it fails "most efficient and declarative" straight away. It also doesn't work as described: Apex managed sharing with a custom sharing reason exists only for custom objects, so a trigger on Case could only write Manual shares. High-volume users aren't covered by share rows the way role-based users are, and Salesforce points to sharing sets and share groups for them.

**Why C is wrong.** High-volume users can't be added to public groups and aren't included in sharing rules, so a group "containing all students" can't be built for this license. Even with a license that allows it, sharing every matching case with all students would let students see other institutions' cases, while they should only see their own institution's.`,
            sources:[
                {l:"Use Site-Specific Sharing (sharing set with a Case access mapping: user account matches case account) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/external_user_sharing"},
                {l:"SharingSet (grants community users access to cases related to their account; licenses that support it) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingset.htm"},
                {l:"A Guide to Sharing Architecture (high-volume users don't use the sharing model; use sharing sets or share groups) — Salesforce Developers", u:"https://developer.salesforce.com/page/A_Guide_to_Sharing_Architecture"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"SolarGrid Energy has an automated system that provisions Work_Order__c records immediately upon creation. These work orders contain critical system configuration data and must never be modified by sales representatives under any circumstances. What is the optimal approach to enforce this restriction across all interfaces?",
            note:"Option A names the profile, but Edit on Work_Order__c must also be absent from every permission set and permission set group the sales reps hold, because object permissions add up.",
            options:[
                {k:"A", t:"Remove the Edit Permission on the Work_Order__c Object from the Sales Representative Profile."},
                {k:"B", t:"Configure a Validation Rule that prevents editing if the Work_Order__c Status is \"Provisioned\"."},
                {k:"C", t:"Change the Page Layout assignment for Work_Order__c to make all fields Read-Only for Sales Reps."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** "Under any circumstances" and "across all interfaces" call for object-level security. Without the Edit object permission on Work_Order__c, sales reps can still read work orders (sharing allowing) but can't update them anywhere: on the record page, inline in list views, through mass edit, imports, or the API. The API applies the same object and field security as the user interface. Because work orders are provisioned the moment they are created, reps never need to edit them, so they never need the permission. Object permissions are additive, so the permission must also be absent from every permission set and permission set group the reps are assigned.

**Why B is wrong.** As described, the rule blocks every edit to a Provisioned work order for every user, including the automated system, technicians and admins who may legitimately need to update it. Narrowing it to sales reps means adding a profile check to the formula, and validation rules aren't designed as a security control. They run only when a save is attempted, and they give no read-only experience. The object permission already handles this declaratively and more simply.

**Why C is wrong.** Read-only fields on a page layout only change how the record page looks. Reps could still edit through inline list view editing, mass updates or the API, which doesn't apply page layout settings. Users with the Edit Read Only Fields permission can also edit read-only layout fields. A page layout isn't a security control, so it can't enforce the restriction "across all interfaces".`,
            sources:[
                {l:"Factors that Affect Data Access (object permissions Read/Edit; the API respects object- and field-level security; UI-only rules are not enforced in the API) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/obj_ref_data_access.htm"},
                {l:"Tips and Hints for Page Layouts and Field-Level Security — Salesforce", u:"https://developer.salesforce.com/docs/atlas.en-us.salesforce_pagelayouts_cheatsheet.meta/salesforce_pagelayouts_cheatsheet/pagelayouts_cheatsheet.htm"},
                {l:"Field Permissions (field-level security restricts access in pages, related lists, list views and reports) — Salesforce Help", u:"https://help.salesforce.com/HTViewHelpDoc?id=admin_fls.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"HealthCorp Medical has a custom Employee_Feedback__c object where employees submit confidential feedback. This feedback is highly sensitive, and the organization has determined that no manager should be able to view feedback records submitted by their direct reports. The Employee_Feedback__c object has a Private OWD and no sharing rules configured. What configuration change will prevent managers from accessing their subordinates' feedback records?",
            note:"Option B keeps the dump's typo \"Emlployee_Feedback__c\" (meaning Employee_Feedback__c). Its idea of removing permissions \"using Permission Sets\" doesn't work either, because permission sets can only add access.",
            options:[
                {k:"A", t:"Set the Employee_Feedback__c Object's OWD to Private and disable the \"Grant Access Using Hierarchies\" option in Sharing Settings."},
                {k:"B", t:"Remove all Object Permission on Emlployee_Feedback__c from Manager Profiles using Permission Sets."},
                {k:"C", t:"Implement an Apex Trigger that deletes Share records for Managers every time a feedback record is created."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** With a Private default and no sharing rules, the only path from an employee's feedback to their manager is the role hierarchy, which gives users above the owner the same access as the owner. For custom objects, that inheritance can be switched off: in Sharing Settings, deselect "Grant Access Using Hierarchies" for Employee_Feedback__c. The default is already Private, so A's real change is the checkbox. Once it's off, each employee sees only their own feedback, and managers see their reports' feedback only if something else explicitly shares it with them, which nothing here does.

**Why B is wrong.** Permission sets can only add permissions; they can't remove what a profile grants. And taking all object access away from managers would also stop them submitting and seeing their own feedback. The problem is record visibility through the hierarchy, not object permissions.

**Why C is wrong.** Role hierarchy access isn't stored as share records. Salesforce derives it at runtime, so there are no manager share rows for a trigger to delete. Even if there were, writing code to undo built-in sharing is fragile, while a declarative setting already exists for exactly this case.`,
            sources:[
                {l:"Locking Down Record Access in Salesforce (Private plus deselect Grant Access Using Hierarchies on a custom object) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/2013/12/locking-down-record-access-in-salesforce"},
                {l:"Create a Role Hierarchy (Grant Access Using Hierarchies can be disabled for custom objects) — Trailhead", u:"https://trailhead.salesforce.com/data_security/data_security_roles"},
                {l:"Understanding Sharing (role hierarchy access is derived at runtime and not stored in sharing records) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/api/apex_bulk_sharing_understanding.htm"},
                {l:"Permission sets add object access but cannot remove it — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/feed/0D5KX00000j8tmz0AA"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"OmniRetail Group has identified a group of senior sales executives who specialize in rescuing high-value, at-risk deals. These executives need to access filtered Opportunity list views that highlight large, problematic Opportunities. The list views should be visible only to this specialized group. What is the most scalable and maintainable approach to restrict access to these list views?",
            options:[
                {k:"A", t:"Share the List Views with a Public Group that contains all the specialized executives."},
                {k:"B", t:"Share the List Views directly with each specialized executive individually."},
                {k:"C", t:"Share the List Views with the entire Sales Role and use Role-based visibility."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** A list view can be shared with a set of users instead of everyone, and public groups are one of the supported targets, along with roles and territories. A public group holding the specialized executives is the most scalable choice. Each list view is shared once with the group, and access is then managed only through its membership. When an executive joins or leaves the deal-rescue team, an admin updates the group and none of the list views needs editing. The same group can also be reused for other things these executives need, such as sharing rules. Sharing a list view only controls who can pick it. Executives still see only the Opportunities their own record access allows.

**Why B is wrong.** Sharing each list view with every executive one by one doesn't scale and is hard to maintain. Every addition or departure means editing each list view, and the lists easily drift out of date.

**Why C is wrong.** The Sales role holds every sales user and manager, not only the deal-rescue specialists. Sharing with it would show the views to people who shouldn't see them, which defeats the restriction. A role reflects where someone sits in the hierarchy, not membership in a specialist team.`,
            sources:[
                {l:"Creating Custom List Views (share with roles, territories or public groups; Manage Public List Views permission) — Salesforce Ben", u:"https://salesforceben.com/creating-custom-list-views/"},
                {l:"Create a Custom List View (Visible to certain groups of users) — Salesforce Help", u:"https://help.salesforce.com/apex/HTViewHelpDoc?id=customviews.htm"},
                {l:"SharedTo (sharing access for a list view or a folder) — Salesforce Metadata API", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharedto.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"NovaTech Systems has deployed a custom Lightning component that displays employee Equipment_Assignment__c records. The component uses an Apex controller class. The Equipment_Assignment__c object has a Private OWD, and field-level security has been configured so that the monthly_charge__c field should only be visible to managers. However, all employees can see the monthly_charge__c field when viewing assignment records. What security enforcement did the development team likely miss?",
            note:"This describes classic Apex, which ran in system mode for object and field permissions. Since API version 67.0 (Summer '26), Apex runs in user mode by default, so a controller on a current API version would already respect field-level security. Today the usual tools are WITH USER_MODE queries or Security.stripInaccessible(), and isAccessible() checks still work. Option C keeps the dump's typo \"enfore\" (meaning enforce).",
            options:[
                {k:"A", t:"Implementing Field-Level Security checks using the isAccessible() method before displaying Field Values."},
                {k:"B", t:"Using the runAs() method in Test Classes to verify Field-Level Permissions."},
                {k:"C", t:"Adding the with sharing keyword to the Apex Class to enfore Record-Level sharing."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The symptom is a field leak, not a record leak. Employees see only their own records but see a field that field-level security hides from them. That happens when the Apex controller queries the field in system mode and returns it to the component without checking the user's field permissions. The fix is to enforce FLS in the controller. One way is to check Schema.sObjectType.Equipment_Assignment__c.fields.monthly_charge__c.isAccessible() before returning the value. Others are to query WITH USER_MODE or strip inaccessible fields with Security.stripInaccessible(). Managers then still see the field, and everyone else doesn't.

**Why B is wrong.** runAs() is for test methods. It can help prove that the controller respects field-level security, but it doesn't enforce anything for real users. The leak in production stays until the controller itself checks the permissions.

**Why C is wrong.** with sharing enforces record-level sharing, which decides which Equipment_Assignment__c records a user can see. It doesn't enforce field-level security. The problem here is a hidden field becoming visible, so adding with sharing wouldn't hide monthly_charge__c.`,
            sources:[
                {l:"Enforce Object and Field Permissions (isAccessible and other describe checks; user mode) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_perms_enforcing.htm"},
                {l:"Secure Apex Classes (with sharing sets record-level security, not object or field security; API 67.0 user mode) — Lightning Web Components Developer Guide", u:"https://developer.salesforce.com/docs/platform/lwc/guide/apex-security.html"},
                {l:"Apex Security and Sharing Model (user mode by default) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_security_sharing_chapter.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"WealthBridge Financial has a custom \"Ultra_High_Net_Worth__c\" checkbox field on the Contact object. This field identifies clients who qualify for exclusive wealth management services. The field should only be visible to Private Wealth Advisors. Other banking staff, including branch tellers and loan officers, must not see this field under any circumstances. What is the recommended approach to enforce this restriction?",
            note:"Option A keeps the dump's typo \"Visibile\" (meaning Visible, the profile term; it's Read in permission sets). Salesforce now recommends granting field access through a permission set rather than the profile, but the principle, field-level security, is the same.",
            options:[
                {k:"A", t:"Configure Field-Level Security on the Ultra_High_Net_Worth__c Field to grant Visibile Access only to the Private Wealth Advisor Profile."},
                {k:"B", t:"Remove the Ultra_High_Net_Worth__c Field from all Page Layouts except the one assigned to the Private Wealth Advisors."},
                {k:"C", t:"Create a separate Record Type for ultra-high-net-worth contacts and conditionally display the field based on record type."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** "Must not see this field under any circumstances" calls for field-level security, the security control for individual fields. With Read access on Ultra_High_Net_Worth__c granted only to the Private Wealth Advisors, the field is hidden from everyone else everywhere: record pages, related lists, list views, reports, search results and the API. Tellers and loan officers can still work with the Contact records themselves, just without that field.

**Why B is wrong.** Page layouts only decide what appears on the record page. Users who still have field access through FLS can see the field in reports, list views, search results, related lists and the API. Salesforce says page layouts should never be used to restrict access to sensitive data.

**Why C is wrong.** Record types control which page layout and picklist values a record uses. They don't secure fields either. Tellers could still see the field through reports, list views or the API, and every record would need the right record type to have any effect. It adds complexity without providing security.`,
            sources:[
                {l:"Control Access to Fields (use field-level security to be sure a user can't access a field) — Trailhead", u:"https://trailhead.salesforce.com/data_security/data_security_fields"},
                {l:"Field Permissions (restrict access in detail pages, related lists, list views and reports) — Salesforce Help", u:"https://help.salesforce.com/HTViewHelpDoc?id=admin_fls.htm"},
                {l:"Page layouts should never be used to restrict access to sensitive data — Salesforce Developers", u:"https://developer.salesforce.com/docs/atlas.en-us.196.0.fundamentals.meta/fundamentals/adg_simple_app_adv_page_layout.htm"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"Apex Logistics has created over 60 custom list views on the Shipment__c object to support different regional operations teams. Each region should only see list views relevant to their geographic area. The operations manager wants to minimize administrative overhead when managing view visibility. How should UC hide list views that are not relevant to users across these multiple regions?",
            note:"The question says \"UC\", a leftover from a Universal Containers version of this question; read it as Apex Logistics. Another version of this question offers roles instead of a public group, and either is a valid list-view share target. Roles fit when regions match the role hierarchy, public groups when they don't.",
            options:[
                {k:"A", t:"Share each List View with a Public Group representing the appropriate region."},
                {k:"B", t:"Share each List View with a queue representing the Regional Team."},
                {k:"C", t:"Share each List View individually with every User in each region."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** A list view can be shared with a set of users instead of everyone, and public groups are one of the supported targets, along with roles, roles and subordinates, and territories. One public group per region, holding that region's operations users, keeps the overhead low. Each of the 60 views is shared once with its region's group, and after that, visibility is managed only through group membership. A new hire in the Europe group sees the Europe views right away, and someone who changes region is moved between groups without editing any list view. Sharing a list view only controls who can pick it. Users still see only the Shipment__c records their own access allows.

**Why B is wrong.** A queue holds records for a team to work through and is used to route ownership. Salesforce lists public groups, roles, roles and subordinates, and territories as the targets for sharing a list view, and queues aren't among them, so this configuration isn't available.

**Why C is wrong.** Sharing 60 list views with every user one by one is the manual, per-user work the operations manager wants to avoid. It has to be repeated each time someone joins, moves or leaves, so it doesn't scale.`,
            sources:[
                {l:"SharedTo (list views can be shared to roles, roles and subordinates, and groups) — Salesforce Metadata API", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharedto.htm"},
                {l:"List Share Recipients (groups, roles, territories a list view can be shared with) — Connect REST API", u:"https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_list_share_recipients.htm"},
                {l:"Creating Custom List Views (share with roles, territories or public groups) — Salesforce Ben", u:"https://salesforceben.com/creating-custom-list-views/"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"FraudShield Analytics has a team of investigators who need access to Suspicious_Activity__c records (a custom object with Private OWD). The architect has recommended using Apex managed sharing to implement complex access rules based on multiple criteria. What should the developer do to ensure the managed sharing logic correctly grants appropriate access to different users?",
            note:"Option C keeps the dump's typo \"keywork\" (meaning keyword).",
            options:[
                {k:"A", t:"Use the runAs() system method in Test Class to simulate different User contexts and validate the Sharing logic."},
                {k:"B", t:"Use the with sharing keyword on the Apex Class to enforce Sharing Rules at runtime."},
                {k:"C", t:"Use the without sharing keywork on the Apex Class to bypass Sharing Rules during testing."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Complex sharing logic built on several criteria has to be proven with tests. Inside a test method, System.runAs() switches the running user, and that user's record sharing is enforced in the block. The test creates investigators and other users, creates Suspicious_Activity__c records and lets the sharing logic run. It can check the Suspicious_Activity__Share rows (user, access level, Apex sharing reason). Then, inside runAs() for each user, it queries the records and asserts that the right investigators see them and nobody else does. Run on every deployment, these tests catch any change that breaks the sharing logic.

**Why B is wrong.** with sharing makes a class respect the running user's record sharing when it queries or changes data. It doesn't check or prove anything: it changes how a class runs, but it doesn't show whether the Apex managed sharing grants the right users access.

**Why C is wrong.** without sharing ignores record sharing, so every record is visible no matter what the sharing logic did. A test written that way would pass even if the logic shared records with the wrong people, which hides the very bug the test should catch.`,
            sources:[
                {l:"Using the runAs Method (change the user context in test methods so that user's sharing is enforced) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_tools_runas.htm"},
                {l:"Use the with sharing, without sharing, and inherited sharing Keywords — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_keywords_sharing.htm"},
                {l:"Understanding Sharing (Apex managed sharing, share objects and row causes) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"OmniCorp Solutions has created a public group named \"Account Reviewers\" containing a select team of users who need to review inactive customer Accounts. The organization has a Private sharing model for Accounts, and a sharing rule was configured to share all inactive Accounts with this public group. However, several members of the group report they cannot see any Account records. What is the most likely underlying issue causing this access problem?",
            note:"Option A names the profiles, but Read on Account can also come from a permission set or permission set group. The issue is that the affected users have no Read on Account from any source.",
            options:[
                {k:"A", t:"The Profiles assigned to the affected Users lack Read Permission on the Account Object."},
                {k:"B", t:"The Account records are owned by Users at a higher level in the Role Hierarchy."},
                {k:"C", t:"The Page Layout assigned to the affected Users is different from the Account Owner's Layout."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The clue is "cannot see any Account records". A sharing rule only opens up records on an object the user can already access. Object permissions from profiles and permission sets are checked first, and sharing can never grant more than they allow. If some group members have no Read permission on Account, the rule's shares don't help them. They can't see any account at all: no tab, list views, search results or reports. The members who can see the inactive accounts are the ones whose profile or permission sets include Read on Account. The fix is to grant Read on Account, ideally through a permission set assigned to the reviewers.

**Why B is wrong.** Ownership doesn't matter for a criteria-based sharing rule. It shares every matching record with the group, whoever owns it and wherever the owner sits in the hierarchy. A sharing rule exists precisely to open records that the hierarchy doesn't give users.

**Why C is wrong.** Page layouts arrange fields and buttons on the record page. They don't decide whether a user can see a record, so a different layout can't hide every Account from the reviewers.`,
            sources:[
                {l:"Tips and Hints for Sharing Data (profiles and permission sets set object permissions first; record access comes after) — Salesforce Developer Docs", u:"https://developer.salesforce.com/docs/atlas.en-us.salesforce_sharing_cheatsheet.meta/salesforce_sharing_cheatsheet/sharing_cheatsheet.htm"},
                {l:"Define Sharing Rules (rules extend access for Private or Public Read Only objects; Read-Only or Read/Write) — Trailhead", u:"https://trailhead.salesforce.com/en/content/learn/modules/data_security/data_security_sharing_rules"},
                {l:"Object access comes only from profiles and permission sets; a sharing rule does not add object permissions — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/topics/sharingrules"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"Universal Containers uses the standard Case object to track various support requests sent to servicing agents. Currently, the Case object has more than 400 fields. Eight different types of case processes have been established, each with a unique combination of statuses. The Director of Customer Service wants to ensure that servicing agents see only the required information specific to the case type they are addressing. Which option is recommended to implement this requirement?",
            note:"Both options can technically work, and either way the eight case types need Case record types with their own support processes to get their own Status values. A is kept as the recommended answer because Dynamic Forms, available for Case since Spring '23, is Salesforce's current approach for showing only relevant fields. B is the classic approach, and some older answer keys pick it. Neither option is a security control: hidden fields stay reachable through reports and the API unless field-level security hides them.",
            options:[
                {k:"A", t:"Use Dynamic Forms with different field sections representing the relevant fields per case type, and control visibility of sections by Case Record Type value."},
                {k:"B", t:"Use different Page Layouts per case type, each representing the relevant fields per case type."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The eight case types need Case record types, each with its own support process for its Status values. Dynamic Forms then breaks the Record Detail component into individual field sections on one Lightning record page. Each section holds the fields relevant to one case type and has a visibility rule on the Case Record Type, so agents see only the section for the case they're working on. One page replaces eight layouts, and with more than 400 fields, rendering only the visible sections helps page load time. Visibility rules can also use other conditions later, such as Status or the user's profile, without new layouts.

**Why B is wrong.** Eight page layouts, one per record type, also show only the relevant fields, and it's the classic way to do it. It isn't the recommended option here. Every field change has to be repeated across up to eight large layouts, a layout can't adapt within a case type (for example by Status), and each layout renders its whole detail section. Dynamic Forms covers the same need with less maintenance and more flexibility.`,
            sources:[
                {l:"Get Started with Dynamic Forms (Dynamic Forms breaks the Record Detail into field and section components; supported LWC objects) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder/get-started-with-dynamic-forms-lab"},
                {l:"Enhance Case and Lead Record Pages with Dynamic Forms (Spring '23) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/administrator-certification-maintenance-spring-23/get-hands-on-with-enhance-record-pages-with-dynamic-forms"},
                {l:"3 Ways to Drive Productivity with Dynamic Forms (GA for LWC-enabled standard objects) — Salesforce Admins Blog", u:"https://admin.salesforce.com/blog/2023/3-ways-to-drive-productivity-with-dynamic-forms"},
                {l:"Create Support Processes for Cases (record types, page layouts and support processes per case type) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/set-up-case-escalation-entitlements/create-support-processes-cases"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"Universal Containers has selected a small and diverse group of users to review inactive accounts. Given the Private sharing model, a public group was created and made available to this group of users. A sharing rule was created to make inactive accounts visible to the public group. However, some of these users are reporting they do not see any of the accounts that were shared with the public group. What is the underlying issue for these users?",
            note:"Option B names the profiles, but Read on Account can also come from a permission set or permission set group. The issue is that the affected users have no Read on Account from any source.",
            options:[
                {k:"A", t:"The accounts are owned by users higher in the Role Hierarchy."},
                {k:"B", t:"The users are in profiles that have no access to the Account object."},
                {k:"C", t:"The page layout assigned to these users is different than the Account owner."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** The clue is that some users don't see any of the shared accounts. A sharing rule only opens up records on an object the user can already access. Object permissions from profiles and permission sets are checked first, and sharing can never grant more than they allow. Users whose profile, and permission sets, give no Read on Account get nothing from the rule. They can't see any account at all: no tab, list views, search results or reports. The other members of the "small and diverse" group, on different profiles that include Read on Account, see the inactive accounts as expected. The fix is to grant Read on Account, ideally through a permission set assigned to the reviewers.

**Why A is wrong.** Ownership doesn't matter for a criteria-based sharing rule. It shares every matching record with the group, whoever owns it and wherever the owner sits in the hierarchy. A sharing rule exists precisely to open records that the hierarchy doesn't give users.

**Why C is wrong.** Page layouts arrange fields and buttons on the record page. They don't decide whether a user can see a record, so a different layout can't hide every Account from the reviewers.`,
            sources:[
                {l:"Tips and Hints for Sharing Data (profiles and permission sets set object permissions first; record access comes after) — Salesforce Developer Docs", u:"https://developer.salesforce.com/docs/atlas.en-us.salesforce_sharing_cheatsheet.meta/salesforce_sharing_cheatsheet/sharing_cheatsheet.htm"},
                {l:"Control Access to Records (baseline object permissions come from profile and permission sets; OWD and sharing come after) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"},
                {l:"Define Sharing Rules (rules extend access for Private or Public Read Only objects) — Trailhead", u:"https://trailhead.salesforce.com/en/content/learn/modules/data_security/data_security_sharing_rules"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"The finance team at Universal Containers usually does not have access to account and contact records. A finance analyst was temporarily given opportunity access for a big deal to help with tax calculation. However, she can now also access account and contact records. What is causing this issue?",
            note:"The contacts are part of the same chain. Implicit sharing gives her read access to the opportunity's parent account, and if Contact sharing is Controlled by Parent, read access to the account lets her read its contacts. Contacts don't get access from the opportunity directly, which is why C is wrong.",
            options:[
                {k:"A", t:"Account records can be accessed due to implicit sharing from Opportunity."},
                {k:"B", t:"Account records can be accessed due to Role Hierarchy."},
                {k:"C", t:"Contact records can be accessed due to implicit sharing from Opportunity."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Salesforce has built-in implicit sharing between an account and its child records. Parent implicit sharing gives a user read-only access to an account when they have access to one of its child opportunities, cases or contacts. Once the analyst was given access to the opportunity, she automatically got read access to its account, and nobody set that up explicitly. The contacts follow from the account: with Contact sharing set to Controlled by Parent, anyone who can read an account can read its contacts. Implicit sharing can't be switched off. To limit her access, give her access to the opportunity only for as long as needed, and remove it afterwards.

**Why B is wrong.** The role hierarchy opens records upward to users above the owner. A finance analyst borrowed for one deal isn't above the sales reps who own these accounts, and nothing in the scenario changed her role. The new access started exactly when she got the opportunity, which points to implicit sharing.

**Why C is wrong.** There is no implicit sharing from an opportunity to contacts. Opportunities and contacts are both children of the account, and implicit sharing only runs between a child and its parent account. Her contact access comes through the account (Controlled by Parent), not directly from the opportunity.`,
            sources:[
                {l:"Implicit Sharing (read-only access to the parent account for a user with access to a child opportunity) — Designing Record Access for Enterprise Scale", u:"https://developer.salesforce.com/docs/platform/draes/guide/draes-object-relationships-implicit-sharing.html"},
                {l:"Access Grants (built-in sharing: child access gives access to the parent account, and account access gives access to its children) — Salesforce Record Access Under the Hood", u:"https://developer.salesforce.com/docs/platform/salesforce-record-access-under-the-hood/guide/uth-grants.html"},
                {l:"Understanding Sharing (implicit sharing can't be altered) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"Sales executives at Universal Containers (UC) want to create list views to filter opportunities for large at-risk opportunities. These list views should only be available to certain executives who specialize in closing problematic deals. What should UC do to solve this requirement?",
            options:[
                {k:"A", t:"Share the list views with the appropriate role in the Role Hierarchy."},
                {k:"B", t:"Share the list views with the appropriate individual users."},
                {k:"C", t:"Share the list views with the appropriate Public Group."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** A list view can be shared with a set of users instead of everyone, and public groups are one of the supported targets, along with roles and territories. A public group holding the executives who specialize in problematic deals matches the requirement exactly. Each list view is shared once with the group, and access is then managed only through its membership. When an executive joins or leaves the specialist team, an admin updates the group and no list view needs editing. Sharing a list view only controls who can pick it. Executives still see only the opportunities their own record access allows.

**Why A is wrong.** A role contains everyone assigned to it, not only the deal-closing specialists, and the specialists may sit in different roles. Sharing with a role would show the views to executives who shouldn't have them, or miss specialists in other roles. Roles reflect where someone sits in the hierarchy, not membership in a specialist team.

**Why B is wrong.** Sharing each list view with individual users works, but it's the least maintainable option. Every change in the team means editing every list view, and the lists easily drift out of date.`,
            sources:[
                {l:"Creating Custom List Views (share with roles, territories or public groups; Manage Public List Views permission) — Salesforce Ben", u:"https://salesforceben.com/creating-custom-list-views/"},
                {l:"Create a Custom List View (Visible to certain groups of users) — Salesforce Help", u:"https://help.salesforce.com/apex/HTViewHelpDoc?id=customviews.htm"},
                {l:"SharedTo (sharing access for a list view or a folder) — Salesforce Metadata API", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharedto.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"A banking company uses a VIP Flag in the Contact Object that they want only Private Banking Reps to see. Which approach is recommended to meet this requirement?",
            note:"Option B is garbled in the dump: \"publish\" means picklist (change the field to a picklist, add a record type, and make the picklist field editable). Option C says profiles; today Salesforce recommends granting field access through a permission set, but the principle, field-level security, is the same.",
            options:[
                {k:"A", t:"Define a page layout for Contact Object and add the VIP Flag field for that layout. Remove the VIP Flag field from other layouts."},
                {k:"B", t:"Change the type of VIP Flag field to a publish, define a new record type for the Contact Object and make the publish field available for Editing."},
                {k:"C", t:"Set the Field Level Security for the VIP Flag field so that it is visible to Private Banking Rep Profiles."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** Field-level security is the security control for individual fields. With the VIP Flag visible (Read) only for the Private Banking Rep profile, or a permission set assigned to those reps, the field is hidden from everyone else everywhere: record pages, related lists, list views, reports, search results and the API. Other users can still work with the Contact records themselves, just without that field.

**Why A is wrong.** Page layouts only decide what appears on the record page. Users who still have field access through FLS can see the VIP Flag in reports, list views, search results and the API. Salesforce says page layouts should never be used to restrict access to sensitive data.

**Why B is wrong.** Changing the field to a picklist and adding a record type doesn't secure anything. Record types decide which layout and picklist values a record uses, not who can see a field, so every user with field access could still see the value. It also changes the data model without meeting the requirement.`,
            sources:[
                {l:"Control Access to Fields (use field-level security to be sure a user can't access a field) — Trailhead", u:"https://trailhead.salesforce.com/data_security/data_security_fields"},
                {l:"Field Permissions (restrict access in detail pages, related lists, list views and reports) — Salesforce Help", u:"https://help.salesforce.com/HTViewHelpDoc?id=admin_fls.htm"},
                {l:"Page layouts should never be used to restrict access to sensitive data — Salesforce Developers", u:"https://developer.salesforce.com/docs/atlas.en-us.196.0.fundamentals.meta/fundamentals/adg_simple_app_adv_page_layout.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers (UC) delivers training and courses to students and companies. UC is implementing a Salesforce Customer Community for its students granting them a Customer Community license. As part of the community requirements, UC asked to give students access to cases that are related to their account in the UC community. What is the optimum sharing technique to achieve these requirements?",
            options:[
                {k:"A", t:"Use Apex sharing to share cases with the students."},
                {k:"B", t:"Create a sharing rule to share cases with the students."},
                {k:"C", t:"Create a sharing set to share cases with the students."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** Customer Community is a high-volume license. Its users have no roles and don't take part in the role-based sharing model, and sharing sets are the tool Salesforce provides to give them record access. A sharing set is applied to the students' profiles and holds an access mapping on Case: grant Read access where the user's Account matches the case's Account. Each student then sees all cases of their account, new students get access as soon as they are created, and nothing has to be coded or maintained.

**Why A is wrong.** Apex sharing means writing and maintaining code for something declarative tools already do. On Case, Apex managed sharing with a custom sharing reason isn't available, so a trigger could only write Manual shares. High-volume users aren't covered by share rows the way role-based users are, and Salesforce points to sharing sets and share groups for them.

**Why B is wrong.** High-volume users can't be added to public groups or roles and aren't included in sharing rules, so a sharing rule has no target that contains the students. Even with a license that allowed it, one rule couldn't match each student to only their own account's cases.`,
            sources:[
                {l:"Use Site-Specific Sharing (sharing set with a Case access mapping: user account matches case account) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/external_user_sharing"},
                {l:"SharingSet (grants community users access to cases related to their account; licenses that support it) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingset.htm"},
                {l:"A Guide to Sharing Architecture (high-volume users don't use the sharing model; use sharing sets or share groups) — Salesforce Developers", u:"https://developer.salesforce.com/page/A_Guide_to_Sharing_Architecture"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Besides their own team accounts, sales managers at Universal Containers (UC) need Read access to all accounts of the same segment in other countries. Role Hierarchy was implemented accordingly (based on countries), but a sales manager in the U.S. is complaining that he cannot view account records of the same segment in Canada. What should UC do to grant access properly?",
            note:"An owner-based rule shares records by who owns them, so A works when segments show in the roles or groups (for example a \"Canada - Enterprise\" role under Canada). If the segment is only a field on the Account, the same idea is done with a criteria-based rule on that field. Either way, a sharing rule is what opens access across branches of the role hierarchy.",
            options:[
                {k:"A", t:"Create an owner-based sharing rule to grant access to account records, that have the same segment, to all sales manager roles."},
                {k:"B", t:"Change the Role Hierarchy and put all the sales managers in the U.S. and Canada in the same role."},
                {k:"C", t:"Create a public group and include all accounts of the same segment, and then grant access with a permission set."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The role hierarchy only opens records upward. A U.S. sales manager sees accounts owned by people below him in the U.S. branch, but never anything in the Canada branch, because Canada isn't below him. Access between separate branches of the hierarchy is exactly what sharing rules are for. A rule shares the segment's accounts owned in one country, Read Only, with the sales manager roles of the same segment in the other countries. It's declarative and follows role membership automatically, and each manager still sees only their own segment.

**Why B is wrong.** Merging U.S. and Canadian managers into one role breaks the country-based hierarchy UC deliberately built. It still wouldn't give them each other's accounts: users in the same role don't automatically see each other's records. It also doesn't scale to the other countries.

**Why C is wrong.** Public groups contain users, roles and other groups, not records, so a group can't "include all accounts". Permission sets grant object and field permissions, not access to specific records. This option combines two features that can't do what it describes.`,
            sources:[
                {l:"Create a Role Hierarchy (share records between separate branches and peers with sharing rules) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_roles"},
                {l:"Define Sharing Rules (records owned by certain users or meeting criteria, shared with roles, territories or public groups) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_sharing_rules"},
                {l:"Sharing Rule Types (owner-based and criteria-based rules) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"},
                {l:"Behind the Scenes of Record Ownership (no default access to records of users in the same role) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/engineering/2013/10/behind-the-scenes-of-record-ownership-in-salesforce"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"Universal Containers (UC) has created a custom Invoice object. Standard sales users at UC can see the records in search layout, but when they click to view the detail, only record name, created date, and last modified date are shown. When the system admin accesses it, he or she sees the full record detail with many more data fields. What is the likely cause of this issue?",
            note:"Option B says the profile, but field access can also come from a permission set. The cause is that the sales users have no Read field-level security on those fields from any source.",
            options:[
                {k:"A", t:"A role-based sharing rule is missing and should be added for the sales user’s role to grant access to the fields."},
                {k:"B", t:"The Sales Users profile does not have access to the remaining fields."},
                {k:"C", t:"The page layout assigned to Sales User profile has only Read-Only access to the fields."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** The clue is which fields remain. Name, Created Date and Last Modified Date are system fields whose field-level security can't be removed, so they stay visible whatever the profile allows. Every other field, the ones whose FLS can be turned off, has disappeared. That is the pattern when the sales users' profile (and their permission sets) give no Read access to Invoice's custom fields. The fields a user sees on a detail page are the combination of page layout and field-level security, and the more restrictive setting wins. The admin sees everything because the admin profile has access to all the fields. The fix is to grant Read, or Read and Edit, on the needed fields, preferably through a permission set.

**Why A is wrong.** Sharing rules control which records a user can access, not which fields. The sales users already have access to these records, since they find them in search and open the detail page. No sharing rule can reveal fields that field-level security hides.

**Why C is wrong.** A read-only field on a page layout is still shown, just not editable. If the layout made the fields read-only, the sales users would still see their values. The fields here aren't displayed at all, so the cause is missing field-level security, not a read-only layout.`,
            sources:[
                {l:"Field-Level Security (page layouts and FLS combine; the most restrictive applies) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.224.0.securityImplGuide.meta/securityImplGuide/admin_fls.htm"},
                {l:"Field Permissions — Salesforce Help", u:"https://help.salesforce.com/HTViewHelpDoc?id=admin_fls.htm"},
                {l:"Control Access to Fields (some field permissions are always enabled; FLS is what truly restricts a field) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_fields"},
                {l:"Limit Access to Fields (system-generated fields' security settings can't be modified) — Salesforce Fundamentals", u:"https://developer.salesforce.com/docs/atlas.en-us.200.0.fundamentals.meta/fundamentals/adg_securing_data_field_level_security_try_it_out.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Which option can be selected to share data when creating a sharing rule?",
            options:[
                {k:"A", t:"Roles"},
                {k:"B", t:"Users"},
                {k:"C", t:"Profiles"}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** A sharing rule shares records with groups of users, never with individuals. The targets you can pick are roles, roles and subordinates (internal, or internal and portal), public groups, and territories where territory management is used. Roles are one of these, so they can be selected both to define whose records are shared (for an owner-based rule) and who receives the access.

**Why B is wrong.** Sharing rules can't target one user picked from a list. To share a record with one person, you'd use manual sharing, a team or Apex managed sharing. To include specific users in a sharing rule, put them in a public group and share with the group.

**Why C is wrong.** Profiles control object and field permissions, not record sharing, and they aren't available as sharing rule targets. Users who share a profile would have to be gathered in a public group, or matched to a role, to be targeted by a rule.`,
            sources:[
                {l:"Define Sharing Rules (share with groups of users defined by role, territory or public group) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_sharing_rules"},
                {l:"Tips and Hints for Sharing Data (roles, roles and subordinates, public groups as sharing targets) — Salesforce", u:"https://developer.salesforce.com/docs/atlas.en-us.salesforce_sharing_cheatsheet.meta/salesforce_sharing_cheatsheet/sharing_cheatsheet.htm"},
                {l:"Understanding Sharing (sharing rules give a role or group access; manual sharing for individuals) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"Universal Containers uses 75,000 distributors that have close to 1 million total users. Distributors need to use the community to see closing opportunities assigned to their distributor for delivery. Which license recommendation will meet distributor needs?",
            options:[
                {k:"A", t:"Partner Community"},
                {k:"B", t:"Customer Community Plus"},
                {k:"C", t:"Customer Community"}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The deciding factor is the Opportunity object. A profile or permission set can't grant an object the user's license doesn't include, and among these three Experience Cloud licenses, only Partner Community includes the sales objects (Leads, Opportunities and Campaigns). It's built for business-to-business relationships such as distributors and resellers. Partner users get roles under their partner account, so opportunities assigned to a distributor's account can be shared with that distributor's users and nobody else.

**Scale consideration.** With 75,000 partner accounts, the number of partner roles matters. Keep the default of one role per partner account. Even then, 75,000 roles exceeds the default limit of 50,000 account roles for Experience Cloud users, so Salesforce Support has to raise it to 100,000. The role count doesn't change which license is needed.

**Why B is wrong.** Customer Community Plus adds roles, sharing rules, and reports and dashboards to Customer Community, but it still doesn't include the sales objects. Better sharing doesn't help when the Opportunity object isn't part of the license.

**Why C is wrong.** Customer Community is the high-volume, business-to-consumer license. It scales to very large user numbers, but it has no access to Opportunities and no roles, so distributors couldn't see their closing opportunities.`,
            sources:[
                {l:"Experience Cloud User Licenses (object access by license; Opportunities only for partner-type licenses) — Salesforce Help", u:"https://help.salesforce.com/s/articleView?id=users_license_types_communities.htm&language=en_US&type=0"},
                {l:"Create a Partner Portal (partner users access Opportunities, Leads and Campaigns) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/create_portal_and_users"},
                {l:"Set Up Account Roles and the Role Hierarchy (1 to 3 partner roles per account; 50,000 account roles by default, 100,000 via Support) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/account_roles_hierarchy"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"A company intends bring work from anywhere culture in a bid to improve productivity. Their sellers use wide variety of devices with different form factors. The company currently uses one page layout to display opportunity record details to the sellers. The Regional Vice President of Sales is complaining about incorrect alignment of data in opportunity records, making it difficult for some sellers. Which steps are recommended to rectify this?",
            options:[
                {k:"A", t:"Use a Visualforce override for Opportunity view action, identify the form factor onLoad action and display relevant layouts based on form factors."},
                {k:"B", t:"Use a custom LWC override for Opportunity view action, identify form factor onLoad action and display relevant layouts based on form factors."},
                {k:"C", t:"Use Dynamic Form to define different field sections applicable for different form factors of devices."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** Dynamic Forms breaks the single Record Detail component of the Opportunity record page into individual fields and field sections, configured in the Lightning App Builder with no code. Each section can have a visibility rule on the device form factor (desktop or phone). Sellers on a laptop get the wide multi-column sections, and sellers on a phone get sections arranged for a small screen. Dynamic Forms is supported on Opportunity and in the Salesforce mobile app, so one record page serves every device, and admins maintain it declaratively.

**Why A is wrong.** A Visualforce override of the View action means custom code to detect the device and render a layout, which developers must build and maintain. It also replaces the standard Lightning record page experience instead of extending it, and Visualforce is the older UI technology. A declarative option does the same job.

**Why B is wrong.** An LWC override is more modern than Visualforce but is still custom code: detecting the form factor and rendering layouts by hand. Salesforce recommends configuration before code, and Dynamic Forms' form-factor visibility rules meet this need without building or maintaining a custom component.`,
            sources:[
                {l:"Add Visibility Rules for Dynamic Pages (filter type Device / form factor) — Lightning App Builder, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder/add-visibility-rules-for-dynamic-pages-lab"},
                {l:"Get Started with Dynamic Forms — Lightning App Builder, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder/get-started-with-dynamic-forms-lab"},
                {l:"3 Ways to Drive Productivity with Dynamic Forms (Dynamic Forms on Mobile, device-based visibility) — Salesforce Admins blog", u:"https://admin.salesforce.com/blog/2023/3-ways-to-drive-productivity-with-dynamic-forms"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Sales reps at Universal Containers (UC) complain about the manual activities they need to perform in order to grant access to supporting internal users (legal, engineering, finance, etc.) for customer records when they need help. In general, the sales reps involved in the deals will not change. How should an architect help UC improve sales reps' productivity?",
            note:"A default account team belongs to each sales rep. It's added automatically to the accounts that rep creates or receives by transfer, once \"Automatically add my default account team\" is checked. So each rep, or an admin on their user record, sets up the default team once.",
            options:[
                {k:"A", t:"Create a permission set with View All Data and assign to supporting users."},
                {k:"B", t:"Create a criteria-based sharing rule to grant access to other users."},
                {k:"C", t:"Leverage default Account team."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** A default account team is a predefined list of colleagues, each with a team role and their own Account, Opportunity and Case access levels. With "Automatically add my default account team to accounts that I create or accounts that are transferred to me" checked, Salesforce adds the legal, engineering and finance members to each new account the rep owns, so the rep no longer grants access account by account. Because the people involved in each rep's deals don't change, a default team per rep fits exactly. Security stays tight: the support users get access only to that rep's accounts, at the level set for each of them.

**Why A is wrong.** View All Data ignores sharing entirely. The support users could read every record of every object in the org, far beyond the customer records they help with. It's an admin-level permission and the opposite of least privilege.

**Why B is wrong.** A criteria-based rule shares records by field values, not by "the accounts of the rep I support". To cover every rep's customers it would have to open broad sets of accounts to the support teams, which is more access than they need. It also records no role for each person on the account, as a team does.`,
            sources:[
                {l:"UserAccountTeamMember (a user's default account team and each member's access levels) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_useraccountteammember.htm"},
                {l:"Sell as a Team (default account team per rep, added automatically or by choice) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/sales-team-collaboration/sell-as-a-team"},
                {l:"Best Practices for Using Salesforce Account Teams (one default team per user, set under Advanced User Details) — Salesforce Ben", u:"https://www.salesforceben.com/best-practices-for-using-salesforce-account-teams/"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers (UC) has a team that analyzes customer orders looking for fraud. This team needs access to Invoice records (custom object, Private organization-wide default). UC has complex rules to control users' access. The architect recommended using Apex managed sharing to meet these requirements. Which recommendation should a developer consider when implementing the changes?",
            options:[
                {k:"A", t:"Use “Without Sharing” keyword to make sure record visibility will be considered."},
                {k:"B", t:"Use “With Sharing” keyword to enforce Field-Level Security."},
                {k:"C", t:"Use runAs system method to test different users accessing these records."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** Complex sharing rules written in Apex have to be proven with tests, from two angles. The test runs the sharing code and checks that the Invoice__Share rows are right: the user, the access level and the Apex sharing reason. Then System.runAs() switches to each test user, since that user's record sharing is enforced inside the block. The test queries the invoices as a fraud analyst who should see them and as a user who shouldn't, and asserts both results. Run on every deployment, these tests catch any change that breaks the sharing logic.

**Why A is wrong.** It's backwards. without sharing makes a class ignore the running user's record sharing, so record visibility is not considered. Using it in the code that reads invoices would show every record regardless of the sharing logic.

**Why B is wrong.** with sharing enforces record-level sharing, not field-level security. Field-level security needs user-mode queries, Security.stripInaccessible() or describe checks. with sharing also doesn't help verify that the Apex managed sharing grants the right users access.`,
            sources:[
                {l:"Using the runAs Method (change the user context in test methods so that user's sharing is enforced) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_tools_runas.htm"},
                {l:"Use the with sharing, without sharing, and inherited sharing Keywords — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_keywords_sharing.htm"},
                {l:"Understanding Sharing (Apex managed sharing, share objects and row causes) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers implemented Sales Cloud and requested that only certain branch staff trained to sell high-risk products can create opportunities for high-risk products. How should an architect allow only specific branch staff to sell high-risk products?",
            note:"A and B describe the same approach. A is the better answer because it names the only way to share one price book: manual sharing from the price book's Sharing button, at the Use level.",
            options:[
                {k:"A", t:"Set the price book OWD to View Only and share the (High Risk) price book with the trained staff via manual sharing."},
                {k:"B", t:"Set the price book organization-wide default (OWD) to View Only and share the price book (High Risk) with the trained staff."},
                {k:"C", t:"Set the price book OWD to View Only and share the (High Risk) price book with the trained staff via a sharing rule."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** A rep can add products to an opportunity only from a price book they can use. Price book access is record-level sharing with three defaults: No Access, View Only and Use. With the default set to View Only, nobody can use the price books any more. The High Risk price book is then shared from its Sharing button with the trained branch staff at the Use level, ideally through a public group or role so it's easy to maintain. Only they can then add high-risk products to opportunities.

**Why B is wrong.** It describes the same idea but leaves out how to share, which is the point of the question. A price book can only be shared from its Sharing button, so A, which names manual sharing, is the complete answer. Also, the other price books must be shared too, since a View Only default applies to every price book.

**Why C is wrong.** Price books have no sharing rules. Salesforce lists owner- and criteria-based sharing rules only for specific objects (accounts, assets, campaigns, cases, contacts, leads, opportunities, work orders and custom objects), and Price Book isn't one of them.`,
            sources:[
                {l:"Control Access to Price Books and Products (set the default to View Only, then share a price book at the Use level) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/manage-products-prices-quotes-orders/control-access-price-books-products"},
                {l:"User can't add product to an opportunity: price book access extended with a View Only or No Access default (Knowledge 000004648) — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/feed/0D54S00000A7W1hSAF"},
                {l:"Sharing Rule Types (criteria-based rules listed for specific objects) — Salesforce Security Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"A junior account manager owns an account and creates a new opportunity to manage a complex deal. She needs the help of the product specialist and solution engineer. Given the size of this deal, she knows the account is likely to be reassigned to a senior account manager in the near future. What is the optimal way for the junior account manager to share the opportunity, given the private sharing model?",
            options:[
                {k:"A", t:"Opportunity Team"},
                {k:"B", t:"Manual share on the opportunity"},
                {k:"C", t:"Manual share on the account"}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** An opportunity team is the standard way to work a deal together. The owner adds the product specialist and the solution engineer as team members, each with a team role and their own access to the opportunity (Read Only or Read/Write). The key point is the coming reassignment. When the account changes owner, the open opportunities the junior manager owns usually move with it, and the change-owner screen has a **Keep Opportunity Team** option (KeepSalesTeam in the API) that keeps the team on the opportunity. The specialists keep their access, and their roles on the deal stay visible.

**Why B is wrong.** Manual shares are deleted when a record's owner changes. Once the account and its opportunities go to the senior account manager, the product specialist and solution engineer lose access, and someone has to share the opportunity with them again. Manual shares also record no role on the deal.

**Why C is wrong.** It shares the wrong record and has the same problem. Sharing the account doesn't share the opportunity: opportunity access comes from opportunity sharing, not account sharing. The manual share on the account is also deleted when the account goes to the senior manager, and it would open the whole account to the specialists rather than just this deal.`,
            sources:[
                {l:"OwnerChangeOptions header (KeepSalesTeam keeps the opportunity team when the account owner is changed) — SOAP API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_ownerchangeoptions.htm"},
                {l:"Protecting Force.com Custom Sharing Code (owner change deletes all manual shares) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/2013/02/protecting-force-com-custom-sharing-code"},
                {l:"Keep Opportunity Team when transferring an opportunity — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/feed/0D54S00000A87G1SAJ"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"Sales operations at Universal Containers (UC) wants to create list views to filter opportunities for certain geographies. How should UC hide list views that are not relevant to an individual user since there will be more than 50 list views?",
            options:[
                {k:"A", t:"Share the list views with the appropriate individual users."},
                {k:"B", t:"Share the list views with the appropriate queue."},
                {k:"C", t:"Share the list views with the appropriate public group."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** A list view's visibility is set to all users or to selected groups of users: public groups, roles, roles and subordinates, or territories. For geographies, UC creates one public group per region (EMEA, APAC, North America and so on) and shares each geographic list view with the matching group. Each user then sees only their own region's views in the list view picker instead of all 50+. Membership is managed in one place: when someone joins or changes region, only their group changes and no list view is edited. A public group can also hold users from different roles or territories, which suits geographies that don't line up with the role hierarchy.

**Why A is wrong.** Sharing 50+ list views user by user is the manual work UC wants to avoid, and it has to be redone whenever someone joins, leaves or changes region. List views are shared with groups of users, not set up one person at a time.

**Why B is wrong.** A queue holds records waiting to be worked and takes ownership of them. It isn't one of the groups Salesforce offers as a list view share target (public groups, roles, roles and subordinates, territories), so it doesn't control who sees a list view.

Sharing a list view only controls who can pick it. It doesn't open up any opportunities: users still see only the records their own access allows.`,
            sources:[
                {l:"SharedTo (list views can be shared to roles, roles and subordinates, and groups) — Salesforce Metadata API", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharedto.htm"},
                {l:"List Share Recipients (groups, roles, territories a list view can be shared with) — Connect REST API", u:"https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_list_share_recipients.htm"},
                {l:"Creating Custom List Views (share with roles, territories or public groups) — Salesforce Ben", u:"https://salesforceben.com/creating-custom-list-views/"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"Universal Containers (UC) operates worldwide, with offices in more than 100 regions in 10 different countries, and has established a very complex Role Hierarchy to control data visibility. In the new fiscal year, UC is planning to reorganize the roles and reassign account owners. Which feature should an architect recommend to avoid problems with this operation?",
            note:"Parallel Sharing Rule Recalculation comes from older versions of Salesforce's \"Tools for Large-Scale Realignments\" guide. The current guide highlights Deferred Sharing Calculation (and granular locking) for the same job. A is still the only option that deals with sharing recalculation.",
            options:[
                {k:"A", t:"Parallel Sharing Rule recalculation"},
                {k:"B", t:"Partition data using Divisions"},
                {k:"C", t:"Skinny table"}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Reorganizing a complex role hierarchy and moving accounts to new owners are the operations that trigger heavy sharing recalculation. Group membership changes, implicit sharing on account children, and re-evaluation of every sharing rule whose source or target roles move can all run long, hit timeouts or be killed during a Salesforce release. Parallel sharing rule recalculation, listed in Salesforce's "Tools for Large-Scale Realignments", runs the recalculation asynchronously and splits it into several threads at once, so a large realignment finishes faster and more reliably. It was enabled through Salesforce Support. In practice it is combined with Deferred Sharing Calculation: suspend the calculations, make all the role and ownership changes, then resume and recalculate in a maintenance window.

**Why B is wrong.** Divisions partition the data of large deployments so that searches, list views and reports scan fewer records. They don't reduce the sharing recalculation caused by role changes and ownership transfers.

**Why C is wrong.** A skinny table copies frequently used fields so that read-only operations such as reports, list views and SOQL avoid joins. The risk here comes from writes to the sharing tables (role reorganization and owner changes), which a skinny table doesn't affect.`,
            sources:[
                {l:"Designing Record Access for Enterprise Scale (Tools for Large-Scale Realignments: Parallel Sharing Rule Recalculation, Deferred Sharing Maintenance) — Salesforce PDF, v228", u:"https://resources.docs.salesforce.com/228/latest/en-us/sfdc/pdf/draes.pdf"},
                {l:"Tools for large-scale realignments (parallel sharing rule recalculation: asynchronous, multiple threads) — Pandey at CRM", u:"https://pandeyatcrm.blogspot.com/2020/07/tools-for-large-scale-realignments-most.html"},
                {l:"Deferred Sharing Calculations (suspend group membership and sharing rule calculations, resume in a maintenance window) — Salesforce Developers", u:"https://developer.salesforce.com/docs/platform/draes/guide/draes-tools-deferred-sharing-maintenance.html"},
                {l:"Divisions (partitioning data to reduce records returned by queries and reports) — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-infrastructure-divisions.html"},
                {l:"Skinny Tables (speed up read-only operations such as reports) — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-infrastructure-skinny-tables.html"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"A consulting company uses the Salesforce mobile app for its field consultants and uses Case object to track customer specific consulting done by field consultants. The company also has a large number of customer service representatives who takes calls from customers on company issued desktops and uses case object to track customer issues and grievances. The company would like to capture images of customer site captured by field consultants while they are editing the case record during customer site visit. The Director of IT wants to minimize customization and promote reusability of code artifacts wherever possible. What recommendations should an architect give to the company to implement the image capture requirement, while ensuring customer that the service rep can continue to use same lightning pages they were trained to use?",
            options:[
                {k:"A", t:"Use Lightning Component as an override for “Edit” action on lightning experience allowing image capture feature. Detect the form factor of the device and redirect the user to the default not overridden view."},
                {k:"B", t:"Create a separate button “Edit in Mobile”, which opens a custom lightning component that will allow field consultants to add an image. No change required for desktop users."},
                {k:"C", t:"Use Lightning Component as an override for “Edit” action on mobile view allowing image capture feature. No Change required for desktop users."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** Standard action overrides are set per experience. On the Case object's Buttons, Links, and Actions page, the Edit action has separate override settings for Salesforce Classic, Lightning Experience and mobile (the Salesforce mobile app). Set only the mobile override to a Lightning component that implements lightning:actionOverride and adds image capture, and leave Lightning Experience on the standard behavior. Field consultants editing a Case in the mobile app get the photo-capture edit screen, while the desktop service reps keep the standard Case pages they were trained on. The only custom code is one component, and there's no device-detection logic.

**Why A is wrong.** Overriding Edit in Lightning Experience sends the desktop reps through the custom component too, which then has to detect the form factor and redirect them. That's extra custom code, an extra hop on every desktop edit, and a risk of changing what the reps were trained on. It's unnecessary, because the platform already lets you override Edit for mobile only.

**Why B is wrong.** A separate "Edit in Mobile" button leaves the standard Edit action in place, so consultants can still edit without image capture and have to remember to use the other button. The button still needs a custom component behind it. Field consultants and service reps share the Case object, so the button would also have to be kept off the desktop pages to keep them unchanged.`,
            sources:[
                {l:"Standard Actions and Overrides Basics (overrides per Salesforce Classic, Lightning Experience, and mobile) — Lightning Aura Components Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_using_lex_s1_action_overrides_basics.htm"},
                {l:"Override a Standard Action with an Aura Component — Lightning Aura Components Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_using_lex_s1_action_overrides_create.htm"},
                {l:"ActionOverride (formFactor: Large = Lightning Experience desktop, Small = Salesforce mobile app) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/actionoverride.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers (UC) uses a custom Lightning component with an Apex class to display shipment information (custom object, Private organization-wide default). UC sales managers are complaining about two important points: Shipment records that belong to their teams can be seen by other users. Shipment amount should be visible only by managers, but sales reps are able to view it. Which feature did the development team miss that is causing the problems?",
            note:"This is the single-answer version of the \"Choose two\" question, whose answers are with sharing and isAccessible(). Here the with sharing option is replaced by \"isShareable keyword\", which doesn't exist in Apex. That leaves A as the only real feature among the options. A fixes the Shipment amount complaint; the record visibility complaint also needs the class declared with sharing.",
            options:[
                {k:"A", t:"Use isAccesible() method in Apex classes to check field accessibility."},
                {k:"B", t:"Use runAs in test class to enforce user permissions and field-level permissions."},
                {k:"C", t:"Use isShareable keyword in Apex classes to assure record visibility."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Lightning components don't enforce field-level security on their own when an Apex controller returns the data. The class has to check it, for example with the isAccessible() method on the field's describe result, before returning the Shipment amount. With that check, and field-level security that makes the amount visible only to managers, sales reps no longer get the amount. That fixes the second complaint. The first complaint, team records visible to other users despite the Private default, also needs the class declared with sharing so that its queries respect the user's record access. That keyword isn't among these options, so A is the only one that names a real feature the developers missed. Today, WITH USER_MODE queries enforce sharing and field-level security together.

**Why B is wrong.** System.runAs() works only in test methods. It runs a test as a given user to verify access. It doesn't enforce anything in the production code that the component calls, which is where both problems are.

**Why C is wrong.** Apex has no isShareable keyword. Record visibility in Apex is enforced with the with sharing keyword (or inherited sharing) or with user-mode database operations.`,
            sources:[
                {l:"Securing Data in Apex Controllers (with sharing sets record-level security only; check FLS yourself) — Lightning Aura Components Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/apex_crud_fls.htm"},
                {l:"Enforce Object and Field Permissions (isAccessible and other describe checks) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_perms_enforcing.htm"},
                {l:"Using the with sharing, without sharing, and inherited sharing Keywords — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_keywords_sharing.htm"},
                {l:"Using the runAs Method — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_tools_runas.htm"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"Universal Containers (UC) operates worldwide, with offices in more than 100 regions in 10 different countries, and has established a very complex Role Hierarchy to control data visibility. In the new fiscal year, UC is planning to reorganize the roles and reassign account owners. Which feature should an architect recommend to avoid problems with this operation?",
            note:"Salesforce calls the feature Deferred Sharing Calculation (Setup > Defer Sharing Calculations), not \"Deferred Sharing Recalculation\". It covers both group membership calculation and sharing rule calculation.",
            options:[
                {k:"A", t:"Deferred Sharing Recalculation"},
                {k:"B", t:"Partition data using Divisions"},
                {k:"C", t:"Skinny table"}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Reorganizing a complex role hierarchy and moving accounts to new owners are the changes that trigger heavy sharing recalculation: group membership changes (roles, groups, territories) and re-evaluation of the sharing rules whose source or target roles move. Done during working hours, this can run for a long time or time out. Deferred Sharing Calculation lets an administrator suspend group membership and sharing rule calculations, make all the role and ownership changes in one pass, then resume the calculations and run a full sharing rule recalculation in a maintenance window, for example overnight or over a weekend. Some calculations can't be deferred, and group membership locking still applies, so the process should be tested first in a recently refreshed full sandbox.

**Why B is wrong.** Divisions partition the data of large deployments so that searches, list views and reports scan fewer records. They don't reduce the sharing recalculation caused by role changes and ownership transfers.

**Why C is wrong.** A skinny table copies frequently used fields so that read-only operations such as reports, list views and SOQL avoid joins. The risk here comes from writes to the sharing tables (role reorganization and owner changes), which a skinny table doesn't affect.`,
            sources:[
                {l:"Deferred Sharing Calculations (suspend group membership and sharing rule calculations, resume in a maintenance window) — Salesforce Developers", u:"https://developer.salesforce.com/docs/platform/draes/guide/draes-tools-deferred-sharing-maintenance.html"},
                {l:"Defer Sharing Calculation — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-techniques-deferred-sharing-calculation.html"},
                {l:"Divisions (partitioning data to reduce records returned by queries and reports) — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-infrastructure-divisions.html"},
                {l:"Skinny Tables (speed up read-only operations such as reports) — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-infrastructure-skinny-tables.html"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers (UC) has a custom object to track the internal net promoter score (NPS) for all of its employees. The manager is in the role above the owner and there are no sharing rules on the object. How should UC ensure that NPS records cannot be accessed by the owner's manager?",
            note:"Option B says \"Access Using Hierarchies\". In Setup the checkbox is called Grant Access Using Hierarchies, and it can be cleared only on custom objects.",
            options:[
                {k:"A", t:"Remove Create, Read, Edit, and Delete from Manager profiles and permission sets."},
                {k:"B", t:"Set organization-wide default to Private and uncheck the Access Using Hierarchies option for the NPS object."},
                {k:"C", t:"Use Apex sharing to remove NPS object share records for Manager profiles."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** With no sharing rules on the object, managers can see their team's NPS records only through the role hierarchy, which gives users above a record owner the same access as the owner. For a custom object that behavior is controlled by the Grant Access Using Hierarchies checkbox in the organization-wide defaults. With the default set to Private and the checkbox cleared, only the owner (and users with administrative permissions) can access each NPS record. Managers get nothing from their place in the hierarchy, while everyone keeps full use of their own records. Managers must also not hold View All or Modify All on the object, or View All Data or Modify All Data, because those permissions ignore the sharing model.

**Why A is wrong.** Removing CRUD from manager profiles would stop managers from using the NPS object at all, including their own NPS records, since they are employees too. That's object-level security used to solve a record-level problem. Permission sets also can't take away access a profile grants; they only add permissions.

**Why C is wrong.** Role hierarchy access isn't stored as share records. Salesforce works it out at runtime, so there are no manager share rows for Apex to delete. Apex managed sharing adds access with share records; it can't remove access that comes from the hierarchy. It would also be a custom build for something one checkbox handles.`,
            sources:[
                {l:"Locking Down Record Access in Salesforce (Private plus deselect Grant Access Using Hierarchies on a custom object) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/2013/12/locking-down-record-access-in-salesforce"},
                {l:"Create a Role Hierarchy (Grant Access Using Hierarchies can be disabled for custom objects) — Trailhead", u:"https://trailhead.salesforce.com/data_security/data_security_roles"},
                {l:"Understanding Sharing (role hierarchy access is derived at runtime and not stored in sharing records) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/api/apex_bulk_sharing_understanding.htm"},
                {l:"Permission sets add object access but cannot remove it — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/feed/0D5KX00000j8tmz0AA"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers (UC) sales managers are complaining that they cannot access their teams' Shipment records (a custom object). Initially, the admin suggested that this is happening due to a misconfigured Role Hierarchy (Shipment organization-wide default is Private). After investigation, they determined the Role Hierarchy for these users is correct. What is the reason why UC sales managers are unable to see shipment records?",
            options:[
                {k:"A", t:"The Grant Access Using Hierarchies option on Shipment Sharing Settings was incorrectly disabled by the admin."},
                {k:"B", t:"The Ownership-based sharing rule for Shipment was incorrectly disabled by the admin."},
                {k:"C", t:"The Role Hierarchy implicit sharing was incorrectly disabled by the admin."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** With a Private default, managers normally see their team's Shipment records through the role hierarchy, which gives users above a record owner the same access as the owner. For custom objects that inheritance is controlled by the Grant Access Using Hierarchies checkbox in the organization-wide defaults (Setup > Sharing Settings). It's on by default but can be cleared for custom objects. If the role hierarchy itself is correct and managers still can't see their subordinates' Shipments, the most likely cause is that someone cleared that checkbox for Shipment. Selecting it again restores managers' access.

**Why B is wrong.** Managers don't need a sharing rule to see their own team's records, because the role hierarchy already provides that access. Sharing rules exist to extend access sideways to users outside the owner's branch. Sharing rules also can't be "disabled"; they exist or they're deleted.

**Why C is wrong.** Implicit sharing is the built-in access between accounts and their child records (contacts, opportunities, cases) and from those children back up to the parent account. It isn't role hierarchy access, it doesn't apply to a custom Shipment object, and it can't be turned off by an admin.`,
            sources:[
                {l:"Create a Role Hierarchy (Grant Access Using Hierarchies can be disabled for custom objects) — Trailhead", u:"https://trailhead.salesforce.com/data_security/data_security_roles"},
                {l:"Locking Down Record Access in Salesforce (Private plus deselect Grant Access Using Hierarchies on a custom object) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/2013/12/locking-down-record-access-in-salesforce"},
                {l:"Understanding Sharing (role hierarchy access is derived at runtime and not stored in sharing records) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/api/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Which functionality does the system method \"runAs()\" verify when writing test methods?",
            note:"This is the classic answer. Older Apex Developer Guides said runAs \"doesn't enforce user permissions or field-level permissions, only record sharing.\" Now that Apex runs in user mode by default (API 67.0), the current guide says a runAs block enforces the user's sharing rules and object- and field-level permissions, so in a current org all three options are correct. A stays the exam answer.",
            options:[
                {k:"A", t:"Enforcement of a user's record sharing"},
                {k:"B", t:"Enforcement of a user's Field-Level Security"},
                {k:"C", t:"Enforcement of a user's permissions"}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** System.runAs() is the test-only method that switches the user context so that the user's record sharing is enforced. The test creates or picks a user, runs code inside the runAs block, and checks which records that user can see or change. Inside the block the running user's sharing applies even if the test class is declared without sharing. That makes it the standard tool for proving that sharing rules, the role hierarchy, teams or Apex managed sharing give the right users access.

**Why B is wrong.** Historically, runAs didn't enforce field-level security. Apex code ran in system mode, and FLS had to be checked explicitly (describe calls, WITH SECURITY_ENFORCED, stripInaccessible). Since API 67.0 Apex runs in user mode by default, which is why the current guide also mentions field-level permissions. Without that, runAs itself only switched the record-sharing context.

**Why C is wrong.** For the same reason, runAs didn't enforce the user's object or user permissions in the classic behavior, only their record sharing. The exam's answer stays A.`,
            sources:[
                {l:"Using the runAs Method (classic: doesn't enforce user permissions or field-level permissions, only record sharing) — Apex Developer Guide, v228", u:"https://developer.salesforce.com/docs/atlas.en-us.228.0.apexcode.meta/apexcode/apex_testing_tools_runas.htm"},
                {l:"Using the runAs Method (current: sharing rules and object- and field-level permissions enforced) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_tools_runas.htm"},
                {l:"Set an Access Mode for Database Operations (user mode by default) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_enforce_usermode.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers (UC) wants to reduce the amount of redundant leads entered into the system. UC also wants to ensure that leads are only edited/reassigned by the lead owner. Which organization-wide default (OWD) approach should be recommended to help UC implement these requirements?",
            options:[
                {k:"A", t:"Implement a Private OWD on Lead."},
                {k:"B", t:"Implement a Public Read-Only OWD on Lead."},
                {k:"C", t:"Implement a Public Read-Only/Transfer OWD on Lead."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** The two requirements pull in different directions, and Public Read Only meets both. To cut redundant leads, users have to be able to find leads that already exist before they create new ones, in searches, list views, reports and duplicate checks. Public Read Only lets every user view all leads. Only the owner (plus users above the owner in the role hierarchy and administrators) can edit a lead or change its owner, so the second requirement is met too.

**Why A is wrong.** With a Private default each rep sees only their own leads (and their subordinates'). They can't see that a colleague already has the same lead, so duplicates keep being created. Private protects editing but fails the main goal.

**Why C is wrong.** There's no "Public Read-Only/Transfer" setting. The lead defaults are Private, Public Read Only, Public Read/Write and Public Read/Write/Transfer. The transfer level lets every user reassign any lead regardless of owner, which is the opposite of what UC wants.`,
            sources:[
                {l:"Lead Implementation Guide (lead sharing models: Public Read/Write/Transfer, Public Read/Write, Public Read Only, Private) — Salesforce PDF", u:"https://resources.docs.salesforce.com/242/latest/en-us/sfdc/pdf/salesforce_lead_implementation_guide.pdf"},
                {l:"Control Access to Records (Public Read Only: all users view, only the owner and users above edit) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"},
                {l:"Tips and Hints for Sharing Data (read access for all, editing restricted to owners) — Salesforce", u:"https://developer.salesforce.com/docs/atlas.en-us.salesforce_sharing_cheatsheet.meta/salesforce_sharing_cheatsheet/sharing_cheatsheet.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"GlobalTech Manufacturing has a Private sharing model for its Equipment_Contract__c object. A team of internal compliance officers, who are distributed across different departments and regions, needs access to all high-value contracts (those with a total value exceeding $5,000,000). These compliance officers should not have access to lower-value contracts. What is the most efficient solution to grant this targeted access?",
            note:"Option C keeps the dump's typos \"Sharing-Rule\" and \"Equipment-Contract__c\" (meaning sharing rule and Equipment_Contract__c). Option A's \"default Contract Team\" doesn't exist: Salesforce has default teams only for accounts, opportunities and cases, not custom objects.",
            options:[
                {k:"A", t:"Add all Compliance Officers to the default Contract Team so they are automatically added to every high-value contract."},
                {k:"B", t:"Position the Compliance Officers at the highest level of the Role Hierarchy to give them visibility into all Contract records."},
                {k:"C", t:"Create a criteria-based Sharing-Rule on Equipment-Contract__c that shares records with a Public Group containing all Compliance Officers when the Contract Value exceeds $5,000,000."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** A criteria-based sharing rule shares records based on a field value instead of the owner, and custom objects support it. A rule on Equipment_Contract__c with the criterion Contract Value greater than 5,000,000 shares those contracts, Read Only for example, with a public group of compliance officers. A public group fits a team spread across departments and regions, because its members don't have to share a role. Salesforce applies the rule automatically as records change: a contract that rises above the threshold is shared, and one that drops below loses the share. Every lower-value contract stays private to the officers. It's all declarative, with no code or manual steps.

**Why A is wrong.** Default teams exist only for accounts, opportunities and cases, not for a custom contract object. Even on objects that have them, a default team is added to records based on who owns them, not on the record's value, so it couldn't limit access to contracts over $5,000,000.

**Why B is wrong.** At the top of the role hierarchy, the officers would inherit access to every record owned by users below them, including the lower-value contracts they mustn't see. It also distorts the role hierarchy, which should reflect who manages whom.`,
            sources:[
                {l:"Dynamic Data Sharing (criteria-based rule on a value shared with a public group) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/engineering/2013/01/dynamic-data-sharing-on-force-com"},
                {l:"Sharing Rule Types (criteria-based rules use record values, not owners; available for custom objects) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"},
                {l:"Create a Role Hierarchy (users above a role inherit access to records owned below it) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_roles"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"PharmaGlobal Inc. has implemented a role hierarchy based on geographic regions (North America, Europe, Asia-Pacific). Regional sales managers need read access to Account records that share the same therapeutic area (e.g., Oncology) in other regions. A sales manager in North America is unable to view Oncology accounts owned by their counterpart in Europe. The Account OWD is Private. How should the system be configured to grant the required cross-region access?",
            note:"Option B mixes two rule types. An owner-based rule shares records by who owns them (role or group), not by a field value. A rule that shares accounts by the therapeutic area field is a criteria-based rule. Either way, a sharing rule is what opens access across branches of the role hierarchy, so B is still the answer.",
            options:[
                {k:"A", t:"Modify the Role Hierarchy to place all Regional Sales Managers into a single, shared Role to eliminate geographic barriers."},
                {k:"B", t:"Create an owner-based Sharing Rule that shares Account records with Regional Manager Roles based on the therapeutic area Field Value."},
                {k:"C", t:"Create a Public Group containing all Regional Manager and manually share all Oncology Accounts with that group."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** The role hierarchy only opens records upward. A North America manager sees accounts owned by people below them in the North America branch, but never accounts in the Europe branch, because Europe isn't below them. Access between separate branches of the hierarchy is what sharing rules are for. A rule on Account with the criterion therapeutic area = Oncology (one per area) shares those accounts, Read Only, with the regional manager roles. It's declarative and keeps up as accounts are created or reclassified, and it doesn't touch the geographic hierarchy.

**Why A is wrong.** Merging all regional managers into one role breaks the geographic hierarchy PharmaGlobal deliberately built, along with the reporting and access that depend on it. It still wouldn't give them each other's accounts: users in the same role don't automatically see each other's records.

**Why C is wrong.** The public group is fine as a target, but manually sharing every Oncology account doesn't scale. New accounts would have to be shared by hand, a reclassified account would keep its old share, and manual shares are removed when an account changes owner. A criteria-based sharing rule does the same thing automatically.`,
            sources:[
                {l:"Create a Role Hierarchy (share records between separate branches and peers with sharing rules) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_roles"},
                {l:"Define Sharing Rules (records owned by certain users or meeting criteria, shared with roles, territories or public groups) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_sharing_rules"},
                {l:"Sharing Rule Types (owner-based and criteria-based rules) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"},
                {l:"Behind the Scenes of Record Ownership (no default access to records of users in the same role) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/engineering/2013/10/behind-the-scenes-of-record-ownership-in-salesforce"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"HopeFoundation is a Non-Profit organization with over 25,000,000 donor records (Accounts). The organization assigned these accounts to fundraising representatives based on geographic regions. Each fundraising representative ended up owning more than 60,000 donor accounts. The fundraising team started experiencing significant system performance degradation, particularly when loading dashboards and running reports. What is the most likely cause of this performance issue?",
            options:[
                {k:"A", t:"The fundraising representatives lack proper access to the Accounts assigned to them."},
                {k:"B", t:"The system is experiencing Account ownership data skew due to high volume of Records by individual Users."},
                {k:"C", t:"The Organization-Wide Default Sharing Settings are incorrectly configured, causing excessive Sharing recalculation."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Ownership data skew is when a single user owns more than 10,000 records of an object. Each fundraising representative owns over 60,000 accounts, six times that threshold. With so much data under one owner, every change that touches sharing (an account changing owner, a rep moving in the role hierarchy, a change to a group or sharing rule involved) makes Salesforce update a very large number of rows in the sharing tables. Those long operations and the locking they cause slow down everything around them, including reports and dashboards over the same data. Spreading the accounts across more owners, or giving the heavy owners no role (or a role at the top of the hierarchy), reduces the problem.

**Why A is wrong.** The reps own the accounts, so they have full access to them. Access is how the model is supposed to work; the problem is how many records each owner holds.

**Why C is wrong.** Nothing suggests the defaults are misconfigured; a Private Account default is normal. Sharing recalculation is a symptom, and what makes it heavy here is the concentration of ownership, not the default setting itself.`,
            sources:[
                {l:"Ownership Data Skew — Designing Record Access for Enterprise Scale", u:"https://developer.salesforce.com/docs/atlas.en-us.draes.meta/draes/draes_group_membership_data_skew.htm"},
                {l:"Architect Salesforce Record Ownership Skew for Peak Performance — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/2012/06/architect-salesforce-record-ownership-skew-for-peak-performance-in-large-data-volume-environments"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Apex Consulting Group needs to implement record-level access controls with the following requirements: Consultants can view all Account records but can only edit their own records. Practice Managers can view all Account records but can only edit records belonging to their team members. Support Staff can view all Account records except those with a Record Type of \"Prospect\" (which should be completely hidden). What Organization-Wide Default setting should the architect recommend as the foundation for this security model?",
            options:[
                {k:"A", t:"Private"},
                {k:"B", t:"Public Read Only"},
                {k:"C", t:"Public Read/Write"}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The organization-wide default sets the minimum access everyone has, and sharing rules, the role hierarchy and teams can only add access on top of it, never take it away. The decisive requirement is the Support Staff one: Prospect accounts must be completely hidden from them. Only a Private default allows that. The rest is built on top of it. A sharing rule shares all accounts Read Only with the consultant and practice manager roles (or a public group), so they can view everything while each user still edits only what they own. The role hierarchy gives practice managers, placed above their consultants, edit access to their team members' accounts. A criteria-based sharing rule on Record Type not equal to Prospect shares the other accounts Read Only with Support Staff; criteria-based rules support record types, so Prospect accounts are never shared with them.

**Why B is wrong.** Public Read Only would meet the consultant and manager requirements on its own, but it gives every internal user read access to every account, Prospects included. Nothing can later hide those accounts from Support Staff, because sharing can't restrict below the default.

**Why C is wrong.** Public Read/Write lets everyone edit every account, which breaks the "edit only their own records" and "only their team's records" rules. It would also expose Prospects to Support Staff.`,
            sources:[
                {l:"Control Access to Records (org-wide defaults set the baseline; sharing only opens access) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"},
                {l:"Sharing Rule Types (criteria-based rules support record types) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"},
                {l:"Create a Role Hierarchy (managers access records owned by users below them) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_roles"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"TechDistributors Inc. has implemented a Customer Community using Customer Community Plus licenses for its network of dealers. Dealers have part-time agents who work for multiple dealer accounts simultaneously. These agents need access to all dealer Accounts they are associated with, regardless of which dealer they are currently representing. What should be configured to grant agents access to multiple distributor accounts?",
            note:"The prompt says both \"dealer\" and \"distributor\" accounts; they're the same accounts. A sharing set used to be thought of as a high-volume (Customer Community) feature, but sharing sets now also work with Customer Community Plus and Partner Community licenses.",
            options:[
                {k:"A", t:"Create a Sharing Set that shares dealer Accounts with Agents based on the Account Contact Relationship."},
                {k:"B", t:"Create criteria-based Sharing Rules to share dealer Accounts with Agent based on Account attributes."},
                {k:"C", t:"Implement Apex managed Sharing to create AccountShare records for each Agent-dealer Relationship"}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Each agent's contact record is a direct contact of one dealer account and can be linked to the other dealers through Contacts to Multiple Accounts, the Account Contact Relationship. A sharing set grants community users access to records related to their account or contact. Its access mapping can use Contact.RelatedAccount, which matches every account related to the user's contact through those relationships. With that mapping on Account, each agent automatically gets access to all the dealer accounts they're associated with, and loses it when a relationship is removed. Sharing sets are available for Customer Community Plus licenses, and the setup is declarative.

**Why B is wrong.** A criteria-based rule shares records by field values with whole roles or groups. It can't express "the accounts this particular agent is related to", so every agent in the target group would see every matching dealer, not just their own. Keeping that per agent would mean one rule and one group per agent, which doesn't scale.

**Why C is wrong.** Apex managed sharing could create an AccountShare for each agent-dealer pair, but it's custom code to build, test and maintain: triggers on the relationships, plus cleanup when they change. That isn't needed when a declarative sharing set already maps access from the Account Contact Relationship.`,
            sources:[
                {l:"SharingSet (licenses include Customer Community Plus; access mapping via Contact.RelatedAccount) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingset.htm"},
                {l:"Configure External User Sharing (sharing sets and access mappings) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/external_user_sharing"},
                {l:"Salesforce Experience Cloud Sharing Model: A Deep Dive for Admins (sharing sets as a bridge to related records) — Salesforce Ben", u:"https://www.salesforceben.com/salesforce-experience-cloud-sharing-model-a-deep-dive-for-admins/"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"FleetLogistics Partners operates a Partner Community for its 300 delivery partners. Customer Accounts are assigned to a specific delivery partner. The custom Delivery_Record__c object has a Private OWD. All users belonging to a delivery partner need access to Delivery_Record__c records for all customers assigned to that partner. How should the architect grant this access to partner community users?",
            note:"Option A keeps the dump's typos \"shared\" (shares) and \"ont he\" (on the). B is the exam's intended answer, matching the UC \"200 distributors\" version. In a real org, Salesforce allows only 50 criteria-based sharing rules per object, so one rule per partner wouldn't fit 300 partners. A real design would add a Partner Account lookup on Delivery_Record__c and use a sharing set (sharing sets now support Partner Community), or Apex managed sharing.",
            options:[
                {k:"A", t:"Create a Sharing Set for the Partner Profile that automatically shared Delivery_Record__c records based ont he relationship between the Delivery_Record__c and the assigned Customer Account."},
                {k:"B", t:"Create a criteria-based Sharing Rule that shares Delivery_Record__c records matching a partner identifier with the Partner Role in the Role Hierarchy."},
                {k:"C", t:"Create an ownership-based Sharing Rule that shares Delivery_Record__c records with a Public Group containing all Partner Users."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Partner Community users have roles. When partner users are created on a partner account, Salesforce creates that account's partner roles in the role hierarchy, and every user at that delivery partner sits in them. A criteria-based sharing rule matches each delivery record to its partner (a partner identifier field on Delivery_Record__c) and shares it with that partner's role, so every user at the partner gets access. Criteria-based rules don't depend on who owns the record, and sharing rules work for external users with roles just as they do for internal users.

**Why A is wrong.** A sharing set matches the community user's own account or contact to a lookup on the target record. Here a delivery record points to the customer account, not to the partner's account, and the partner link sits one step further away, on the customer account. The mapping described ("relationship with the assigned Customer Account") would match the customer account, which isn't the partner user's account, so it wouldn't grant the access.

**Why C is wrong.** A rule that shares delivery records with a group containing every partner user would give all 300 partners access to each other's deliveries. The requirement is that each partner sees only its own customers' records.`,
            sources:[
                {l:"Use Sharing Rules for External Users — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/sharing_rules"},
                {l:"SharingSet (access mappings match the user's account or contact to a field on the target object) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingset.htm"},
                {l:"Sharing Rule Types (criteria-based rules; limits per object) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"},
                {l:"Platform Sharing Architecture — Salesforce Architects", u:"https://architect.salesforce.com/fundamentals/platform-sharing-architecture"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"HomeService Solutions uses the standard WorkOrder object to track various service requests sent to field technicians. The WorkOrder object contains over 150 fields and supports 10 different service process types. The Director of Field Operations wants field technicians to see only the information relevant to the specific WorkOrder type they are addressing, to reduce clutter and improve efficiency. What is the recommended approach to implement this requirement?",
            note:"C is the exam's intended answer, matching the Universal Containers Case version. In practice, Work Order was one of the last standard objects to get Dynamic Forms: it was still missing as of Winter '25. Field technicians usually work in the Field Service mobile app, which uses its own native record pages and reads page layouts, not Lightning record pages. For a real Field Service rollout, A (one page layout per Work Order record type) may be what actually reaches the technicians.",
            options:[
                {k:"A", t:"Create 10 separate Page Layouts, one for each Work Order type, each displaying only the Relevant Fields for that Service type."},
                {k:"B", t:"Implement a custom Lightning Web Component that overrides the Work Order view action and uses Custom Metadata to define Field visibility per Type."},
                {k:"C", t:"Use Dynamic Forms on the Work Order Lightning Record Page to conditionally display Field Sections based on the Work Order Record Type value."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** The ten service process types become Work Order record types. Dynamic Forms then breaks the Record Detail component into individual field sections on one Lightning record page. Each section holds the fields relevant to one type and has a visibility rule on the Work Order record type, so technicians see only the section for the work order they're handling. One page replaces ten layouts, rendering only the visible sections helps load time with 150+ fields, and later rules (for example on Status) need no new layout. It's all declarative.

**Why A is wrong.** Ten page layouts, one per record type, also show only the relevant fields, and it's the classic approach. It isn't the recommended option here. Every field change has to be repeated across up to ten large layouts, a layout can't adapt within a type, and each layout renders its whole detail section. Dynamic Forms covers the same need with less maintenance.

**Why B is wrong.** A custom LWC override driven by custom metadata rebuilds what Dynamic Forms already does declaratively. It's custom code to build, test and maintain, and it takes over the standard record view along with features such as inline editing, highlights and related lists.`,
            sources:[
                {l:"Get Started with Dynamic Forms (field and section components; supported for most LWC-enabled standard objects) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder/get-started-with-dynamic-forms-lab"},
                {l:"3 Ways to Drive Productivity with Dynamic Forms — Salesforce Admins Blog", u:"https://admin.salesforce.com/blog/2023/3-ways-to-drive-productivity-with-dynamic-forms"},
                {l:"Are Salesforce Page Layouts Dead? (Work Orders still without Dynamic Forms as of Winter '25) — Salesforce Ben", u:"https://www.salesforceben.com/are-salesforce-page-layouts-dead/"},
                {l:"Dynamic Forms object support updates (Field Service mobile app uses native record pages) — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/groups/0F93A000000TyRhSAK"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"OmniRetail Group is implementing Salesforce Territory Management to automatically assign Opportunities to the appropriate sales territories based on product category and geographic region. The sales operations team wants to use Filter-Based Opportunity Territory Assignment to automate this process. What configuration is required to enable this feature?",
            note:"\"Develop a custom Apex Class\" doesn't mean writing it from scratch. Salesforce publishes a default class you can deploy as is or adapt, for example to use product category. Either way, the feature needs an Apex class that implements TerritoryMgmt.OpportunityTerritory2AssignmentFilter, selected in Territory Settings.",
            options:[
                {k:"A", t:"Define a Territory Assignment Rule with filter criteria that evaluates Opportunity fields for Territory Assignment."},
                {k:"B", t:"Define an Account Assignment Rules with filter criteria that determines Opportunity Territory Assignment."},
                {k:"C", t:"Develop a custom Apex Class that implements the Territory Assignment logic for Opportunities."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** Filter-based opportunity territory assignment is driven by Apex. You deploy a class that implements the TerritoryMgmt.OpportunityTerritory2AssignmentFilter interface. Its getOpportunityTerritory2Assignments method receives opportunity IDs and returns the territory to assign to each one. You then enable the feature in Territory Settings and select that class. Salesforce runs it when opportunities are created, or on demand with Run Opportunity Filter on the active territory model. Salesforce's default class picks the highest-priority territory of the opportunity's account. OmniRetail would adapt it so the choice also considers product category and region, and the chosen territory must be one assigned to the opportunity's account.

**Why A is wrong.** Territory assignment rules evaluate account fields, not opportunity fields. They assign accounts to territories; they can't assign an opportunity by its own values, such as product category.

**Why B is wrong.** Account assignment rules put accounts into territories, which is a prerequisite because an opportunity can only get a territory its account belongs to. But rules alone don't pick the territory for each opportunity. Filter-based opportunity assignment always needs the Apex filter class.`,
            sources:[
                {l:"TerritoryMgmt Namespace: OpportunityTerritory2AssignmentFilter (assigns a single territory to an opportunity) — Apex Reference Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_TerritoryMgmt.htm"},
                {l:"Enterprise Territory Management Implementation Guide (Enable and Set Up Filter-Based Opportunity Territory Assignment) — Salesforce PDF", u:"https://resources.docs.salesforce.com/210/latest/en-us/sfdc/pdf/salesforce_implementing_territory_mgmt2_guide.pdf"},
                {l:"Run the Opportunity Territory Assignment Filter (feature enabled and an Apex class specified) — Gyde", u:"https://gyde.ai/kb/run-the-opportunity-territory-assignment-filter"},
                {l:"OpportunityTerritory2AssignmentFilter anchored on the opportunity's Account — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/feed/0D5KX00000pPdyc0AC"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"GlobalEnergy Solutions is expanding its sales operations and needs to automatically assign Opportunities to the correct sales territories based on energy sector (residential, commercial, industrial) and geographic location. The company wants to implement Filter-Based Opportunity Territory Assignment. What is the prerequisite configuration for this feature?",
            note:"\"Define a custom Apex Class\" doesn't mean writing it from scratch. Salesforce publishes a default class you can deploy as is or adapt, for example to use energy sector. Either way, the feature needs an Apex class that implements TerritoryMgmt.OpportunityTerritory2AssignmentFilter, selected in Territory Settings. This is a near-duplicate of question 111 (OmniRetail): same feature and same answer, the Apex class. Here it asks for the \"prerequisite\" configuration and uses energy sector instead of product category, and the options are reordered: the Apex class is A here but C in 111, and the Territory Assignment Rule on Opportunity fields is C here but A in 111.",
            options:[
                {k:"A", t:"Define a custom Apex Class that contains the Territory Assignment logic for Opportunities."},
                {k:"B", t:"Create an Account Assignment Rule with filter criteria that determines which Territory each Opportunity belongs to."},
                {k:"C", t:"Create a Territory Assignment Rule with filter criteria that evaluates Opportunity fields for automatic territory assignment."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Filter-based opportunity territory assignment is driven by Apex. You deploy a class that implements the TerritoryMgmt.OpportunityTerritory2AssignmentFilter interface. Its getOpportunityTerritory2Assignments method receives opportunity IDs and returns the territory to assign to each one. You then enable the feature in Territory Settings and select that class. Salesforce runs it when opportunities are created, or on demand with Run Opportunity Filter on the active territory model. Salesforce's default class picks the highest-priority territory of the opportunity's account. GlobalEnergy would adapt it so the choice also considers energy sector and location, and the chosen territory must be one assigned to the opportunity's account.

**Why B is wrong.** Account assignment rules put accounts into territories, which matters because an opportunity can only get a territory its account belongs to. But they evaluate accounts, not opportunities, so they can't decide which territory each opportunity belongs to. Filter-based opportunity assignment always needs the Apex filter class.

**Why C is wrong.** Territory assignment rules evaluate account fields, not opportunity fields. They assign accounts to territories; they can't assign an opportunity by its own values, such as energy sector.`,
            sources:[
                {l:"TerritoryMgmt Namespace: OpportunityTerritory2AssignmentFilter (assigns a single territory to an opportunity) — Apex Reference Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_TerritoryMgmt.htm"},
                {l:"Enterprise Territory Management Implementation Guide (Enable and Set Up Filter-Based Opportunity Territory Assignment) — Salesforce PDF", u:"https://resources.docs.salesforce.com/210/latest/en-us/sfdc/pdf/salesforce_implementing_territory_mgmt2_guide.pdf"},
                {l:"Run the Opportunity Territory Assignment Filter (feature enabled and an Apex class specified) — Gyde", u:"https://gyde.ai/kb/run-the-opportunity-territory-assignment-filter"},
                {l:"OpportunityTerritory2AssignmentFilter anchored on the opportunity's Account — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/feed/0D5KX00000pPdyc0AC"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"OmniHealth Group uses a custom Patient_Visit__c object with a Private Organization-Wide Default. A team of regional coordinators needs read access to all visit records where the Facility_Type__c field equals \"Specialty Clinic\". Which sharing mechanism should the architect use to grant this access without manual intervention?",
            options:[
                {k:"A", t:"Owner-based Sharing Rule sharing records owned by the Specialty Clinic team with the regional coordinators' Role."},
                {k:"B", t:"Criteria-based Sharing Rule that shares Patient_Visit__c records with a Public Group containing the regional coordinators when Facility_Type__c equals \"Specialty Clinic\"."},
                {k:"C", t:"Manual Sharing by each record owner to add the regional coordinators to each qualifying record."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** The requirement depends on a field value (Facility_Type__c = "Specialty Clinic"), not on who owns the record, which is exactly what a criteria-based sharing rule does, and custom objects support it. The rule shares every matching visit Read Only with a public group of regional coordinators. Salesforce applies it automatically as records are created or edited: a visit that becomes a Specialty Clinic visit is shared, and one that changes type loses the share. Other visits stay private, and a public group works even if the coordinators sit in different roles.

**Why A is wrong.** An owner-based rule shares records by who owns them. Visits owned by the Specialty Clinic team aren't necessarily the Specialty Clinic visits: other users may own Specialty Clinic visits, and the team may own visits of other types. The access would drift from the actual Facility_Type__c values, and team changes would need rule maintenance.

**Why C is wrong.** Manual sharing by each owner is the "manual intervention" the requirement rules out. It depends on every owner remembering, doesn't adapt when Facility_Type__c changes, and manual shares are removed when a record changes owner.`,
            sources:[
                {l:"Sharing Rule Types (criteria-based rules use record values, not owners; available for custom objects) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"},
                {l:"Define Sharing Rules (owner-based vs criteria-based; share with roles or public groups) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_sharing_rules"},
                {l:"Protecting Force.com Custom Sharing Code (owner change deletes manual shares) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/2013/02/protecting-force-com-custom-sharing-code"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"EcoFleet Logistics has implemented a Partner Community for its 500 delivery partners. Each partner has multiple users who need access to Delivery_Manifest__c records associated with their partner account. The Delivery_Manifest__c object has a master-detail relationship with the Account object. What is the most efficient way to grant all users of a partner access to their associated manifests?",
            note:"Because Delivery_Manifest__c is the detail side of a master-detail to Account, its sharing is Controlled by Parent: a partner user who can see the partner account sees its manifests. So the sharing set really works through the Account. Sharing sets used to be thought of as a high-volume feature, but they now also work with Partner Community licenses.",
            options:[
                {k:"A", t:"Create a Sharing Rule that shares Delivery_Manifest__c with the Partner Role in the Role Hierarchy."},
                {k:"B", t:"Create a Sharing Set that automatically shares Delivery_Manifest__c records with Partner Users based on the Account relationship."},
                {k:"C", t:"Implement Apex Managed Sharing to create Share records for each Partner User."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** A sharing set grants community users access to records related to their own account or contact, with no rule per partner. An access mapping of User: Account to the partner account gives every user of a partner access to that account. Delivery_Manifest__c is the detail side of a master-detail relationship with Account, so its access is Controlled by Parent: anyone who can see the partner account can see its manifests. One sharing set covers all 500 partners and all their users automatically, including new users and new manifests.

**Why A is wrong.** A detail object in a master-detail relationship has no sharing settings of its own, so sharing rules can't be created on Delivery_Manifest__c. Even on the parent Account, sharing with each partner's role would take up to 500 rules, one per partner, which is far from efficient.

**Why C is wrong.** Apex managed sharing writes rows to an object's share table, and a detail object in a master-detail relationship has no share table: its access comes entirely from the parent. It would also be custom code to build and maintain for something a declarative sharing set does.`,
            sources:[
                {l:"SharingSet (licenses include Partner Community; access mapping from the user's Account) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingset.htm"},
                {l:"Control Access to Records (Controlled by Parent) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"},
                {l:"Understanding Sharing (share objects; detail records in master-detail inherit the master's sharing) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"},
                {l:"Configure External User Sharing (sharing sets and access mappings) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/external_user_sharing"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Apex Financial Services has a custom Loan_Application__c object with a Private OWD. The compliance team needs temporary access to specific loan applications for audit purposes. The compliance users are not in the role hierarchy above the record owners. What is the most appropriate way to grant this temporary access?",
            options:[
                {k:"A", t:"Create a criteria-based Sharing Rule that shares loan applications with the compliance Team based on application status."},
                {k:"B", t:"Ask the record owners to manually share each loan application with the compliance users."},
                {k:"C", t:"Use Apex Managed Sharing to programmatically grant access to compliance users for specific records."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** The access is for a team, on specific applications owned by many different people, and only for the audit. Apex managed sharing can grant exactly that. Code, for example an action that takes the list of applications selected for audit, inserts Loan_Application__Share rows for a public group of compliance users, with Read access and a custom Apex sharing reason such as Compliance_Audit. Because the reason is its own row cause, the shares survive owner changes during the audit, and at the end the same code can delete every share with that reason in one step. Owners don't have to do anything, and access is limited to the selected records for the audit period.

**Why B is wrong.** Manual sharing works for an occasional record, not for a team auditing records spread across many owners. Every owner would have to share each selected application, possibly with each compliance user, and later remember to remove those shares. Manual shares are also deleted if an application changes owner during the audit, so access could disappear before the audit ends.

**Why A is wrong.** A criteria-based rule shares every application matching the status, now and in the future, until someone deletes the rule. The audit covers specific applications chosen for review, not everything in a given status, and the access is meant to be temporary.`,
            sources:[
                {l:"Creating Apex Managed Sharing (custom sharing reasons; shares kept when the owner changes) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_creating_with_apex.htm"},
                {l:"Protecting Force.com Custom Sharing Code (owner change deletes manual shares) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/2013/02/protecting-force-com-custom-sharing-code"},
                {l:"Sharing Rule Types (criteria-based rules apply to all matching records) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"},
                {l:"Understanding Sharing (Apex managed sharing for complex sharing requirements) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"MediHealth Insurance has a complex role hierarchy with over 15 levels. The IT team is planning to merge two regional roles and reassign ownership of approximately 80,000 Policy__c records. The system is experiencing performance issues during the operation. Which Salesforce feature should the architect recommend to minimize performance impact?",
            note:"Salesforce calls the feature Deferred Sharing Calculation (Setup > Defer Sharing Calculations), not \"Deferred Sharing Recalculation\". It covers both group membership calculation and sharing rule calculation. A hierarchy deeper than about 10 levels is itself a performance risk worth reviewing, but that isn't one of the options.",
            options:[
                {k:"A", t:"Enable Deferred Sharing Recalculation to postpone Sharing Rule recalculations to a later time."},
                {k:"B", t:"Use Divisions to logically separate the data and reduce the number of records affected."},
                {k:"C", t:"Create Skinny Tables to improve query performance during the Ownership Transfer."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Merging two roles in a deep hierarchy and transferring about 80,000 records to new owners are the operations that trigger heavy sharing recalculation: group membership changes up the 15+ levels of the hierarchy, and re-evaluation of every sharing rule whose source or target roles change. During business hours this causes long-running jobs, lock contention and timeouts. Deferred Sharing Calculation lets an administrator suspend group membership and sharing rule calculations, merge the roles and reassign the Policy__c records, then resume the calculations and run a full sharing rule recalculation in a maintenance window, for example overnight or over a weekend. Some calculations can't be deferred, so the process should be tested first in a recently refreshed full sandbox.

**Why B is wrong.** Divisions partition the data of large deployments so that searches, list views and reports scan fewer records. They don't reduce the sharing recalculation caused by role changes and ownership transfers.

**Why C is wrong.** A skinny table copies frequently used fields so that read-only operations such as reports, list views and SOQL avoid joins. The cost here comes from writes to the sharing and group tables during the role merge and ownership transfer, which a skinny table doesn't affect.`,
            sources:[
                {l:"Deferred Sharing Calculations (suspend group membership and sharing rule calculations, resume in a maintenance window) — Salesforce Developers", u:"https://developer.salesforce.com/docs/platform/draes/guide/draes-tools-deferred-sharing-maintenance.html"},
                {l:"Defer Sharing Calculation — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-techniques-deferred-sharing-calculation.html"},
                {l:"Divisions (partitioning data to reduce records returned by queries and reports) — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-infrastructure-divisions.html"},
                {l:"Skinny Tables (speed up read-only operations such as reports) — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-infrastructure-skinny-tables.html"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"TechNova Solutions has a custom Project__c object with a Private OWD. Project managers need to see all projects, while project members should only see projects they are assigned to. The Project__c object has a lookup field to User for the project manager and a junction object Project_Assignment__c that links users to projects. What is the most scalable approach to grant project members access to their assigned projects?",
            note:"Option B keeps \"Projet_Assignment__c\" (Project_Assignment__c) and is missing a verb: it means a trigger on Project_Assignment__c that uses Apex managed sharing to create Project__Share records for each assigned user. The project managers' need to see all projects is a separate requirement, met for example with a sharing rule to their role or group, or View All on Project__c.",
            options:[
                {k:"A", t:"Create a criteria-based Sharing Rule that shares Projects with Project Members based on the Project Manager Field."},
                {k:"B", t:"Use Apex Managed Sharing in a Trigger on Projet_Assignment__c Share records for each assigned User."},
                {k:"C", t:"Create a Public Group containing all Project Members and share all Projects with that Group."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Who may see a project is defined by rows in the Project_Assignment__c junction object, a different set of users for each project, changing whenever someone is assigned or removed. Sharing rules can't express "the users linked to this record through a junction object", so the shares have to be created in code. A trigger on Project_Assignment__c inserts a Project__Share row for the assigned user when an assignment is created, and deletes it when the assignment is deleted or reassigned. It uses a custom Apex sharing reason (for example Project_Member), which is available because Project__c is a custom object. Those shares survive changes of project owner and are easy to recalculate with an Apex sharing recalculation class. Each member then sees exactly the projects they're assigned to, however many projects and members there are.

**Why A is wrong.** Criteria-based rules share with roles, groups or territories, not with users named on the record or in a related junction object. Basing a rule on the Project Manager field would also say nothing about who the project's members are.

**Why C is wrong.** Sharing all projects with a group of all project members gives every member every project, which breaks the requirement that members see only the projects they're assigned to.`,
            sources:[
                {l:"Understanding Sharing (Apex managed sharing for requirements declarative sharing can't meet) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"},
                {l:"Creating Apex Managed Sharing (custom sharing reasons; shares kept when the owner changes) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_creating_with_apex.htm"},
                {l:"Recalculating Apex Managed Sharing — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_recalc.htm"},
                {l:"Sharing Rule Types (rules share with roles, groups and territories) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"GlobalRetail Corp has a Customer_Account__c object with a Private OWD. The sales team uses a territory model where each account is assigned to a specific territory. Regional managers need access to all accounts in their territory, regardless of ownership. The territory structure is already configured in Salesforce Territory Management. What is the most efficient way to grant regional managers access to accounts in their territory?",
            note:"The prompt names a custom Customer_Account__c object, but the options all talk about Accounts. Territory Management (Sales Territories) assigns standard Account records to territories, so read the question as being about Account. Custom objects can't be assigned to territories.",
            options:[
                {k:"A", t:"Create a criteria-based Sharing Rule that shares Accounts with regional Managers based on the territory field."},
                {k:"B", t:"Use Territory-Based Sharing to automatically share Accounts with Users assigned to the same territory."},
                {k:"C", t:"Add Regional Managers to the Account Team for each Account in their Territory."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Territory Management is itself a sharing mechanism. When an account is assigned to a territory, manually or by an account assignment rule, every user assigned to that territory gets access to the account, regardless of who owns it. The access level comes from the model's default settings for accounts, and for opportunities, contacts and cases where enabled. Users in parent territories get access to records in the territories below them. Since the territories are already configured, assigning the regional managers to their territories is all it takes. Access then follows the accounts automatically as they're assigned to or moved between territories.

**Why A is wrong.** An account's territories aren't a field on the account that a criteria-based rule can test, and a rule would need maintaining in parallel with the territory model. Territory assignment already grants the access, so a separate rule only duplicates it.

**Why C is wrong.** Adding each regional manager to the account team of every account in their territory is manual work that never ends. Each new account, reassignment or change of manager means updating teams by hand, which is the opposite of efficient.`,
            sources:[
                {l:"Territory (users have at least read access to the territory's accounts, regardless of who owns them) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_territory.htm"},
                {l:"Territory2Settings (default access to accounts, opportunities, contacts and cases in territories) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_territory2settings.htm"},
                {l:"Enterprise Territory Management Implementation Guide — Salesforce PDF", u:"https://resources.docs.salesforce.com/204/latest/en-us/sfdc/pdf/salesforce_implementing_territory_mgmt2_guide.pdf"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"OmniCorp Industries uses a custom Invoice__c object with a master-detail relationship to Account. The Account object has a Private OWD. The accounts receivable team needs access to invoice records, but they do not have access to the parent account records. The AR team reports they cannot see any invoices. What is the root cause of this issue?",
            options:[
                {k:"A", t:"The AR Team's Profile lacks Read Permission on the Invoice__c Object."},
                {k:"B", t:"The AR Team cannot access invoices because they lack access to parent Account records, and invoice inherit Visibility from their parent."},
                {k:"C", t:"A Sharing Rule is missing to share invoices directly with the AR Team."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Invoice__c is the detail side of a master-detail relationship with Account, so its organization-wide default is Controlled by Parent: a user can see an invoice only if they can see its parent account (with Read on the parent giving Read on the detail, and Edit giving Edit). Account is Private, and the AR team has no access to the parent accounts through ownership, the role hierarchy, sharing rules or teams. So they can't see any invoice, whatever their object permissions say. The fix is to give the AR team at least Read access to the relevant accounts, for example with an account sharing rule to their group, or to grant View All on Invoice__c if they really need every invoice.

**Why A is wrong.** The scenario says what the AR team lacks: access to the parent accounts. Even with Read on Invoice__c in their profile or a permission set, they still wouldn't see any invoice without access to the parent account, so the missing record access is the root cause.

**Why C is wrong.** A detail object in a master-detail relationship has no sharing settings of its own, so sharing rules can't be created on Invoice__c at all. Its access can only come from the parent account.`,
            sources:[
                {l:"Control Access to Records (Controlled by Parent) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"},
                {l:"Understanding Sharing (detail records in master-detail inherit the master's sharing) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"},
                {l:"Create Object Relationships (master-detail: the master controls the detail's security and sharing) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_modeling/object_relationships"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Apex Consulting has a Client_Engagement__c object with a Private OWD. Engagement managers need to edit all engagement records, while consultants should only have read access to engagements they are assigned to. The Client_Engagement__c object has a lookup field to User for the engagement manager. What is the most efficient way to grant engagement managers edit access to all engagements?",
            note:"A is the best of these options, not an ideal design. The role hierarchy only gives managers access to engagements owned by users below them, so it covers all engagements only if every owner sits under the engagement manager roles. In a real org, a sharing rule that shares all Client_Engagement__c records Read/Write with the managers' role or public group, or the Modify All permission on the object, grants this without reshaping the hierarchy.",
            options:[
                {k:"A", t:"Place all Engagement Manager at the top of the Role Hierarchy to inherit access to all engagements."},
                {k:"B", t:"Create a criteria-based sharing Rule that shares Engagements with Engagement Managers when the Manager Field equals the current User."},
                {k:"C", t:"Use Apex Managed Sharing to grant Edit Access to Engagement Managers for all Engagements."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Users in a role inherit the same access as the owners of records below them in the role hierarchy: Read/Write on records owned by their subordinates, as long as Grant Access Using Hierarchies stays checked on Client_Engagement__c. With the engagement manager roles above the consultants and the other users who own engagements, managers get edit access to all those engagements with no rules or code. That's the declarative, zero-maintenance way to give a whole group access to everything beneath it.

**Why B is wrong.** Criteria-based sharing rules compare a record's field to fixed values. They can't compare a field to "the current user", and they share with roles, groups or territories, not with whoever is named in a lookup field. A rule like this can't be configured.

**Why C is wrong.** Apex managed sharing writes a share row for each record and user. Using it to grant access to every engagement means code, a share row for every engagement and manager, and constant upkeep as records and managers change. That's far from efficient when declarative tools can grant blanket access.`,
            sources:[
                {l:"Create a Role Hierarchy (users above a role get the owner's access to records below) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_roles"},
                {l:"Sharing Rule Types (criteria-based rules use record values and share with roles, groups and territories) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"},
                {l:"Understanding Sharing (Apex managed sharing for requirements declarative tools can't meet) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"TechDistributors Inc. has a Partner Community with over 1,000 partner companies. Each partner has multiple users. Partner users need to see Order__c records associated with their partner account. The Order__c object has a lookup relationship to Account. What is the most scalable way to grant partner users access to their orders?",
            note:"Sharing sets were long thought of as a high-volume (Customer Community) feature, but they now also work with Partner Community and Customer Community Plus licenses, so A is valid for partner users.",
            options:[
                {k:"A", t:"Create a Sharing Set that shares Order__c records with Partner Users based on the Account relationship."},
                {k:"B", t:"Create an owner-based Sharing Rule that shares Orders with Partner Users based on the Order Owner."},
                {k:"C", t:"Use Apex Managed Sharing to create Share records for each Partner User."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** A sharing set grants community users access to records whose lookup matches their own account or contact. Here Order__c has a lookup to Account that points to the partner's account, so one access mapping (User: Account = Order__c: Account) gives every user of every partner access to that partner's orders. It's one declarative configuration for all 1,000+ partners. New partners, new users and new orders are covered automatically, with no rule or code per partner, and nothing to maintain as the network grows.

**Why B is wrong.** Owner-based rules share records owned by a role or group with another role or group. Orders are typically owned by internal users, so to give each partner only its own orders you'd need roughly one rule per partner, over 1,000 rules, which is far beyond what's practical. Ownership also has nothing to do with which partner account an order belongs to.

**Why C is wrong.** Apex managed sharing could create a share for each order and partner user, but it's custom code to build and maintain. It also has to react to every new user, new order and account change, and it creates far more share rows than a sharing set needs. It's the least scalable option when a declarative sharing set already fits.`,
            sources:[
                {l:"SharingSet (licenses include Partner Community; access mapping from the user's Account to a lookup on the target object) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingset.htm"},
                {l:"Configure External User Sharing (sharing sets and access mappings) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/external_user_sharing"},
                {l:"Sharing Rule Types (owner-based rules share by record owner) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"HealthBridge Clinics has a custom Appointment__c object with a Private OWD. The clinic has a role hierarchy where physicians are above nurses. However, the clinic wants to ensure that physicians cannot see appointment records of nurses who work in a different department. What configuration should the architect recommend?",
            note:"Clearing Grant Access Using Hierarchies removes physicians' hierarchy access to all nurses' appointments, including those in their own department. If physicians should still see their own department's appointments, add that back with sharing rules, for example a criteria-based rule on Department per department public group.",
            options:[
                {k:"A", t:"Set the Appointment__c Object's OWD to Private and disable the \"Grant Access Using Hierarchies\" option."},
                {k:"B", t:"Create a Sharing Rule that restricts physicians from seeing Appointments from other departments."},
                {k:"C", t:"Use Apex Managed Sharing to remove Access for physicians to Appointments from other departments."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Physicians see nurses' appointments because of the role hierarchy: users above a record owner inherit the owner's access. Sharing can only add access, so the only way to stop that inheritance is at its source. On a custom object like Appointment__c, the organization-wide default has a Grant Access Using Hierarchies checkbox. With the default at Private and that box cleared, physicians no longer get access to nurses' appointments just by being above them. Any access they should keep, such as to their own department's appointments, can then be granted precisely with sharing rules.

**Why B is wrong.** Sharing rules only open access; there is no such thing as a rule that restricts or hides records. A rule can't take away the access physicians get from the role hierarchy.

**Why C is wrong.** Apex managed sharing also only adds access by creating share rows. Role hierarchy access isn't stored as share rows that code could delete; Salesforce works it out from the hierarchy at runtime. Apex can't remove it.`,
            sources:[
                {l:"Create a Role Hierarchy (Grant Access Using Hierarchies can be disabled for custom objects) — Trailhead", u:"https://trailhead.salesforce.com/data_security/data_security_roles"},
                {l:"Locking Down Record Access in Salesforce (Private plus deselect Grant Access Using Hierarchies on a custom object) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/2013/12/locking-down-record-access-in-salesforce"},
                {l:"Understanding Sharing (role hierarchy access is derived at runtime and not stored in sharing records) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/api/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"GlobalEnergy Solutions needs to implement a sharing model where Project__c records are shared with users based on the project's Energy_Type__c field (Solar, Wind, Hydro). Different teams specialize in different energy types. What is the most efficient way to grant team members access to projects of their specialty?",
            options:[
                {k:"A", t:"Create separate Roles for each energy type Team and use Owner-based Sharing Rules."},
                {k:"B", t:"Create Public Groups for each energy Type Team and use Criteria-based Sharing Rules on Project__c."},
                {k:"C", t:"Use Apex Managed Sharing to dynamically share Projects based on the Energy Type Field."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Access depends on a field value (Energy_Type__c), not on who owns the project, which is exactly what criteria-based sharing rules are for, and custom objects support them. Create one public group per specialty team (Solar, Wind, Hydro), then three criteria-based rules on Project__c, each sharing projects with one energy type with that team's group. Public groups fit teams that cut across the role hierarchy. Salesforce applies the rules automatically as projects are created or reclassified, and adding someone to a team is just adding them to the group. It's all declarative, with only three rules.

**Why A is wrong.** Owner-based rules share by who owns the project, not by its energy type. A Solar project owned by someone outside the Solar team wouldn't reach the Solar specialists, and a Wind project owned by a Solar user would be shared with the wrong team. Creating extra roles per team would also distort the role hierarchy, which should reflect reporting lines.

**Why C is wrong.** Apex managed sharing is for logic declarative rules can't express. A rule on a single picklist value is exactly what criteria-based sharing handles, so code would add build, test and maintenance effort for no benefit.`,
            sources:[
                {l:"Sharing Rule Types (criteria-based rules use record values, not owners; available for custom objects) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"},
                {l:"Define Sharing Rules (owner-based vs criteria-based; share with roles or public groups) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_sharing_rules"},
                {l:"Understanding Sharing (Apex managed sharing for requirements declarative tools can't meet) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"FinSecure Bank has implemented a Customer Community for its retail banking customers. Customers need to view Loan_Application__c records associated with their account. The Loan_Application__c object has a lookup relationship to Account. What is the most efficient way to grant customers access to their loan applications?",
            options:[
                {k:"A", t:"Create a Sharing Rule that shares Loan Applications with customers based on the Account Owner."},
                {k:"B", t:"Create a Sharing Set that shares Loan_Application__c with Community Users based on the Account relationship."},
                {k:"C", t:"Use Apex Managed Sharing to create Share records for each Customer."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Customer Community users are high-volume users: they have no roles, so they don't take part in the role hierarchy or sharing rules. Sharing sets are how they get record access. Loan_Application__c has a lookup to Account, so one access mapping (User: Account = Loan_Application__c: Account) gives each customer access to the loan applications linked to their own account, with Read Only access since they only need to view them. One declarative configuration covers every customer, including new customers and new applications, with nothing to maintain.

**Why A is wrong.** Sharing rules can't share records with Customer Community users, because high-volume users have no roles and can't be targeted by sharing rules. Sharing by the account owner would also follow the internal owner, not which customer the application belongs to.

**Why C is wrong.** Apex managed sharing would create a share row for each application and customer. That's custom code to build and maintain, and it scales badly for a retail customer base. A sharing set already provides the same access declaratively.`,
            sources:[
                {l:"SharingSet (access mapping from the user's Account to a lookup on the target object) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingset.htm"},
                {l:"Configure External User Sharing (sharing sets and access mappings) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/external_user_sharing"},
                {l:"Salesforce Experience Cloud Sharing Model: A Deep Dive for Admins (high-volume users have no roles; sharing sets) — Salesforce Ben", u:"https://www.salesforceben.com/salesforce-experience-cloud-sharing-model-a-deep-dive-for-admins/"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"OmniRetail Group has a custom Sales_Order__c object with a Private OWD. The sales team uses a complex role hierarchy with 20 levels. The company is planning to restructure the sales organization, which will involve merging roles and reassigning ownership of over 100,000 sales orders. The IT team is concerned about system performance. Which feature should the architect recommend?",
            note:"Option B keeps the dump's typo \"an reduce\" (and reduce). Salesforce calls the feature Deferred Sharing Calculation (Setup > Defer Sharing Calculations), not \"Deferred Sharing Recalculation\"; it covers group membership and sharing rule calculation. A 20-level hierarchy is well beyond the usual guidance of about 10 levels, which is a performance risk in itself.",
            options:[
                {k:"A", t:"Enable Deferred Sharing Recalculation to postpone Sharing Rule recalculations."},
                {k:"B", t:"Use Divisions to logically separate the data an reduce the number of records affected."},
                {k:"C", t:"Create a custom index on the Sales_Order__c Object to improve performance."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Merging roles in a 20-level hierarchy and transferring over 100,000 Sales_Order__c records to new owners are the operations that trigger heavy sharing recalculation: group membership changes all the way up the hierarchy, and re-evaluation of every sharing rule whose source or target roles change. Run during normal hours, this causes long-running jobs, lock contention and timeouts. Deferred Sharing Calculation lets an administrator suspend group membership and sharing rule calculations, merge the roles and reassign the orders, then resume the calculations and run a full sharing rule recalculation in a maintenance window. Some calculations can't be deferred, so the process should be tested first in a recently refreshed full sandbox.

**Why B is wrong.** Divisions partition the data of large deployments so that searches, list views and reports scan fewer records. They don't reduce the sharing recalculation caused by role changes and ownership transfers.

**Why C is wrong.** A custom index speeds up selective queries and reports that filter on the indexed field. The cost here comes from writes to the sharing and group tables during the role merge and ownership transfer, which an index on Sales_Order__c doesn't affect.`,
            sources:[
                {l:"Deferred Sharing Calculations (suspend group membership and sharing rule calculations, resume in a maintenance window) — Salesforce Developers", u:"https://developer.salesforce.com/docs/platform/draes/guide/draes-tools-deferred-sharing-maintenance.html"},
                {l:"Defer Sharing Calculation — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-techniques-deferred-sharing-calculation.html"},
                {l:"Divisions (partitioning data to reduce records returned by queries and reports) — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-infrastructure-divisions.html"},
                {l:"Indexes (speed up selective queries) — Salesforce Large Data Volumes Best Practices", u:"https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-infrastructure-indexes.html"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Apex Logistics has a Shipment__c object with a Private OWD. The operations team needs to grant access to Shipment__c records to external carriers who are not Salesforce users. The carriers need to view shipment status through a public portal. What is the most appropriate way to grant this access?",
            note:"B is right for a truly public portal, but anything shared with the guest user is visible to anyone who can reach the site. Share only the fields and records carriers really need. If carriers should see only their own shipments, give them logins (for example External Apps or Customer Community licenses) and use a sharing set instead.",
            options:[
                {k:"A", t:"Create a Sharing Rule that shares shipments with a public group containing the carriers."},
                {k:"B", t:"Use Guest User sharing to grant access to shipments for unauthenticated Portal Users."},
                {k:"C", t:"Create a Permission Set for carriers and assign it to the Guest Users."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** People who aren't Salesforce users and browse a public Experience Cloud site without logging in are served by the site's guest user. Under Secure Guest User Record Access, the guest user can't see any record unless a sharing rule explicitly grants access. That rule is a criteria-based guest user sharing rule (rule type "Guest user access, based on criteria"), which can grant Read Only access, for example to Shipment__c records in a status carriers should track. With Read on Shipment__c and on the status field in the guest user profile, the public portal can display those shipments.

**Why A is wrong.** A public group can only contain Salesforce users, roles and other groups. Carriers who aren't Salesforce users can't be members, so a rule sharing with such a group gives them nothing.

**Why C is wrong.** Object and field permissions only let a user use an object; they don't give access to any particular record. With Shipment__c Private, the guest user still sees no shipments until a guest user sharing rule shares them. Also, the guest user isn't "the carriers": it's one shared account for every anonymous visitor to the site.`,
            sources:[
                {l:"Give Guest Users Access to Read Records — Experience Cloud Developer Guide", u:"https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-give-guest-users-read-access-to-records.html"},
                {l:"Protecting Your Data: Essential Actions to Secure Experience Cloud Guest User Access — Salesforce Blog", u:"https://www.salesforce.com/blog/protecting-your-data-essential-actions-to-secure-experience-cloud-guest-user-access/"},
                {l:"Configure Data Access for Your Site (rule type: Guest user access, based on criteria; Read Only) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/nonprofit_volunteer_website/configure-data-access-for-your-site"},
                {l:"Secure Guest Users (guest user profile and best practices) — Salesforce PDF", u:"https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/communities_secure_guest_users.pdf"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"MediHealth Pharmaceuticals has a custom Clinical_Trial__c object with a Private OWD. The object has a lookup field to User for the \"Principal Investigator\". The principal investigator needs full access to the trial record, but other users in the same role should not have access. What is the most efficient way to grant the principal investigator access?",
            note:"\"Full access\" here means Read/Write. Apex managed sharing can grant Read or Edit, but only the owner (and users above the owner in the hierarchy, or admins) gets Full Access, which adds delete, transfer and sharing. If the investigator truly needed those, ownership would be the way, but that would change who owns the trial.",
            options:[
                {k:"A", t:"Create a Criteria-based Sharing Rules that shares trials with the principal investigator's Role when the investigator Field is populated."},
                {k:"B", t:"Use Apex Managed Sharing to grant access to the User identified in the principal investigator field."},
                {k:"C", t:"Make the principal investigator the record owner so they automatically have access."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** The recipient is a single user named in a lookup field, and it differs from trial to trial. Sharing rules can only target roles, groups and territories, so a user named in a field can only be given access in code. A trigger on Clinical_Trial__c inserts a Clinical_Trial__Share row for the user in the Principal Investigator field, with Edit access and a custom Apex sharing reason (for example Principal_Investigator). When the field changes, it deletes that share and creates one for the new investigator. Only that one user gets access, colleagues in the same role don't, and because the share has its own reason, it survives changes of record owner.

**Why A is wrong.** Sharing with the investigator's role gives access to everyone in that role (and everyone above it), which is exactly what the requirement rules out. Criteria-based rules can't target "the user in this field".

**Why C is wrong.** Making the investigator the owner changes what ownership means for the trial: who manages it, reporting, assignment and the role hierarchy access of the original owner's managers. It also has to be kept in sync by hand or with automation whenever the investigator changes. The investigator is tracked in a dedicated field precisely because they aren't necessarily the owner.`,
            sources:[
                {l:"Creating Apex Managed Sharing (custom sharing reasons; shares kept when the owner changes) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_creating_with_apex.htm"},
                {l:"Understanding Sharing (Apex managed sharing; access levels Read and Edit) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"},
                {l:"Sharing Rule Types (rules share with roles, groups and territories) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"EcoTech Solutions has a Service_Request__c object with a Private OWD. The company uses a queue-based assignment model where service requests are assigned to queues, and queue members work on them. Queue members need access to service requests assigned to their queue. What is the most efficient way to grant this access?",
            note:"In practice no extra sharing is needed: when a queue owns a record, the queue members (and users above them in the role hierarchy) already have access to it, even with a Private default. A is the only option that relies on declarative, group-based sharing rather than code or ownership changes, so it's the intended answer. A sharing rule matters if members must also keep access after a member takes ownership from the queue.",
            options:[
                {k:"A", t:"Create a Sharing Rule that shares Service Requests with the Queue's Public Group."},
                {k:"B", t:"Use Apex Managed Sharing to share Service Requests with Queue Members."},
                {k:"C", t:"Make Queue Members the record Owners so they automatically have access."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Queue-based access is group-based access. A queue behaves like a group: when it owns a service request, Salesforce shares the record with the queue through a single share row that points at the queue, and every member of the queue gets access through their membership. The sharing engine resolves membership at runtime, so adding or removing someone from the queue instantly changes what they can see. A declarative, group-based sharing rule follows the same model: Service_Request__c records owned by the queue are shared with a public group holding the same members, which also keeps team access after one member takes a request out of the queue. No code and no ownership changes are needed.

**Why B is wrong.** Apex managed sharing would write share rows per record and member and have to react to every assignment and membership change. That's custom code for access that queues and groups already provide declaratively.

**Why C is wrong.** A record has a single owner, so it can't be owned by all queue members at once. Taking requests out of the queue to give them to individuals defeats the queue model, where any member can pick up the work.`,
            sources:[
                {l:"Understanding Sharing (records can be owned by a queue for custom objects, cases and leads) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"},
                {l:"Queue ownership and sharing (one share row pointing at the queue; membership resolved at runtime) — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/feed/0D5KX00000pQLMt0AO"},
                {l:"Records owned by a queue are visible to all queue members — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/feed/0D5KX00000pPtWn0AK"},
                {l:"Sharing Rule Types (owner-based and criteria-based rules) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"GlobalFinance Corp has a custom Investment_Account__c object with a Private OWD. Financial advisors need access to their clients' accounts, and branch managers need access to all accounts in their branch. The role hierarchy is structured by branch, with managers above advisors. What is the most efficient way to grant managers access to all accounts in their branch?",
            note:"Option C keeps the dump's typo \"tot\" (to). B relies on Grant Access Using Hierarchies staying checked for Investment_Account__c, which is the default; it can be cleared only on custom objects.",
            options:[
                {k:"A", t:"Create a criteria-based Sharing Rule that shares Accounts with Managers based on the Branch Field."},
                {k:"B", t:"Use the Role Hierarchy to automatically grant Managers access to Accounts owned by advisors in their branch."},
                {k:"C", t:"Add Managers tot the Account Team for each Account in their branch."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** The role hierarchy already mirrors the branch structure, with each branch manager above that branch's advisors. Users above a record owner in the role hierarchy automatically get the same access as the owner, so each manager can see and edit every Investment_Account__c record owned by the advisors in their branch. Managers in other branches can't, because those advisors aren't below them. It needs no rules, teams or code: it's built in, and it adjusts automatically when advisors join, move branch or take over accounts.

**Why A is wrong.** A criteria-based rule per branch would work, but it duplicates access the role hierarchy already gives. It needs one rule per branch and depends on the Branch field being kept accurate on every account, so it's more configuration and maintenance for nothing.

**Why C is wrong.** Account teams exist for the standard Account object, not for a custom Investment_Account__c object. Even where they exist, adding each manager to every account by hand is endless manual work.`,
            sources:[
                {l:"Create a Role Hierarchy (users above a role get the owner's access to records below) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_roles"},
                {l:"Understanding Sharing (role hierarchy access derived at runtime; can be disabled for custom objects) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"},
                {l:"Sharing Rule Types (criteria-based rules) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Apex Manufacturing has a custom Work_Order__c object with a Private OWD. The company has implemented a territory model where work orders are assigned to territories based on the customer's location. Technicians need access to work orders in their assigned territory. What is the most efficient way to grant technicians access to work orders in their territory?",
            note:"Option B keeps the dump's typo \"User\" (Use). B is the exam's intended answer, matching the GlobalRetail territory question. In a real org, Sales Territories assign Account records, not a custom Work_Order__c, so on this custom object the working option would be A: one criteria-based rule per territory, shared with a group of that territory's technicians. With the standard WorkOrder object and Field Service, its sharing settings share work orders with assigned resources, and the managed package's sharing jobs share records with the members of each service territory's public group.",
            options:[
                {k:"A", t:"Create a criteria-based Sharing Rule that shares Work Orders with Technicians based on the Territory Field."},
                {k:"B", t:"User Territory-Based Sharing to automatically share Work Orders with Users assigned to the same Territory."},
                {k:"C", t:"Add technicians to the Work Order Team for each Work Order in their Territory."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** The territory model is already in place, so the efficient approach is to let territory assignment drive access instead of building a parallel sharing structure. Users assigned to a territory get access to the records assigned to that territory, at the access level set for the model, without rules to maintain. When a work order is assigned to a territory, or a technician joins or leaves one, access follows automatically.

**Why A is wrong.** A criteria-based rule on a Territory field needs one rule per territory, each shared with a group that mirrors the territory's technicians. That's a second structure to keep in sync with the territory model, and every new territory or technician change means updating rules and groups.

**Why C is wrong.** Work_Order__c has no built-in team feature like account or opportunity teams, and adding technicians to each work order by hand is endless manual work that never keeps up with new orders.`,
            sources:[
                {l:"Territory (users have at least read access to the territory's records, regardless of owner) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_territory.htm"},
                {l:"FieldServiceSettings (share service appointments and their parent work orders with assigned resources) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_fieldservicesettings.htm"},
                {l:"Field Service sharing jobs and user territories (public groups per territory) — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/feed/0D5KX00000PXzBp0AL"},
                {l:"Sharing Rule Types (criteria-based rules) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"HealthNet Insurance has a Customer Community for its policyholders. Policyholders need to view Claim__c records associated with their policy. The Claim__c object has a lookup relationship to Policy__c, which is associated with the policyholder's account. What is the most efficient way to grant policyholders access to their claims?",
            note:"A sharing set access mapping matches the user's account or contact to a lookup on the target object itself. Here the account is one step away (Claim__c → Policy__c → Account), so in practice you'd add an Account lookup on Claim__c, filled from the policy by a flow or formula-driven automation, and map User: Account to it. B is still the intended answer: Customer Community users have no roles, which rules out A.",
            options:[
                {k:"A", t:"Create a Sharing Rule that shares Claims with policyholders based on the Claim Owner."},
                {k:"B", t:"Create a Sharing Set that shares Claim__c records with Community Users based on the policy relationship."},
                {k:"C", t:"Use Apex Managed Sharing to create Share records for each policyholder."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Customer Community users are high-volume users: they have no roles and don't take part in sharing rules, so sharing sets are how they get record access. A sharing set gives each policyholder access to the records related to their own account or contact. Here that means the claims tied, through their policy, to the policyholder's account, with Read Only access since they only need to view them. One declarative configuration covers every policyholder, including new customers and new claims, with nothing to maintain per user.

**Why A is wrong.** Sharing rules can't target Customer Community users, because high-volume users have no roles and can't be members of the groups sharing rules use. Sharing by claim owner would also follow the internal owner, not the policyholder the claim belongs to.

**Why C is wrong.** Apex managed sharing would create a share row for each claim and policyholder. That's custom code to build and maintain, and it scales badly for a large retail customer base. A sharing set gives the same access declaratively.`,
            sources:[
                {l:"SharingSet (access mapping from the user's Account or Contact to a lookup on the target object) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingset.htm"},
                {l:"Configure External User Sharing (sharing sets and access mappings) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/external_user_sharing"},
                {l:"Platform Sharing Architecture (high-volume users don't use roles or the standard sharing model) — Salesforce Architects", u:"https://architect.salesforce.com/fundamentals/platform-sharing-architecture"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"OmniTech Solutions has a custom Support_Ticket__c object with a Private OWD. The support team uses a case assignment rule to assign tickets to support agents. Support managers need to see all tickets, regardless of ownership, to monitor team performance. What is the most efficient way to grant managers access to all tickets?",
            note:"Assignment rules exist only for Cases and Leads; on a custom Support_Ticket__c object, routing would use a flow or Omni-Channel instead. A relies on Grant Access Using Hierarchies staying checked for Support_Ticket__c, which is the default. It covers every ticket owned by agents below the managers. Tickets owned by users outside that branch, or by a queue, would need a sharing rule.",
            options:[
                {k:"A", t:"Place Support Managers at the top of the Role Hierarchy above all Support Agents."},
                {k:"B", t:"Create a criteria-based Sharing Rule that shares all tickets with the Support Manager Role."},
                {k:"C", t:"Use Apex Managed Sharing to grant Managers access to all tickets."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Managers monitoring their agents' work is exactly what the role hierarchy is for. Users above a record owner in the role hierarchy automatically get the same access as the owner. With the support manager role above all support agent roles, managers see every ticket owned by their agents, whoever the assignment rule picks, with no rules or code. Access follows automatically when tickets are reassigned or agents join or leave the team.

**Why B is wrong.** A criteria-based rule shares records that match a field condition. "All tickets" isn't a field condition, so it would need an artificial criterion that every ticket meets, and it duplicates access the role hierarchy already gives. It's more configuration to maintain for no benefit.

**Why C is wrong.** Apex managed sharing would write share rows for every ticket and manager and have to keep them in sync as tickets are created and reassigned. That's custom code for access the role hierarchy provides out of the box.`,
            sources:[
                {l:"Create a Role Hierarchy (users above a role get the owner's access to records below) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_roles"},
                {l:"Understanding Sharing (role hierarchy access derived at runtime; can be disabled for custom objects) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"},
                {l:"Sharing Rule Types (criteria-based rules use record values) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Apex Retail Group has a custom Customer_Feedback__c object with a Private OWD. The feedback records contain sensitive customer information. The legal team needs access to feedback records for compliance audits, but only for customers in specific industries. The Customer_Feedback__c object has a lookup field to Account, and the Account object has an Industry__c field. What is the most efficient way to grant the legal team access to feedback records for the relevant industries?",
            note:"Option A keeps the dump's typo \"eveluate\" (evaluate). A common declarative alternative, not offered here, is to copy the account's industry onto Customer_Feedback__c with a record-triggered flow (into a picklist or text field, not a formula) and then use a criteria-based rule on that field.",
            options:[
                {k:"A", t:"Create a criteria-based Sharing Rule on Customer_Feedback__c that uses a cross-object filter to eveluate the Account's Industry field."},
                {k:"B", t:"Create a Sharing Rule on Account that shares accounts with the legal Team, and feedback records will inherit access."},
                {k:"C", t:"Use Apex Managed Sharing to dynamically share feedback records based on the Account's Industry."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** The condition lives on a related record, the Account's Industry__c, and neither declarative option can evaluate it. Apex managed sharing can: a trigger on Customer_Feedback__c (and on Account, for when Industry__c changes) looks up the account's industry. For feedback in the audited industries, it inserts a Customer_Feedback__Share row for the legal team's public group, with Read access and a custom sharing reason such as Legal_Audit. Records outside those industries are never shared, which matters for sensitive data, and an Apex sharing recalculation class can rebuild the shares if the list of industries changes.

**Why A is wrong.** Criteria-based sharing rules can only evaluate fields on the object itself. They can't use cross-object references, and formula fields that pull values from a parent aren't supported as criteria either, so a rule on Customer_Feedback__c can't test Account.Industry__c.

**Why B is wrong.** Child records inherit their parent's access only in a master-detail relationship, where the detail is Controlled by Parent. Customer_Feedback__c has a lookup to Account and its own Private default, so sharing the account gives the legal team nothing on the feedback records. It would also expose the whole account, not just the feedback.`,
            sources:[
                {l:"Sharing Rule Types (criteria-based rules: supported field types for the sharing criteria) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"},
                {l:"Creating Apex Managed Sharing (custom sharing reasons) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_creating_with_apex.htm"},
                {l:"Control Access to Records (Controlled by Parent applies to master-detail) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"A sales rep at Universal Containers was added to an opportunity team with Read/Write permissions. Which action is she allowed to perform in the opportunity?",
            options:[
                {k:"A", t:"Update opportunity stage."},
                {k:"B", t:"Replace opportunity owner."},
                {k:"C", t:"Add/remove members in the opportunity team."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Read/Write access on an opportunity team (the Edit access level) lets the member view and edit the opportunity record itself. Updating fields such as Stage, Amount or Close Date is exactly what that access is for, as long as her profile or permission sets allow editing opportunities and the Stage field.

**Why B is wrong.** Changing the owner is a transfer, which needs Full Access to the record. Only the owner, users above the owner in the role hierarchy and administrators (or users with the Transfer Record or Modify All permissions) have it. Team access is either Read Only or Read/Write and never includes transfer.

**Why C is wrong.** Opportunity teams are managed by the opportunity owner, users above the owner in the role hierarchy and administrators. In the user interface, the Add Team Members button only appears for the owner or someone above the owner, so a Read/Write team member can't add or remove team members.`,
            sources:[
                {l:"OpportunityTeamMember (users set up teams for the opportunities they own; Read or Edit access level) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_opportunityteammember.htm"},
                {l:"Understanding Sharing (Full Access: view, edit, transfer, share, delete) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"},
                {l:"Add Team Members button only for the owner or users above the owner — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/feed/0D54V00007T4CRlSAN"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"Universal Containers uses Standard WorkOrder object to track various work orders sent to field agents. Currently, the WorkOrder object has more than 400 fields. There are eight different types of work order processes established. The Director of Customer Service wants to ensure that field agents gets to see only required information specific to the WorkOrder type they are addressing. Which option is recommended to implement this requirement?",
            note:"B is the exam's intended answer, matching the Universal Containers Case version and the HomeService Work Order question. In practice, Work Order was one of the last standard objects to get Dynamic Forms (still missing as of Winter '25). Field agents usually work in the Field Service mobile app, which uses its own native record pages and reads page layouts, so C (page layouts per Work Order record type) is often what actually reaches them. Either way, the eight types should be Work Order record types.",
            options:[
                {k:"A", t:"Use a custom LWC to override the view action of WorkOrder with custom metadata type defining relevant fields per WorkOrder type."},
                {k:"B", t:"Use Dynamic form to add different page sections and control visibility of sections by Work Order RecordType value."},
                {k:"C", t:"Use different page layouts per work order type with different sections representing key information about the specific work order type."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** The eight work order processes become WorkOrder record types. Dynamic Forms then breaks the Record Detail component into individual field sections on one Lightning record page. Each section holds the fields for one type and has a visibility rule on the record type, so field agents see only what's relevant to the work order in front of them. One page replaces eight large layouts, only the visible sections are rendered (which helps with 400+ fields), and further rules, for example on Status, need no new layout. It's all declarative.

**Why A is wrong.** A custom LWC override driven by custom metadata rebuilds what Dynamic Forms already does declaratively. It's custom code to build, test and maintain, and it replaces the standard record view along with features such as inline editing, highlights and related lists.

**Why C is wrong.** Eight page layouts, one per record type, would also show only the relevant fields, and it's the classic approach. It isn't the recommended option: every field change has to be repeated across up to eight large layouts, a layout can't adapt within a type, and each layout renders its whole detail section.`,
            sources:[
                {l:"Get Started with Dynamic Forms (field and section components; supported for most LWC-enabled standard objects) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder/get-started-with-dynamic-forms-lab"},
                {l:"3 Ways to Drive Productivity with Dynamic Forms — Salesforce Admins Blog", u:"https://admin.salesforce.com/blog/2023/3-ways-to-drive-productivity-with-dynamic-forms"},
                {l:"Are Salesforce Page Layouts Dead? (Work Orders still without Dynamic Forms as of Winter '25) — Salesforce Ben", u:"https://www.salesforceben.com/are-salesforce-page-layouts-dead/"},
                {l:"Dynamic Forms object support updates (Field Service mobile app uses native record pages) — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/groups/0F93A000000TyRhSAK"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers implemented Sales Cloud and requested that sales agents have access to products and prices the company sells, and to be able to create opportunities for its customers. What should the organization-wide defaults be for pricebook?",
            note:"Option B means the \"View Only\" setting. Price books have their own organization-wide default values (No Access, View Only, Use), not the Private / Public Read Only / Public Read/Write values other objects use.",
            options:[
                {k:"A", t:"Public Read-Only"},
                {k:"B", t:"View"},
                {k:"C", t:"Use"}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** Price books have their own organization-wide default values: No Access, View Only and Use. Use lets every user see every price book and select it to add its products and prices to opportunities. Since all sales agents should see the products and prices UC sells and create opportunities with them, Use is the default that meets the requirement with no extra sharing. Users still need the matching object permissions, such as Read on products and Create and Edit on opportunities.

**Why A is wrong.** Public Read-Only isn't a price book setting; it's an organization-wide default value for objects such as accounts and custom objects. Price books only offer No Access, View Only and Use.

**Why B is wrong.** View Only lets users see price books and their entries but not use them on opportunities. Agents could look up prices, but they couldn't add the products to the opportunities they create unless each price book were shared with them at the Use level.`,
            sources:[
                {l:"Control Access to Price Books and Products (price book defaults; View Only means no one can use them) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/manage-products-prices-quotes-orders/control-access-price-books-products"},
                {l:"User can't add product to an opportunity: price book access extended with a View Only or No Access default — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/feed/0D54S00000A7W1hSAF"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers (UC) has 200 distributors that use Partner Community licenses. Partners cannot see each other's data, but UC is also trying to give more visibility to data for certain individuals at a distributor. Which scalable option give users in the partner manager role access to all case and container records for partner users at the same distributor?",
            note:"Strictly, users in the partner Manager role already get records owned by the Partner User role below them through the role hierarchy. Super User access adds records owned by others in the same role and below, so it covers peers too. It applies to cases, leads, opportunities and custom objects (such as containers), and must first be enabled in the community's settings.",
            options:[
                {k:"A", t:"Create an ownership based sharing rule."},
                {k:"B", t:"Give Super User permission to the individual partner manager users."},
                {k:"C", t:"Create sharing sets."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Partner Super User access is built for exactly this: selected partner users get access to the records owned by the other partner users at their own distributor, in the same role or below. It applies to cases, leads, opportunities and custom objects, so it covers both cases and the custom container records. Once enabled, it's switched on per user (from the contact's Manage External User menu or with the permission), so only the chosen partner managers get the wider view. It works the same way for all 200 distributors without a rule per distributor, and it never crosses into another distributor's data.

**Why A is wrong.** An owner-based rule would need roughly one rule per distributor, sharing that distributor's partner users' records with that distributor's manager role. That's around 200 rules to create and maintain, which doesn't scale.

**Why C is wrong.** Sharing sets give access to records linked to the user's own account or contact through a lookup. They don't grant access based on who owns the records, so they can't give managers everything their colleagues own. They're also mostly used where users have no roles.`,
            sources:[
                {l:"Super user access for cases, leads, opportunities and custom objects owned by community users (Sharing within Salesforce communities) — Advanced Administrator Certification Guide", u:"https://ibooks.qq.com/read/1036698362/44"},
                {l:"Configure Super User Access (same role or below at the partner account) — Community Cloud Consultant practice reference", u:"https://certmage.com/practice-tests/community-cloud-consultant/question/universal-containers-builds-a-partner-community-for-their-dealers-d3baz4/"},
                {l:"Set Up the Account Role Hierarchy (partner manager above partner user) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/account_roles_hierarchy"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"A sales coach at Universal Containers wants to create and share a report folder with other sales coaches. Which two permissions are required to accomplish this?",
            note:"With enhanced folder sharing, whoever creates a folder becomes its Manager and can share it, so Create Report Folders alone would let the coach share a folder they create. Manage Reports in Public Folders is broader: it lets a user share, edit and delete any public report folder. A is the answer key's pair and the only option that includes Create Report Folders.",
            options:[
                {k:"A", t:"Create Report Folders and manage Reports in Public Folders"},
                {k:"B", t:"Create and customize Reports and Report Folders"},
                {k:"C", t:"Manage Reports in Public Folders and edit My Reports"}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Two separate abilities are needed: creating the folder and sharing it. Create Report Folders lets the coach create a new report folder (it requires Create and Customize Reports). Sharing a folder with other users needs Manager access to that folder or Manage Reports in Public Folders, which lets a user share, edit and delete public report folders. Together, these let the coach create the folder and share it with the other sales coaches, for example through a public group or their role, at Viewer, Editor or Manager level.

**Why B is wrong.** "Create and customize Reports and Report Folders" isn't one permission or a valid pair. Create and Customize Reports lets a user build and edit reports, but it doesn't by itself let them create folders or share them.

**Why C is wrong.** Edit My Reports lets a user edit, move, save and delete their own reports in shared folders. Neither it nor Manage Reports in Public Folders gives the ability to create a new folder, which is the first half of the requirement.`,
            sources:[
                {l:"Analytics Folder Sharing (giving access requires Manager access or Manage Reports in Public Folders; Create Report Folders) — Salesforce PDF", u:"https://resources.docs.salesforce.com/210/latest/en-us/sfdc/pdf/salesforce_analytics_folder_sharing_cheatsheet.pdf"},
                {l:"FolderShare (Viewer, Editor or Manager access to report and dashboard folders) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_foldershare.htm"},
                {l:"The Manage Reports in Public Folders permission (share, edit and delete any public report folder) — Salesforce Lightning Reporting and Dashboards", u:"https://www.oreilly.com/library/view/salesforce-lightning-reporting/9781788297387/bdcd86f9-0eb1-4e36-8fe2-7296d06b84c7.xhtml"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"At Universal Containers, there's a team of auditors distributed throughout the organization that all need access to high-value opportunities. With a Private sharing model, which option should an architect recommend when designing a solution for this requirement?",
            note:"C only names the first step. The group gives access once it's the target of a criteria-based sharing rule on Opportunity, for example Amount greater than a set threshold, shared Read Only with the auditors' group.",
            options:[
                {k:"A", t:"Put the auditors at the highest level of the Role Hierarchy."},
                {k:"B", t:"Add the auditors to the default Opportunity Team."},
                {k:"C", t:"Create a public group and assign the auditors to the group."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** The auditors are spread across the organization, so they don't share a role, and they need a subset of opportunities defined by a value (high value), not by owner. A public group gathers users from any role into one sharing target. A criteria-based sharing rule on Opportunity, for example Amount above the high-value threshold, then shares matching opportunities Read Only with that group. Access follows the opportunities automatically as amounts change, lower-value deals stay private, and adding or removing an auditor is a single group change.

**Why A is wrong.** At the top of the role hierarchy, the auditors would inherit access to every opportunity owned below them, not just the high-value ones, and it would distort a hierarchy meant to reflect reporting lines. Auditors also don't manage the sales reps.

**Why B is wrong.** A default opportunity team belongs to one user and is added to that user's opportunities by owner, not by value. The auditors would have to be on every rep's default team, and they'd then get every opportunity those reps create, high-value or not.`,
            sources:[
                {l:"Dynamic Data Sharing (criteria-based rule on Amount shared with a public group) — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/engineering/2013/01/dynamic-data-sharing-on-force-com"},
                {l:"Create Opportunity Sharing Rules (criteria-based rule shared with a group) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/protect-your-data-in-salesforce/create-opportunity-sharing-rules"},
                {l:"Sharing Rule Types (criteria-based rules use record values, not owners) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"A sales rep (John) at Universal Containers requested to update information in an account record where he has Read-Only access. John requested the Edit access permission from the owner of the record (Paul). Paul manually shared the record with John. Assuming the organization-wide default of the Account object is Public Read-Only, what is the impact in the system?",
            note:"\"Read/Write\" is the label shown in the sharing UI; in the API the AccountShare field is AccountAccessLevel and the value is Edit.",
            options:[
                {k:"A", t:"Existing AccountShare record is updated. Row Cause is \"Manual\" and Access Level is \"Read/Write\"."},
                {k:"B", t:"New AccountShare record is created. Row Cause is \"Owner\" and Access Level is \"Full\"."},
                {k:"C", t:"New AccountShare record is created. Row Cause is \"Manual\" and Access Level is \"Read/Write\"."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** John's read access comes from the Public Read-Only organization-wide default, and that baseline isn't stored as a share row for him. So there's no existing AccountShare for John to update. When Paul uses the Sharing button to give him Read/Write, Salesforce inserts a new AccountShare row for John with RowCause Manual and Edit access (shown as Read/Write in the UI). If Paul or a later owner changes, that manual share is removed.

**Why A is wrong.** Nothing existed to update. Access from the organization-wide default isn't recorded in AccountShare for each user, and John had no earlier manual share, so a new row is created rather than an existing one changed.

**Why B is wrong.** RowCause Owner with Full Access describes the record owner's own access (Paul's). Manual sharing never grants Full Access or the Owner row cause; John gets a Manual share with Read/Write.`,
            sources:[
                {l:"AccountShare (only Manual entries can be created, edited or deleted; AccountAccessLevel Read, Edit, All) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_accountshare.htm"},
                {l:"StandardObjectNameShare (access values: All = owner, Edit = read/write, Read = read only) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm"},
                {l:"Understanding Sharing (manual sharing by the owner or a user with Full Access) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers uses Person Accounts to represent retail customers and Business Accounts to represent commercial customers. The retail sales team should not have access to commercial customers but should have access to ALL retail customers. With the organization-wide default on Account set to Private, how should the architect meet these requirements?",
            note:"In practice the rule's criterion is the Account Record Type, set to the Person Account record type(s); \"Accounts of type PersonAccount\" in option A means that. The rule shares with the Retail Sales role (or its role and subordinates).",
            options:[
                {k:"A", t:"Create a criteria-based sharing rule giving the Retail Sales role access to Accounts of type PersonAccount."},
                {k:"B", t:"Create an owner-based sharing rule on AccountContactRelation to grant access to all account contact records owned by retail sales reps."},
                {k:"C", t:"Update the Retail Sales profile to grant access to Person Account record type."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** With a Private default, the retail team only sees accounts they own (and their subordinates'). They need every retail customer and no commercial ones, and the difference between the two is the account's record type: person accounts use person account record types, business accounts use business account record types. A criteria-based sharing rule on Account, with Record Type equal to the person account record type, shared with the Retail Sales role, opens every retail customer to the team. Business accounts don't match, so they stay private. It's declarative and covers new person accounts automatically.

**Why B is wrong.** AccountContactRelation links contacts to accounts. It has no sharing rules of its own, since its access comes from the related account and contact. Owner-based rules on it wouldn't share person accounts, and "records owned by retail sales reps" would miss the retail customers owned by anyone else.

**Why C is wrong.** Assigning a record type in a profile controls which record types users can pick when they create or edit records. It doesn't give access to any existing record. Retail reps would still see only the person accounts they own.`,
            sources:[
                {l:"Sharing Rule Types (criteria-based rules can use record type) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"},
                {l:"Define Sharing Rules (criteria-based rules shared with roles) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_sharing_rules"},
                {l:"Control Access to Records (record-level access vs object and record type settings) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"Universal Containers is planning to pilot a new application to a small set of sales reps. What is the optimal way to grant only those sales reps access to the new functionality, while hiding the legacy functionality?",
            note:"Salesforce's current direction is minimal profiles with access granted through permission sets and permission set groups. In that model, the legacy access would sit in a permission set you simply don't assign to the pilot users. With access granted by the Sales Rep profile, as here, a cloned profile is the only option that can both add and remove access for just the pilot group.",
            options:[
                {k:"A", t:"Clone the Sales Rep profile, adjust settings, and assign the pilot users the new profile."},
                {k:"B", t:"Revoke access to legacy functions in the Sales Rep profile and create a permission set for the new functionality."},
                {k:"C", t:"Create a permission set to grant access to the new functionality and hide the old functionality."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The pilot needs two changes for a small group only: new functionality added and legacy functionality removed. Permission sets can only add access; they can't take away what a profile grants. So the legacy access, which comes from the Sales Rep profile, can only be removed for the pilot users by giving them a different profile. A clone of Sales Rep, with the legacy apps, tabs and objects removed and the new application added, assigned only to the pilot reps, does exactly that. Everyone else keeps the original profile unchanged, and after the pilot the reps can be moved back or the change rolled out to all.

**Why B is wrong.** Revoking the legacy functions in the Sales Rep profile removes them from every sales rep, not just the pilot group. Reps outside the pilot would lose functionality they still need.

**Why C is wrong.** A permission set can grant access to the new application, but it can't hide or remove anything the profile grants, because permission sets only add permissions. The legacy functionality would stay visible to the pilot users.`,
            sources:[
                {l:"Permission Sets (extend users' access without changing their profiles) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_objects"},
                {l:"Permission sets add object access but cannot remove it — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/feed/0D5KX00000j8tmz0AA"},
                {l:"Permission Set Groups (muting permissions applies only within the group) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/permission-set-groups"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers has implemented Customer Community with Customer Community Plus licenses for its distributors. Retail distributors have part-time agents who work for multiple distributors. These agents should have access to other distributor accounts as well. What should be configured to grant agents access to different distributor accounts?",
            note:"Option A's \"Account_Share table\" means the AccountShare object. Sharing sets used to be thought of as a high-volume (Customer Community) feature, but they now also work with Customer Community Plus and Partner Community licenses.",
            options:[
                {k:"A", t:"Use Apex sharing to share distributor accounts with agents using the Account_Share table."},
                {k:"B", t:"Create sharing rules to share distributor accounts with agents."},
                {k:"C", t:"Create a sharing set to share distributor accounts with agents using account contact relationship."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** Each agent's contact belongs directly to one distributor account and can be related to the other distributors they work for through Contacts to Multiple Accounts, the Account Contact Relationship. A sharing set grants community users access to records related to their account or contact, and its access mapping can use Contact.RelatedAccount, which matches every account related to the user's contact. With that mapping on Account, each agent automatically gets access to all the distributor accounts they're associated with, and loses it when a relationship is removed. Sharing sets are available for Customer Community Plus licenses, and it's all declarative.

**Why A is wrong.** Apex managed sharing could insert an AccountShare row for each agent and distributor pair, but that's custom code to build and maintain: triggers on the relationships, plus cleanup when they change. It isn't needed when a sharing set already maps access from the Account Contact Relationship.

**Why B is wrong.** Sharing rules share records with whole roles or groups by owner or field values. They can't express "the distributors this particular agent is related to", so each agent would need their own group and rule, which doesn't scale.`,
            sources:[
                {l:"SharingSet (licenses include Customer Community Plus; access mapping via Contact.RelatedAccount) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingset.htm"},
                {l:"Configure External User Sharing (sharing sets and access mappings) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/external_user_sharing"},
                {l:"Salesforce Experience Cloud Sharing Model: A Deep Dive for Admins (sharing sets as a bridge to related records) — Salesforce Ben", u:"https://www.salesforceben.com/salesforce-experience-cloud-sharing-model-a-deep-dive-for-admins/"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"Universal Containers (UC) is in a legal dispute regarding several orders. UC has found out these records were removed from the system. The VP of Sales has asked to ensure this cannot happen in the future. Which approach should meet this requirement?",
            note:"B covers every user whose access comes from object permissions. Users with Modify All Data, or Modify All on Order, such as system administrators, can still delete records. To block them too, add a before-delete flow or Apex trigger that raises an error.",
            options:[
                {k:"A", t:"Remove the Delete button from the Order Page Layout."},
                {k:"B", t:"Remove Order Delete permission from profiles and permission sets."},
                {k:"C", t:"Change the Record Type/Page Layout assignment for orders to be Read-Only."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Whether a user can delete records of an object is controlled by the Delete object permission, granted through profiles and permission sets. Removing Delete on Order everywhere it's granted means users can no longer delete orders anywhere: the record page, list views, mass actions, the API, data loaders or integrations. That's the only one of these options that actually enforces "this cannot happen again".

**Why A is wrong.** Removing the Delete button from a page layout only hides it on that record page. Users who still have the Delete permission can delete orders from list views, related lists, reports with actions, the API or Data Loader. A page layout is a user-interface choice, not security.

**Why C is wrong.** Page layout and record type assignments control which layout and picklist values users see, and making fields read-only on a layout doesn't remove the ability to delete the record. Like A, it changes only the user interface, and users with the Delete permission could still remove orders through other channels.`,
            sources:[
                {l:"Factors that Affect Data Access (object permissions: Delete means users can read, edit and delete records of this type) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/obj_ref_data_access.htm"},
                {l:"Tips and Hints for Page Layouts and Field-Level Security — Salesforce", u:"https://developer.salesforce.com/docs/atlas.en-us.salesforce_pagelayouts_cheatsheet.meta/salesforce_pagelayouts_cheatsheet/pagelayouts_cheatsheet.htm"},
                {l:"Using Flow to Prevent Record Deletion (before-delete flow with a custom error, or Apex) — Salesforce Time", u:"https://salesforcetime.com/2023/09/03/using-flow-to-prevent-record-deletion/"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"Sales operations at Universal Containers (UC) has created Public Reports and Dashboards folders for sales managers. Sales operations and sales managers report to the VP of Sales. Sales operations currently spends a few hours each month updating users that should have access to edit reports and dashboards in these folders. How should UC grant access to sales managers to automate access to these Public Reports and Dashboards folders?",
            note:"To make the group truly maintenance-free, add the sales manager role (or role and subordinates) as a member of the \"Sales Managers\" public group rather than individual users. New or departing managers are then picked up automatically. This is the single-answer version of question 2, a choose-two question whose answers are the public group and \"VP of Sales\" role and subordinates.",
            options:[
                {k:"A", t:"Share the folders with the lowest roles in the Role Hierarchy; superiors will get access automatically."},
                {k:"B", t:"Share the folders with the Sales Managers profile."},
                {k:"C", t:"Share the folders with a \"Sales Managers\" public Group."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** Report and dashboard folders are shared with users, public groups, roles, roles and subordinates, or territories, with Viewer, Editor or Manager access. Sharing each folder once with a "Sales Managers" public group at Editor level means access is managed in one place, the group, instead of user by user on every folder. If the group includes the sales manager role, managers who join or leave the role are added or removed automatically, which ends the monthly maintenance.

**Why A is wrong.** Folder access doesn't flow up the role hierarchy. Sharing a folder with the lowest roles gives access only to users in those roles, not to their managers. "Roles and subordinates" works downward, the opposite direction. It would also give edit access to the lowest roles, who aren't the intended audience.

**Why B is wrong.** Profiles aren't a folder sharing option. Report and dashboard folders can be shared with users, groups, roles, roles and subordinates or territories, but not with profiles.`,
            sources:[
                {l:"Analytics Folder Sharing (share with a public group when more than one or two people need access) — Salesforce PDF", u:"https://resources.docs.salesforce.com/206/5/en-us/sfdc/pdf/salesforce_analytics_folder_sharing_cheatsheet.pdf"},
                {l:"FolderShare (share folders with groups, roles, roles and subordinates, territories) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_foldershare.htm"},
                {l:"Report folder sharing to profile (not possible) — Trailblazer Community", u:"https://trailhead.salesforce.com/trailblazer-community/feed/0D54S00000A8ZkYSAV"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"Universal Containers has expanded to sell virtual containers for data storage. Virtual container work orders are provisioned immediately by the system and therefore cannot be changed by a sales rep. What is an optimal approach to implement these requirements?",
            note:"B removes Edit on all Work Orders for sales reps, which fits if they never need to edit any work order. If reps must still edit other kinds of work orders and only the virtual container ones are locked, object permissions can't make that distinction; a validation rule or before-save flow on the virtual container record type would. Edit must also be absent from every permission set and permission set group the reps hold, because object permissions add up.",
            options:[
                {k:"A", t:"Change the Record Type/Page Layout assignment for Work Orders to Read-Only."},
                {k:"B", t:"Remove the Work Order Edit permission from the Sales Representative profile."},
                {k:"C", t:"Implement a sharing rule that changes access for all Work Orders to Read."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Whether a user can change records of an object is controlled by the Edit object permission. Without Edit on Work Order, sales reps can still see work orders (with Read) but can't change them anywhere: record pages, list views, inline editing, the API or data loaders. Object permissions apply in every interface, which is what "cannot be changed by a sales rep" requires, and it's a single declarative change.

**Why A is wrong.** Record type and page layout assignments only change what users see on the record page. Making a layout read-only hides the Edit button and locks fields on that page, but users who still have Edit can change records through list views, inline edits, the API or Data Loader. It's a user-interface choice, not security.

**Why C is wrong.** Sharing rules can only grant more access; they can never reduce it. A rule "changing access to Read" can't take away edit rights that users already have as owners, through the role hierarchy or through the organization-wide default.`,
            sources:[
                {l:"Factors that Affect Data Access (object permissions Read/Edit; the API respects object- and field-level security; UI-only rules are not enforced in the API) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/obj_ref_data_access.htm"},
                {l:"Tips and Hints for Page Layouts and Field-Level Security — Salesforce", u:"https://developer.salesforce.com/docs/atlas.en-us.salesforce_pagelayouts_cheatsheet.meta/salesforce_pagelayouts_cheatsheet/pagelayouts_cheatsheet.htm"},
                {l:"Sharing Rule Types (sharing rules only extend access) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers would like to control access to records and objects according to the following business requirements: Sales users can view all account records but only edit their own records. Sales managers can view all account records but only edit records of their team. Service users can view all account records that are not marked with a RecordType of Prospect. Which organization-wide default configuration should an architect recommend to fulfill these requirements?",
            note:"\"Public Read/Transfer\" in option C isn't a real setting. Account defaults are Private, Public Read Only and Public Read/Write; only Leads and Cases add a Public Read/Write/Transfer level.",
            options:[
                {k:"A", t:"Private"},
                {k:"B", t:"Public Read Write"},
                {k:"C", t:"Public Read/Transfer"}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** The organization-wide default sets the minimum access everyone has, and sharing rules, the role hierarchy and teams can only add access on top of it, never take it away. The deciding requirement is the service users': they must not see accounts with the Prospect record type, and only a Private default allows that. The rest is built on top of it. A sharing rule gives sales users and sales managers Read Only on all accounts, while each user still edits only what they own. The role hierarchy, with managers above their reps, gives sales managers edit access to their team's accounts. A criteria-based sharing rule on Record Type not equal to Prospect shares the other accounts Read Only with the service users; criteria-based rules support record types, so Prospect accounts are never shared with them.

**Why B is wrong.** Public Read/Write lets every user edit every account, which breaks "only edit their own records" and "only edit records of their team". It also exposes Prospect accounts to service users.

**Why C is wrong.** There's no "Public Read/Transfer" setting. Account defaults are Private, Public Read Only and Public Read/Write; a transfer level (Public Read/Write/Transfer) exists only for Leads and Cases. Any public default would also expose Prospect accounts to service users.`,
            sources:[
                {l:"Control Access to Records (org-wide defaults set the baseline; sharing only opens access) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"},
                {l:"Sharing Rule Types (criteria-based rules support record types) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"},
                {l:"Create a Role Hierarchy (managers access records owned by users below them) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_roles"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"Sales reps at Universal Containers sometimes create large files as a part of the sales process that are too large to share over email. They would like users to be able to share files with customers, but the CISO has requested that any file links shared must be password-protected. How can this be accomplished?",
            note:"To make the CISO's rule mandatory rather than optional, an admin can set the content delivery password option in Setup to \"Password protection is required\". In Lightning Experience, public links to Salesforce Files can now also have a password and expiration date.",
            options:[
                {k:"A", t:"Utilize an AppExchange product for delivering password protected files to customers."},
                {k:"B", t:"Create a content delivery; during creation, the user should select the option to require a password to access content."},
                {k:"C", t:"Set up an Experience Cloud site for customers to access files and share the file with customers via Chatter. Customers can then log in to the site to access the content."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** A content delivery (a ContentDistribution record) turns a file into a link that can be sent to customers or anyone outside Salesforce, which solves the "too large for email" problem. When creating it, the user can select Require a Password to Access Content. Salesforce then generates a password to send alongside the link, and recipients can't open the file without it. The user can also set an expiration date. An administrator can make password protection the default or mandatory in the content delivery settings, which enforces the CISO's requirement for every link.

**Why A is wrong.** An AppExchange product would add cost, security review and maintenance for something Salesforce already provides natively through content deliveries.

**Why C is wrong.** Building an Experience Cloud site, with customer licenses, user setup and Chatter sharing, just to hand over files is far heavier than needed. It also doesn't meet the stated requirement, which is about password-protecting the file links that reps share.`,
            sources:[
                {l:"ContentDistribution (a document shared externally via a link or content delivery) — SOAP API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_contentdistribution.htm"},
                {l:"Content Deliveries (password protection optional, default on, or required) — Salesforce PDF", u:"https://resources.docs.salesforce.com/206/latest/en-us/sfdc/pdf/salesforce_content_delivery_cheatsheet.pdf"},
                {l:"Creating Content Deliveries (Require a Password to Access Content; expiration date) — Gyde", u:"https://gyde.ai/kb/creating-content-deliveries"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers requests to leverage Lightning Web Components (LWC) to improve support reps' user experience. LWC will be used as view layer, and Apex classes will have the business logic. What should the development team consider when implementing this solution?",
            note:"B describes classic Apex, which ran in system mode. Since API version 67.0 (Summer '26), Apex runs in user mode by default and classes without a sharing keyword run with sharing, so on a current API version visibility is enforced unless the code opts out. C (runAs tests) is good practice too, but it only verifies access in tests; it doesn't enforce anything at runtime.",
            options:[
                {k:"A", t:"Use isShareable, isEditable, and isCreatable to enforce field permissions."},
                {k:"B", t:"Have the development team enforce record visibility once Apex runs in system mode."},
                {k:"C", t:"Create test classes including runAs to test different users accessing the data."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** In a Lightning Web Component, the component only displays data; the Apex controller fetches it. Classic Apex runs in system mode: unless the developers say otherwise, it ignores the running user's record sharing and object and field permissions. So the team has to enforce visibility in the Apex layer. That means declaring classes with sharing (or inherited sharing) so queries respect the user's record access, and checking object and field permissions, for example with WITH USER_MODE or Security.stripInaccessible(). Otherwise support reps could see records and fields through the component that they can't see anywhere else.

**Why A is wrong.** There's no isShareable method in Apex. isEditable() and isCreatable() describe-level checks also don't enforce field permissions for viewing; that's isAccessible(). And none of these control record visibility, which is the main risk.

**Why C is wrong.** System.runAs() only works in test methods. It's useful for verifying that each user sees the right data, but it doesn't enforce anything in the production code the component calls. Tests can confirm the security model; they can't replace it.`,
            sources:[
                {l:"Apex Security and Sharing Model (user mode by default; API 67.0 classes without a declaration run with sharing) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_security_sharing_chapter.htm"},
                {l:"Secure Apex Classes (with sharing sets record-level security, not object or field security) — Lightning Web Components Developer Guide", u:"https://developer.salesforce.com/docs/platform/lwc/guide/apex-security.html"},
                {l:"Using the runAs Method — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_tools_runas.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"Universal Containers (UC) has a mostly Private organization-wide default, as it's a core principle of UC to respect client data privacy. UC has implemented complex processes for granting access to Opportunity data. A few key members of the sales reporting team need to always be able to see, but not change, Opportunity data for all opportunities. What should an architect recommend as an approach to meet these requirements?",
            options:[
                {k:"A", t:"Give the View All Data permission to the Sales Reporting profile."},
                {k:"B", t:"Create a permission set that grants the View All Data permission."},
                {k:"C", t:"Create a permission set that grants the View All permission for Opportunity."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** The View All object permission gives read access to every record of one object, here Opportunity, regardless of the organization-wide default, role hierarchy and sharing rules, without the ability to edit. That's exactly "always see, but not change, all opportunities", and it bypasses UC's complex opportunity sharing processes. Putting it in a permission set lets the admin assign it to just the few key members of the sales reporting team, rather than everyone on a profile. It follows least privilege on both counts: one object instead of the whole org, and only selected users.

**Why A is wrong.** View All Data overrides sharing for every object in the org, not just Opportunity. Giving it to a whole profile would expose all of UC's private client data to everyone with that profile, which goes against UC's core privacy principle, and it applies to the whole reporting team rather than a few key members.

**Why B is wrong.** A permission set fixes the "only a few members" part, but View All Data is still far too broad. It grants read access to all records of all objects, including client data the reporting team has no reason to see. Object-level View All on Opportunity is enough.`,
            sources:[
                {l:"Comparing Security Models (View All and Modify All override sharing for specific objects; View All Data for all objects) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/users_sharing_vs_obj_level_perms.htm"},
                {l:"Overriding Sharing with Object Permissions — Salesforce Fundamentals", u:"https://developer.salesforce.com/docs/atlas.en-us.196.0.fundamentals.meta/fundamentals/adg_securing_data_override_sharing_object_perm.htm"},
                {l:"ObjectPermissions (PermissionsViewAllRecords: view all records regardless of sharing) — SOAP API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_objectpermissions.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers (UC) is a fast-growing company that sells containers globally. It has thousands of dealerships throughout the world where local dealers service containers. UC implemented a new Partner Community for its dealers. Each dealership has a dealer manager who manages the service agents. The community-sharing model is private. What is the optimal option to give dealer managers visibility to customer cases only raised by their service agents?",
            note:"Each partner account can have up to three roles (Executive, Manager, User), created when the first partner user is enabled on that account; the number is set in the community's settings. Here, put dealer managers in the Manager role and service agents in the User role of their dealer's account.",
            options:[
                {k:"A", t:"Use the Role Hierarchy so that the cases raised by service agents will be visible to their relevant dealer managers."},
                {k:"B", t:"Create a sharing rule to share cases created by service agents with their dealer manager."},
                {k:"C", t:"Create a sharing group to share cases created by service agents with their dealer manager."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Partner Community users have roles. Each dealer's partner account gets its own small role hierarchy, such as Partner Manager above Partner User, which sits under the internal account owner's role. With dealer managers in the Manager role and service agents in the User role of their own dealership, managers automatically see the cases their agents own, through the normal role hierarchy, and nothing from other dealerships. It needs no rules and scales to thousands of dealers, because each new partner account gets its roles automatically.

**Why B is wrong.** A sharing rule would have to be created per dealership, sharing that dealer's agents' cases with that dealer's manager role. With thousands of dealerships, that means thousands of rules, which doesn't scale and duplicates what the hierarchy already gives.

**Why C is wrong.** Sharing groups are a feature for high-volume users (Customer Community, without roles) that share records they own with internal users. They don't apply to Partner Community users, who use roles, and they don't share records from one external user to another.`,
            sources:[
                {l:"Set Up the Account Role Hierarchy (partner manager above partner user) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/account_roles_hierarchy"},
                {l:"Platform Sharing Architecture (external account roles; high-volume users and share groups) — Salesforce Architects", u:"https://architect.salesforce.com/fundamentals/platform-sharing-architecture"},
                {l:"Implicit Sharing (sharing set share groups for high-volume users) — Designing Record Access for Enterprise Scale", u:"https://developer.salesforce.com/docs/atlas.en-us.draes.meta/draes/draes_object_relationships_implicit_sharing.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers service reps are assigned to a profile that has View All on the Case object. The organization-wide default (OWD) for the Account and Case objects is Private. To make sure service reps have access to all relevant information (Accounts and Contacts) to attend to customer requests, which detail should a Platform Sharing and Visibility Architect consider?",
            note:"B is also true as a consequence of A: contacts that are Controlled by Parent follow account access, so reps can't see them either. A is the key's answer because it names the root issue: View All on Case doesn't give implicit read access to the parent accounts.",
            options:[
                {k:"A", t:"Service reps will not be able to access the relevant Accounts if their OWD is Private."},
                {k:"B", t:"Service reps will not be able to access the relevant Contacts if their OWD is Controlled by Parent."},
                {k:"C", t:"Service reps will be able to access the relevant Contacts if their OWD is Controlled by Parent."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Normally, a user with access to a case also gets implicit read access to its parent account (implicit parent sharing). But that implicit access is built from record-level access to the case, such as ownership, sharing rules, teams or manual shares. Salesforce states that implicit parent access is not granted by the View All permission on the child object. So the reps can see every case through View All, but with the Account default at Private they still can't open the accounts of cases they don't otherwise have access to. The architect has to grant account access separately, for example with an account sharing rule to the service reps' role or group, or View All on Account if appropriate.

**Why B is wrong.** As a consequence, it's true that Controlled by Parent contacts would also be hidden, but it isn't the point the question is after. Contacts aren't the root issue: their visibility simply follows account access, and fixing account access fixes contacts too. A names the actual cause.

**Why C is wrong.** Controlled by Parent means a contact is visible only to users who can see its account. Since the reps can't see the accounts (see A), they can't see the contacts either, so C is false.`,
            sources:[
                {l:"Implicit Sharing (parent access not granted by the View All permission on the child object) — Designing Record Access for Enterprise Scale", u:"https://developer.salesforce.com/docs/atlas.en-us.draes.meta/draes/draes_object_relationships_implicit_sharing.htm"},
                {l:"Record-Level Access: Under the Hood (View All and Modify All object permissions) — Salesforce PDF", u:"https://resources.docs.salesforce.com/258/latest/en-us/sfdc/pdf/salesforce_record_access_under_the_hood.pdf"},
                {l:"Control Access to Records (Controlled by Parent) — Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers (UC) requested that branch managers and UC branch staff should only see customers and related information in their geographic location. Which options should be used together to achieve the requirements?",
            note:"In a full design the role hierarchy usually takes part too, with branch managers above their branch staff. But the restriction itself only comes from the organization-wide default: without a Private default on Account, a role hierarchy and sharing rules can't stop anyone from seeing other locations' customers. That's why A, not B, is the pair to use together.",
            options:[
                {k:"A", t:"Configure organization-wide defaults of the Account object and create sharing rules."},
                {k:"B", t:"Configure Role Hierarchy and create sharing rules."},
                {k:"C", t:"Create the Account Team and add branch manager team members, and configure organization-wide defaults of the Account object."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Two things are needed: a restriction and a targeted opening. The restriction comes from the organization-wide default: setting Account to Private means users see only the customers they own (and their subordinates'). The opening comes from sharing rules: criteria-based rules on a location field (for example Billing Country, State or a Branch field) share each location's accounts, with their related contacts, opportunities and cases through the access levels set in the rule, with that branch's managers and staff through a public group or their roles. Together, each branch sees exactly the customers in its geographic location and nothing else.

**Why B is wrong.** A role hierarchy and sharing rules only open access; neither can hide records. If the Account default isn't Private, everyone already sees every customer, so B alone can't enforce "only see customers in their geographic location".

**Why C is wrong.** Account teams are managed record by record by account owners. Adding branch managers to every account's team is manual, doesn't cover branch staff in general, and doesn't scale to a whole customer base the way rules based on location do.`,
            sources:[
                {l:"Control Access to Records (org-wide defaults set the baseline; sharing only opens access) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records"},
                {l:"Define Sharing Rules (criteria-based rules shared with roles or public groups; access to related records) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_sharing_rules"},
                {l:"Sharing Rule Types (criteria-based rules) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers (UC) delivers training in 500 different regions. The UC operations users team manages course setup, scheduling, and trainer setup. The team members work at a regional level and report to an operations manager. The operations manager requests access to edit all scheduled courses that are owned by the operations users team. What gives the operations manager access to all the scheduled courses?",
            note:"Grant Access Using Hierarchies is checked by default for custom objects and can't be turned off for standard objects, so \"enable\" here usually means making sure it hasn't been cleared for the scheduled course object. The hierarchy itself does the work: operations users' roles sit below the operations manager's role.",
            options:[
                {k:"A", t:"Create a public group, and add the operations manager and the operations users team to the public group."},
                {k:"B", t:"Create an ownership-based sharing rule and share the scheduled courses with the operations manager."},
                {k:"C", t:"Enable Grant Access Using Hierarchies and define a Role Hierarchy to give access to the scheduled courses."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** The operations users report to the operations manager, which is exactly what the role hierarchy models. With the operations users' roles below the operations manager's role, and Grant Access Using Hierarchies left on for the scheduled course object, the manager automatically gets the same access as the record owners, including edit, on every scheduled course they own, across all 500 regions. There's no rule to maintain: new team members and new courses are covered as soon as they're in the right roles.

**Why A is wrong.** A public group is only a set of users to share with. Putting the manager and the team in the same group doesn't share anything by itself, and it would still need sharing rules. Even then, it would also share courses among all team members, not just with the manager.

**Why B is wrong.** An owner-based rule could share the team's courses with the manager, but sharing rules target roles, groups or territories, not a single named user. It would also be a separate rule to maintain for something the role hierarchy already provides by design.`,
            sources:[
                {l:"Create a Role Hierarchy (users above a role get the owner's access to records below) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_roles"},
                {l:"Understanding Sharing (role hierarchy access; Grant Access Using Hierarchies on custom objects) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"},
                {l:"Sharing Rule Types (rules share with roles, groups and territories) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:2,
            prompt:"Universal Containers requested to leverage Lightning Web Components (LWC) to improve support reps' user experience. LWC will be used as view layer, and Apex classes will have the business logic. Which attention points should the development team consider when implementing this solution? (Choose two.)",
            note:"The dump doesn't say \"Choose two\", but asks for \"attention points\" and two options are both enforcement steps, so it's set up as a two-answer question. A and C describe classic Apex: since API version 67.0 (Summer '26), Apex runs in user mode by default and classes without a sharing keyword run with sharing. Question 149 is the single-answer version, with isShareable in its first option.",
            options:[
                {k:"A", t:"Once that Apex runs on system mode, the development team needs to enforce record visibility."},
                {k:"B", t:"Create test classes including runAs to test different users accessing the data."},
                {k:"C", t:"Use isAccessible(), isUpdateable(), and isCreateable() to enforce field permissions."}
            ],
            correct:["A","C"],
            explanation:
`**Why A is right.** The LWC only displays data; the Apex controller fetches it. Classic Apex runs in system mode, ignoring the running user's record sharing unless told otherwise. So the team must enforce record visibility in the Apex layer, by declaring classes with sharing (or inherited sharing) or using user-mode queries, so support reps see only the records they're allowed to see.

**Why C is right.** System mode also ignores object and field permissions. The DescribeFieldResult methods isAccessible(), isUpdateable() and isCreateable() let the code check whether the running user can read, edit or create each field before returning or saving data, so field-level security is enforced too. Today WITH USER_MODE queries or Security.stripInaccessible() are common alternatives, but the describe checks remain valid.

**Why B is wrong.** Tests with System.runAs() are good practice for verifying access, but runAs only works in test methods. It doesn't enforce anything in the production code the component calls, so it isn't one of the security points the implementation itself must address.`,
            sources:[
                {l:"Apex Security and Sharing Model (user mode by default; API 67.0 classes without a declaration run with sharing) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_security_sharing_chapter.htm"},
                {l:"Enforce Object and Field Permissions (isAccessible, isCreateable, isUpdateable) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_perms_enforcing.htm"},
                {l:"Secure Apex Classes (with sharing sets record-level security, not object or field security) — Lightning Web Components Developer Guide", u:"https://developer.salesforce.com/docs/platform/lwc/guide/apex-security.html"},
                {l:"Using the runAs Method — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_tools_runas.htm"}
            ]
        },
        {
            topic:"Access to Records",
            select:1,
            prompt:"Universal Containers (UC) delivers training in 500 different regions. The UC operations users team manages course setup, scheduling, and trainer setup. The team members work at a regional level and report to an operations manager. The operations manager requested access to edit ALL scheduled courses owned by the operation users team. How should this be achieved?",
            note:"Reworded version of question 154, with the options in a different order: the role hierarchy is B here but C in question 154. It relies on Grant Access Using Hierarchies staying checked for the scheduled course object, which is the default.",
            options:[
                {k:"A", t:"The operations manager will get access to the scheduled courses by creating an ownership-based sharing rule and share the scheduled courses with the operations manager."},
                {k:"B", t:"The operations manager will get access to the scheduled courses owned by the operations users team defined in the Role Hierarchy."},
                {k:"C", t:"The operations manager will get access to the scheduled courses by creating a public group, and add the operations manager and the operations users team to the public group."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** The operations users report to the operations manager, which is exactly what the role hierarchy models. With the operations users' roles below the operations manager's role, the manager automatically gets the same access as the record owners, including edit, on every scheduled course they own, across all 500 regions. There's no rule to maintain: new team members and new courses are covered as soon as they're in the right roles.

**Why A is wrong.** An owner-based rule could share the team's courses with the manager, but sharing rules target roles, groups or territories, not a single named user. It would also be a separate rule to maintain for something the role hierarchy already provides by design.

**Why C is wrong.** A public group is only a set of users to share with. Putting the manager and the team in the same group doesn't share anything by itself, and it would still need sharing rules. Even then, it would also share courses among all team members, not just with the manager.`,
            sources:[
                {l:"Create a Role Hierarchy (users above a role get the owner's access to records below) — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_roles"},
                {l:"Understanding Sharing (role hierarchy access; Grant Access Using Hierarchies on custom objects) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm"},
                {l:"Sharing Rule Types (rules share with roles, groups and territories) — Security Implementation Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rule_types.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"Universal Containers gives its Sales Operations users the Sales Ops permission set group, which includes the Delete permission on Opportunity. Contractors are joining the team and need exactly the same access, except that they must not be able to delete opportunities. The existing Sales Ops users must keep their Delete permission. What should the architect recommend?",
            note:"Muting only works inside its own group: if the contractors also get Delete on Opportunity from their profile, another permission set or another group, they keep it.",
            options:[
                {k:"A", t:"Create a permission set with Delete on Opportunity unchecked and assign it to the contractors along with the Sales Ops permission set group."},
                {k:"B", t:"Add a muting permission set that mutes Delete on Opportunity to the existing Sales Ops permission set group."},
                {k:"C", t:"Create a second permission set group with the same permission sets plus a muting permission set that mutes Delete on Opportunity, and assign it to the contractors."},
                {k:"D", t:"Remove Delete on Opportunity from the contractors' profile."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** A muting permission set turns off selected permissions, but only for the users assigned to the permission set group it belongs to. A contractor group that bundles the same permission sets plus a muting permission set for Delete on Opportunity gives contractors everything except Delete. Neither the permission sets themselves nor the existing Sales Ops users are affected. Each group can have only one muting permission set, so a separate group is the clean way to model this second persona.

**Why A is wrong.** Permissions in Salesforce only add up. An unchecked box in another permission set doesn't take away a permission that the group grants, so the contractors could still delete opportunities.

**Why B is wrong.** Muting applies to everyone assigned to that group. Adding it to the existing Sales Ops group would also remove Delete from the current Sales Ops users, which the requirement forbids.

**Why D is wrong.** A profile can't take away what a permission set or permission set group grants. If the group grants Delete, the user has Delete whatever the profile says.`,
            sources:[
                {l:"Mute Permissions in Permission Set Groups (one muting permission set per group; muting affects only that group's users) — Permission Set Groups, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/permission-set-groups/mute-permissions-in-permission-set-groups"},
                {l:"MutingPermissionSet (settings it enables are turned off for its permission set group) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_mutingpermissionset.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"A developer at Universal Containers writes an Apex SOQL query for a Lightning component. Security requires the query to respect the running user's object permissions, field-level security and sharing, including fields used only in the WHERE and ORDER BY clauses. What should the developer use?",
            note:"In API version 67.0 and later, Apex runs in user mode by default and WITH SECURITY_ENFORCED can no longer be used in Apex queries. The question still tests why user mode replaced it.",
            options:[
                {k:"A", t:"The WITH SECURITY_ENFORCED clause in the query."},
                {k:"B", t:"The WITH USER_MODE clause in the query."},
                {k:"C", t:"Declare the controller class with sharing."},
                {k:"D", t:"Call isAccessible() on each field in the SELECT clause before running the query."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** User mode applies the running user's object permissions, field-level security and sharing rules to the query. It checks every clause of the SELECT statement, including WHERE, and finds all field-level security errors instead of stopping at the first one. Salesforce recommends WITH USER_MODE over WITH SECURITY_ENFORCED for these reasons.

**Why A is wrong.** WITH SECURITY_ENFORCED checks only the fields and objects in the SELECT and FROM clauses, not those in WHERE or ORDER BY. It also doesn't enforce sharing.

**Why C is wrong.** The with sharing keyword enforces record sharing only. It doesn't check object permissions or field-level security.

**Why D is wrong.** Checking the SELECT fields by hand leaves the WHERE and ORDER BY fields unchecked and does nothing for sharing. It is also easy to get wrong as the query changes.`,
            sources:[
                {l:"Set an Access Mode for Database Operations (WITH USER_MODE applies sharing, FLS and object permissions) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_enforce_usermode.htm"},
                {l:"Filter SOQL Queries Using WITH SECURITY_ENFORCED (checks only SELECT and FROM, not WHERE or ORDER BY) — Apex Developer Guide, API 58", u:"https://developer.salesforce.com/docs/atlas.en-us.246.0.apexcode.meta/api/apex_classes_with_security_enforced.htm"},
                {l:"Apex Security and Sharing Model (API 67.0: user mode by default, WITH SECURITY_ENFORCED not allowed) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_security_sharing_chapter.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"Universal Containers has a Lightning component that shows Contact records returned by an Apex controller. Some users can't see certain Contact fields. Instead of failing with an error, the component must still show the fields the user can see, and the controller must log which fields were removed. What should the developer use?",
            note:"In API version 67.0 and later, Apex runs in user mode by default, so a query that references a field the user can't read fails before stripInaccessible gets the records. The query would then need WITH SYSTEM_MODE, with stripInaccessible applied to its results.",
            options:[
                {k:"A", t:"The WITH SECURITY_ENFORCED clause in the SOQL query."},
                {k:"B", t:"Security.stripInaccessible() with AccessType.READABLE on the query results, then getRemovedFields() on the returned decision."},
                {k:"C", t:"A without sharing controller, so that every field is returned."},
                {k:"D", t:"Field-level security checks in the component's JavaScript."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** The stripInaccessible method removes from the records the fields that fail the current user's field-level security check, without throwing an exception. The returned SObjectAccessDecision gives the cleaned records through getRecords(), and getRemovedFields() lists the fields that were removed for each object, which is exactly what the logging needs.

**Why A is wrong.** WITH SECURITY_ENFORCED throws an exception when the query references a field the user can't read, so the component would get an error instead of the fields the user can see.

**Why C is wrong.** The without sharing keyword affects record sharing, not fields. Returning every field would expose data the user isn't allowed to see, which is the opposite of the requirement.

**Why D is wrong.** Checks in the browser aren't security. The hidden data would already have left the server, so anyone inspecting the response could read it.`,
            sources:[
                {l:"Enforce Security with the stripInaccessible Method — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_with_security_stripInaccessible.htm"},
                {l:"SObjectAccessDecision Class (getRecords, getRemovedFields) — Apex Reference Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_class_System_SObjectAccessDecision.htm"},
                {l:"Apex Security and Sharing Model (API 67.0: user mode by default) — Apex Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_security_sharing_chapter.htm"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"At Universal Containers, sales managers may edit the Discount__c field on Opportunity, but only until the opportunity reaches Closed Won. After that, nobody may change the discount, including integrations that use the API. Sales reps must never edit it. What should the architect recommend?",
            note:"Managers still need edit access to Discount__c through field-level security. The validation rule only narrows when they may use it.",
            options:[
                {k:"A", t:"Make Discount__c read-only on the page layout used for Closed Won opportunities."},
                {k:"B", t:"Use field-level security to make Discount__c read-only for sales reps and editable for sales managers."},
                {k:"C", t:"Create a custom permission for sales managers and a validation rule that blocks changes to Discount__c when the user lacks the custom permission or the stage is Closed Won."},
                {k:"D", t:"Create a Closed Won record type whose page layout doesn't include Discount__c."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** Field-level security can't change based on a record's values, but a validation rule can. A rule that fires when Discount__c changes, and either the stage is Closed Won or the user lacks the custom permission (for example $Permission.Edit_Discount, granted to managers through a permission set), enforces both conditions. Validation rules run on every save, including API updates, so integrations are covered too.

**Why A is wrong.** Page layouts only change what the user interface shows. The API, imports and other layouts can still update the field.

**Why B is wrong.** Field-level security is static. It can stop the reps, but it can't lock the field for managers once the opportunity is Closed Won.

**Why D is wrong.** Record types and page layouts control the user interface, not data security. The API could still change the field.`,
            sources:[
                {l:"Bypass Your Validation Rules (custom permission + permission set + validation rule) — Validation Rules, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/validation-rules/bypass-your-validation-rules"},
                {l:"Using Custom Permissions in Validation Rules — Salesforce Admins Blog", u:"https://admin.salesforce.com/blog/2021/allow-certain-users-to-edit-data-using-custom-permissions-in-validation-rules"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"A healthcare company using Salesforce must encrypt patients' National ID numbers at rest. Service agents still need to find a patient by entering the exact ID number in list view and report filters. Which solution meets both requirements?",
            note:"Deterministic encryption is a trade-off: the same value always produces the same ciphertext, so it's less secure than probabilistic. Use it only on fields that really need filtering.",
            options:[
                {k:"A", t:"Classic Encryption with a masked encrypted text field."},
                {k:"B", t:"Shield Platform Encryption with the probabilistic encryption scheme."},
                {k:"C", t:"Shield Platform Encryption with the deterministic encryption scheme."},
                {k:"D", t:"Field-level security that hides the field from agents, with no encryption."}
            ],
            correct:["C"],
            explanation:
`**Why C is right.** With deterministic encryption, users can filter records in reports and list views even when the underlying field is encrypted, using exact-match comparisons such as equals. The value stays encrypted at rest. The scheme can be case-sensitive or exact-match case-insensitive, chosen field by field.

**Why A is wrong.** Classic Encryption offers weaker 128-bit encryption, and its encrypted fields can't be used to filter list views or reports, so agents couldn't search on the ID.

**Why B is wrong.** Probabilistic encryption adds a random value, so the same ID produces different ciphertext each time. That is the strongest option, but encrypted values can't be filtered.

**Why D is wrong.** Field-level security controls who sees the field but encrypts nothing at rest. Hiding the field from agents would also stop them searching on it.`,
            sources:[
                {l:"Get Started with Shield Platform Encryption (probabilistic vs deterministic) — Shield Platform Encryption for Admins, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/spe_admins/spe_admins_get_started"},
                {l:"Filter Encrypted Data with Deterministic Encryption — Platform Encryption guide (PDF)", u:"https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/setup_security_platform_encryption.pdf"}
            ]
        },
        {
            topic:"Permissions to Standard Objects, Custom Objects, and Fields",
            select:1,
            prompt:"An admin at Universal Containers tries to assign a Field Service permission set to a dispatcher and gets an error saying the user's license doesn't allow the permissions in the set. The dispatcher has a Salesforce user license. What should the admin do first?",
            options:[
                {k:"A", t:"Change the dispatcher's profile to System Administrator."},
                {k:"B", t:"Assign the matching Field Service permission set license to the dispatcher, then assign the permission set."},
                {k:"C", t:"Add the Field Service permissions to the dispatcher's profile instead."},
                {k:"D", t:"Grant the dispatcher the View All Data permission."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Permission set licenses extend what a user license allows. Features such as Field Service put their permissions behind a permission set license, so the user must hold that license before a permission set containing those permissions can be assigned. Once the license is assigned, the permission set can be assigned normally.

**Why A is wrong.** A System Administrator profile doesn't include feature licenses, and giving a dispatcher admin rights breaks the principle of least privilege.

**Why C is wrong.** The permission set license controls these permissions whether they sit in a profile or in a permission set, so the profile route fails for the same reason.

**Why D is wrong.** View All Data is about record access. It doesn't grant feature licenses, and it would expose every record in the org to the dispatcher.`,
            sources:[
                {l:"Permission Set Licenses and Permission Sets: They're Different — CRM Analytics setup, Trailhead", u:"https://trailhead.salesforce.com/en/content/learn/modules/wave_enable_setup/wave_set_up_permissions"},
                {l:"Create a Permission Set Group (you can't assign permissions the user's license doesn't permit) — Permission Set Groups, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/permission-set-groups/create-a-permission-set-group"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"Universal Containers has 40 sales managers, each responsible for a different region. The company wants one pipeline dashboard that every manager can open, but each manager should see only the opportunities they can access in Salesforce, not the data of the person who built the dashboard. What should the architect recommend?",
            note:"Dynamic dashboards are limited per edition: 5 in Enterprise Edition, 10 in Unlimited and Performance, 3 in Developer Edition. Additional ones may be available for purchase.",
            options:[
                {k:"A", t:"Set the dashboard's running user to the VP of Sales and add a region filter."},
                {k:"B", t:"Make it a dynamic dashboard that runs as the logged-in user."},
                {k:"C", t:"Create a copy of the dashboard for each manager, each one running as that manager."},
                {k:"D", t:"Share the folder of the source reports with each manager's role."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** A dynamic dashboard runs with the security settings of the user viewing it, so each manager sees exactly the opportunities their own access allows. One dashboard replaces the 40 copies that would otherwise be needed.

**Why A is wrong.** With a specified running user, everyone who can open the dashboard sees the same data as that user. A filter is a convenience, not a security control: any manager could clear it and see the whole pipeline.

**Why C is wrong.** Forty copies would work, but every change would have to be made forty times. Dynamic dashboards exist to avoid exactly that maintenance.

**Why D is wrong.** Folder access controls who can open the reports and dashboards, not which data they show. The running user decides the data.`,
            sources:[
                {l:"Taking Advantage of Dynamic Dashboards (running user options; edition limits) — Cheat sheet (PDF)", u:"https://resources.docs.salesforce.com/216/latest/en-us/sfdc/pdf/salesforce_dynamic_dashboards_cheatsheet.pdf"},
                {l:"Visualize Your Data (dynamic dashboards show each user the data they can access) — Lightning Experience Reports & Dashboards, Trailhead", u:"https://trailhead.salesforce.com/en/lex_implementation_reports_dashboards/lex_implementation_reports_dashboards_visualizing_data"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"A marketing analyst at Universal Containers needs to create, edit, delete and move reports in the Campaign Reports folder. She must not be able to rename the folder or change who it's shared with. Enhanced folder sharing is enabled. Which access level should she get on the folder?",
            note:"She also needs the user permissions to create and customize reports. Folder access only decides what she can do inside that folder.",
            options:[
                {k:"A", t:"Viewer"},
                {k:"B", t:"Editor"},
                {k:"C", t:"Manager"}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Editor includes everything a Viewer can do, plus adding content to the folder and editing, deleting and moving the content in it. It doesn't include managing the folder itself.

**Why A is wrong.** Viewer only lets users view the folder and its content, run reports and refresh dashboards.

**Why C is wrong.** Manager adds the ability to rename and delete the folder and to manage its sharing, which the requirement excludes.`,
            sources:[
                {l:"Analytics Folder Sharing (Viewer, Editor and Manager access levels) — Cheat sheet (PDF)", u:"https://resources.docs.salesforce.com/210/latest/en-us/sfdc/pdf/salesforce_analytics_folder_sharing_cheatsheet.pdf"},
                {l:"FolderShare (Viewer, Editor or Manager access to report and dashboard folders) — Metadata API Developer Guide", u:"https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_foldershare.htm"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"Universal Containers' compliance team says sales reps may run reports and see the results on screen, but must not be able to download report data into spreadsheet files. What should the admin do?",
            note:"Removing Export Reports doesn't close every route out. Users with API access can still extract data with tools such as Data Loader, so review API Enabled and similar permissions too.",
            options:[
                {k:"A", t:"Share the report folders with the reps with Viewer access."},
                {k:"B", t:"Remove the Export Reports permission from the reps' profile and permission sets."},
                {k:"C", t:"Use field-level security to hide the fields used in the reports."},
                {k:"D", t:"Change the reports to run as a user with restricted access."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Export Reports is a separate user permission that controls whether a user can export a report to Excel or CSV. It depends on Run Reports, but Run Reports doesn't depend on it, so removing Export Reports keeps reports usable on screen and removes only the download.

**Why A is wrong.** Viewer access still lets users run reports, and a user who can run a report and has Export Reports can export it. Folder access doesn't control exporting.

**Why C is wrong.** Hiding the fields would also stop the reps from seeing the data on screen, which isn't what compliance asked for.

**Why D is wrong.** Reports don't have a running user: they always show data according to the access of the person running them. Whatever data they show could still be exported.`,
            sources:[
                {l:"Use This Free Labs App to Audit Your Reporting Permissions (who has Export Reports) — Salesforce Admins Blog", u:"https://admin.salesforce.com/blog/2021/use-this-free-labs-app-to-audit-your-reporting-permissions"},
                {l:"User Profile permission descriptions (report and dashboard permissions) — Salesforce Help", u:"https://help.salesforce.com/s/articleView?id=000386319&type=1"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"Universal Containers uses Lightning Knowledge for its internal service teams. Tier 1 agents should see only articles in the Product Basics category, while Tier 2 agents should see articles in every category. All articles are published to the internal channel. What should the admin use?",
            options:[
                {k:"A", t:"A different Knowledge page layout for each tier."},
                {k:"B", t:"Data category visibility: custom visibility on Product Basics for Tier 1 and All for Tier 2, assigned through roles, permission sets or profiles."},
                {k:"C", t:"Place the Tier 2 role above the Tier 1 role in the role hierarchy."},
                {k:"D", t:"A separate Knowledge record type for each tier."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Data categories classify articles, and data category visibility controls which categories a user can see. Visibility can be All, None or Custom, and it's assigned through roles, permission sets or profiles. Tier 1 gets custom visibility on Product Basics only, and Tier 2 gets All.

**Why A is wrong.** Page layouts control which fields appear on an article, not which articles users can find.

**Why C is wrong.** The role hierarchy opens record access upward to managers. It can't limit articles by category, and the requirement is about restricting Tier 1, not adding access for Tier 2.

**Why D is wrong.** Record types define the structure and layout of different kinds of articles. They don't restrict who can see an article.`,
            sources:[
                {l:"Data Category Best Practices (visibility set with roles, permission sets or profiles: All, None or Custom) — Salesforce Help", u:"https://help.salesforce.com/HTViewSolution?id=000221389"},
                {l:"Create and Customize Data Categories (customize data category visibility) — Set Up Salesforce Knowledge, Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/set-up-salesforce-knowledge/create-and-customize-data-categories"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"An admin at Universal Containers needs to find and delete hundreds of obsolete reports that former employees saved in their private folders. Enhanced folder sharing is enabled. Which permission lets the admin do this?",
            note:"Companion to question 49: private reports are visible only to their owner, and this permission is the admin exception.",
            options:[
                {k:"A", t:"View All Data"},
                {k:"B", t:"Manage All Private Reports and Dashboards"},
                {k:"C", t:"Manage Reports in Public Folders"},
                {k:"D", t:"Create and Customize Reports"}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Private reports are visible only to their owner. Manage All Private Reports and Dashboards lets a user delete reports and dashboards from other users' personal or private folders. With enhanced folder sharing, it also lets the admin find them through the API with the allPrivate query scope, for example SELECT Id, Name, OwnerId FROM Report USING SCOPE allPrivate.

**Why A is wrong.** View All Data is about record access. It doesn't open other users' private report folders.

**Why C is wrong.** Manage Reports in Public Folders covers public folders only. It doesn't extend to other users' personal folders.

**Why D is wrong.** Create and Customize Reports lets users work with reports in their own My Personal Custom Reports folder, not in anyone else's.`,
            sources:[
                {l:"User Permissions for Sharing Reports and Dashboards — Salesforce Help", u:"https://help.salesforce.com/s/articleView?language=en_US&id=analytics.analytics_sharing_permissions.htm&type=5"},
                {l:"Locate Reports and Dashboards Stored within Personal or Private Folders (allPrivate scope) — Salesforce Help", u:"https://help.salesforce.com/s/articleView?id=000383270&language=en_US&type=1"}
            ]
        },
        {
            topic:"Access to Other Data",
            select:1,
            prompt:"Universal Containers stores its brand assets in a shared Salesforce CRM Content library. The marketing team must be able to publish new files and new versions to the library, while sales reps may only find, view and download the files. What should the admin set up?",
            options:[
                {k:"A", t:"Share each file with all internal users with Viewer access."},
                {k:"B", t:"Add Marketing as library members with the Author library permission, and Sales as members with the Viewer library permission."},
                {k:"C", t:"Give Sales the View All Data permission and Marketing the Modify All Data permission."},
                {k:"D", t:"Give both teams the Library Administrator library permission."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Library permissions are sets of privileges given to each library member, and every org starts with Library Administrator, Author and Viewer. Author includes Add Content, which lets members publish new files and new versions and manage their own content. Viewer lets members find and view files. Adding each team as a public group keeps membership easy to maintain.

**Why A is wrong.** Sharing files one by one doesn't scale, and it gives Marketing no way to publish into the library.

**Why C is wrong.** These org-wide permissions are far too broad, and they don't make anyone a member of the library.

**Why D is wrong.** Library Administrator includes Manage Library, which allows any action in the library, including changing members and deleting the library. Sales reps must only view.`,
            sources:[
                {l:"ContentWorkspacePermission (library permissions such as Add Content and Manage Library) — Object Reference", u:"https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentworkspacepermission.htm"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"Universal Containers imports contacts that have no known company into a single Unassigned account. That account now has more than 300,000 contacts. Data loads that update these contacts fail with record-locking errors, and changing the account's owner triggers sharing recalculations that run for hours. What is the cause, and what should the architect recommend?",
            note:"Questions 16 and 106 cover ownership skew (one owner). This one is skew on a parent account.",
            options:[
                {k:"A", t:"Ownership skew. Assign the contacts to several different owners."},
                {k:"B", t:"Account data skew. Spread the contacts across several Unassigned accounts, keeping each one under about 10,000 child records."},
                {k:"C", t:"Lookup skew. Remove the Account field from the contacts."},
                {k:"D", t:"Too many sharing rules. Convert the criteria-based sharing rules into owner-based ones."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Account data skew happens when a very large number of child records sit under one parent account. Each update to a child briefly locks the parent, so parallel loads collide. A change on the parent, such as a new owner, forces Salesforce to recalculate sharing for every child. The guidance is to avoid more than about 10,000 children per account and to spread new children across several accounts.

**Why A is wrong.** Ownership skew is about one user owning too many records. The problem here is the number of children under one account, which spreading owners doesn't fix.

**Why C is wrong.** The Account field on Contact is the standard parent relationship, and it's what gives account data skew its locking and implicit sharing behavior. The fix is to distribute the contacts, not to strip their account.

**Why D is wrong.** The number of sharing rules isn't the issue. The locking comes from the parent-child relationship.`,
            sources:[
                {l:"Design Your Data Model (account data skew, ownership skew, lookup skew; 10,000 child records) — Large Data Volumes, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/large-data-volumes/design-your-data-model"},
                {l:"Reducing Lock Contention by Avoiding Account Data Skews — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/engineering/2013/01/reducing-lock-contention-by-avoiding-account-data-skews"},
                {l:"Parent-Child Data Skew — Designing Record Access for Enterprise Scale", u:"https://developer.salesforce.com/docs/atlas.en-us.draes.meta/draes/draes_object_relationships_parent_child_data_skew.htm"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"Universal Containers has two million Case records that all look up to the same Generic Product record on a custom Product__c object. Bulk inserts of new cases now regularly fail with UNABLE_TO_LOCK_ROW errors. What should the architect recommend?",
            options:[
                {k:"A", t:"Change the lookup to a master-detail relationship."},
                {k:"B", t:"Treat it as lookup skew: spread the cases across more Product__c records, or replace the lookup with a picklist when the value doesn't need to be a record."},
                {k:"C", t:"Set the Product__c organization-wide default to Public Read/Write."},
                {k:"D", t:"Turn on deferred sharing calculation before each load."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Lookup skew happens when a very large number of records look up to the same record. Each insert or update locks the record selected in the lookup field, so many concurrent loads pointing at Generic Product compete for the same lock. Spreading the references across several records, or using a picklist where the lookup adds nothing, removes the hot spot.

**Why A is wrong.** Master-detail doesn't reduce the number of records pointing at the same parent, so the lock contention stays. It also hands the cases' sharing to the parent record.

**Why C is wrong.** The locks come from the lookup relationship during saves, not from sharing settings.

**Why D is wrong.** Deferring sharing calculations helps when large sharing changes are made. It doesn't remove the record locks taken on the lookup target.`,
            sources:[
                {l:"Managing Lookup Skew to Avoid Record Lock Exceptions — Salesforce Developers Blog", u:"https://developer.salesforce.com/blogs/engineering/2013/04/managing-lookup-skew-to-avoid-record-lock-exceptions"},
                {l:"Design Your Data Model (lookup skew) — Large Data Volumes, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/large-data-volumes/design-your-data-model"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"Universal Containers runs a partner site for 5,000 partner accounts. When the site launched, the admin raised the number of partner roles to 3, so every partner account got three roles. Each partner only needs one level of users, and the growing number of roles is starting to slow down sharing. What should the architect recommend?",
            note:"Scalability side of question 4, which covers the default of one role per partner account.",
            options:[
                {k:"A", t:"Set the number of partner roles back to 1 in Digital Experiences settings, and use other sharing features instead of extra roles when partners need wider visibility."},
                {k:"B", t:"Move every partner user into one shared partner role used by all partner accounts."},
                {k:"C", t:"Switch the partners to Customer Community Plus licenses."},
                {k:"D", t:"Place all partner roles directly under the CEO role."}
            ],
            correct:["A"],
            explanation:
`**Why A is right.** Salesforce creates the configured number of roles for every partner account with site users, so the count multiplies fast: three roles on 5,000 accounts is 15,000 roles. The default is one role per partner account, and Salesforce recommends keeping it and using other sharing features for extra visibility, because more roles can hurt performance.

**Why B is wrong.** Partner roles belong to their own partner account. A user can only hold a role of their account, so there's no single role shared by all partners.

**Why C is wrong.** Customer Community Plus users also get account roles, so the role count doesn't go away. The partners would also lose partner-specific features.

**Why D is wrong.** Partner roles sit below the role of the internal user who owns the partner account. Moving them doesn't reduce how many there are.`,
            sources:[
                {l:"Set Up Account Roles and the Role Hierarchy (default of one account role; more roles can affect performance) — Share CRM Data with Your Partners, Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/account_roles_hierarchy"},
                {l:"Create a Partner Portal (Digital Experiences Settings: number of partner roles) — Share CRM Data with Your Partners, Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/create_portal_and_users"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"At a large Universal Containers subsidiary, public groups have been nested inside each other over the years, up to eight levels deep. Adding or removing group members now takes a long time, and sharing recalculation has slowed down. What should the architect recommend?",
            note:"The same guide recommends keeping the total number of public groups in an org to about 100,000.",
            options:[
                {k:"A", t:"Replace the public groups with queues."},
                {k:"B", t:"Flatten the group structure so that groups are nested no more than five levels deep."},
                {k:"C", t:"Add more sharing rules that target the innermost groups directly."},
                {k:"D", t:"Uncheck Grant Access Using Hierarchies on the public groups."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Salesforce keeps group membership tables for every level of nesting, so each change to a deeply nested group ripples through all the levels above it. The guidance is to nest groups no more than five levels deep, because nesting affects group maintenance and performance through group membership calculation.

**Why A is wrong.** Queues hold records waiting for someone to take ownership. They don't replace groups as sharing targets.

**Why C is wrong.** More sharing rules add more sharing rows to maintain. The nesting depth and its maintenance cost stay the same.

**Why D is wrong.** That setting decides whether users above the group members in the role hierarchy get the group's access. It doesn't reduce nesting depth.`,
            sources:[
                {l:"A Guide to Sharing Architecture (don't nest groups more than five levels) — Salesforce Developers", u:"https://developer.salesforce.com/page/A_Guide_to_Sharing_Architecture"},
                {l:"Record-Level Access: Under the Hood (group membership grants) — Salesforce (PDF)", u:"https://resources.docs.salesforce.com/264/latest/en-us/sfdc/pdf/salesforce_record_access_under_the_hood.pdf"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"Universal Containers' HR org chart has 25 management levels, and the CIO wants the Salesforce role hierarchy to copy it exactly so that every manager appears in the right place. What should the architect recommend?",
            options:[
                {k:"A", t:"Copy the org chart exactly, so that reporting lines and data access always match."},
                {k:"B", t:"Design the role hierarchy around the levels of data access users need, keeping it to no more than about 10 levels in any branch."},
                {k:"C", t:"Give each user their own role so that the hierarchy stays flexible."},
                {k:"D", t:"Replace roles with territories for every user."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Each role should represent a level of data access that users need, and the hierarchy doesn't have to match the org chart exactly. Salesforce recommends keeping it to no more than 10 levels of branches. Fewer levels mean less group membership data to maintain and faster recalculation when users or roles change.

**Why A is wrong.** Twenty-five levels create many roles that give no different data access but still cost sharing calculations every time someone moves.

**Why C is wrong.** One role per user multiplies roles and sharing calculations. Users with the same access needs should share a role.

**Why D is wrong.** Territories model sales coverage for accounts and the records tied to them. They don't replace the role hierarchy for every object and user.`,
            sources:[
                {l:"A Guide to Sharing Architecture (roles as levels of data access; no more than 10 levels of branches) — Salesforce Developers", u:"https://developer.salesforce.com/page/A_Guide_to_Sharing_Architecture"},
                {l:"Platform Sharing Architecture (role hierarchy) — Salesforce Architects", u:"https://architect.salesforce.com/fundamentals/platform-sharing-architecture"},
                {l:"Create a Role Hierarchy — Data Security, Trailhead", u:"https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_roles"}
            ]
        },
        {
            topic:"Implications of Security Model Choice",
            select:1,
            prompt:"Universal Containers is launching a self-service site for 500,000 consumers. Each consumer only needs to see their own cases and their own account and contact. Which approach scales best?",
            note:"Same license topic as questions 1, 32, 53 and 89, from the scalability angle.",
            options:[
                {k:"A", t:"Customer Community Plus licenses, with a role created for each consumer's account."},
                {k:"B", t:"Customer Community licenses, which have no roles, with a sharing set that gives each user access to their own cases."},
                {k:"C", t:"Partner Community licenses with the number of partner roles set to 1."},
                {k:"D", t:"Internal Salesforce Platform licenses."}
            ],
            correct:["B"],
            explanation:
`**Why B is right.** Customer Community users are high-volume users: they have no roles, so they don't add to the role hierarchy or slow down sharing calculations. They see their own account and contact through implicit sharing, and sharing sets give them access to other records related to their account or contact, such as their cases. Records they own can be shared with internal users through share groups.

**Why A is wrong.** Customer Community Plus users get account roles. Half a million accounts would explode the role count, and orgs have a default limit of 50,000 account roles.

**Why C is wrong.** Partner licenses are meant for partners, and every partner account still gets at least one role.

**Why D is wrong.** Internal licenses are for employees and are priced per internal user, so they don't fit half a million consumers.`,
            sources:[
                {l:"Sharing with External Users (sharing sets for high-volume sites) — Share CRM Data with Your Partners, Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/external_user_sharing"},
                {l:"Set Up Account Roles and the Role Hierarchy (default limit of 50,000 account roles) — Share CRM Data with Your Partners, Trailhead", u:"https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/account_roles_hierarchy"}
            ]
        }
    ];

    const SELECT_WORD = {1:"Select one", 2:"Select two", 3:"Select three"};

    const STORAGE_KEY = "sharingVisibilityQuizState_v1";

    const arraysEqualAsSets = (a, b) => {
        if (a.length !== b.length) return false;
        const sa = [...a].sort();
        const sb = [...b].sort();
        return sa.every((v, i) => v === sb[i]);
    };

    // Fisher-Yates shuffle — never mutates the input array.
    const shuffleArray = (arr) => {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    };

    // A shuffled permutation of DATA's indices — the order tickets are displayed
    // in. Pass a subset of indices to shuffle just that subset (used to build a
    // single-section queue); omit it for the full deck.
    // Shuffle mode. On deals tickets in a random order; off keeps them in the
    // bank's own order (question 1, 2, 3, ...), so a ticket's position matches
    // its question number in the full deck. It always starts Off when the page
    // loads and is deliberately NOT saved to localStorage.
    let shuffleOn = true;

    const buildOrder = (indices) => {
        const base = indices || DATA.map((_, i) => i);
        return shuffleOn ? shuffleArray(base) : [...base].sort((a, b) => a - b);
    };

    // Topics as they first appear in DATA — just the raw discovery order,
    // reordered below into the exam guide's own section order.
    const FIRST_SEEN_ORDER = DATA.reduce((acc, q) => (acc.includes(q.topic) ? acc : [...acc, q.topic]), []);

    // Exam blueprint for the Salesforce Certified Platform Sharing and Visibility
    // Architect exam, from Salesforce's published exam guide
    // (https://help.salesforce.com/s/articleView?id=005298977&type=1):
    // 4 content sections with these weights, 60 scored questions, 120 minutes,
    // 58% passing score. Every question's `topic` must be exactly one of these
    // 4 names so it counts toward the certification-weighted score.
    const EXAM_CATEGORY_WEIGHTS = {
        "Permissions to Standard Objects, Custom Objects, and Fields": 27,
        "Access to Records": 39,
        "Access to Other Data": 16,
        "Implications of Security Model Choice": 18
    };
    const EXAM_CATEGORY_MAP = Object.fromEntries(
        Object.keys(EXAM_CATEGORY_WEIGHTS).map((name) => [name, name])
    );
    const EXAM_PASSING_PCT = 58;

    // The exam guide's own top-to-bottom section order (the insertion order of
    // EXAM_CATEGORY_WEIGHTS above, which is written out in that exact order).
    // Every internal topic is re-sorted by the position of the official
    // category it maps to, so the section picker and both breakdowns below
    // read in the same order the published guide lists its sections in —
    // rather than whatever order questions happen to appear in the bank.
    // Ties (two internal topics folding into the same official category, e.g.
    // Change Management and Sandboxes and Environment Management, both under
    // "Environment Management and Deployment") keep their original first-seen
    // relative order, since Array#sort is stable. A topic with no mapping
    // (shouldn't happen, but a safety net) sorts to the end instead of the
    // front.
    const EXAM_BLUEPRINT_ORDER = Object.keys(EXAM_CATEGORY_WEIGHTS);
    const blueprintRank = (topicName) => {
        const idx = EXAM_BLUEPRINT_ORDER.indexOf(EXAM_CATEGORY_MAP[topicName]);
        return idx === -1 ? 9999 : idx;
    };
    // All official sections always appear in the picker (even before any question
    // is added to them); any topic outside the blueprint is appended after them.
    const SECTION_ORDER = [
        ...EXAM_BLUEPRINT_ORDER,
        ...FIRST_SEEN_ORDER.filter((t) => !EXAM_BLUEPRINT_ORDER.includes(t))
    ];

    // Ticket indices whose topic matches a given section name, in DATA order.
    const sectionIndices = (name) => DATA.reduce((acc, q, i) => (q.topic === name ? [...acc, i] : acc), []);

    const freshState = () => ({
        index:0,
        finished:false,
        section:"",
        order: buildOrder(),
        answers:DATA.map(() => ({selected:new Set(), checked:false, correct:null}))
    });

    const loadState = () => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return freshState();
            const saved = JSON.parse(raw);
            if (!saved || !Array.isArray(saved.answers)) {
                return freshState();
            }

            // The bank grows over time as tickets are added. Previously this meant
            // ANY change to DATA.length wiped a saved session outright — even a
            // pure addition — so adding one question reset every user back to
            // ticket 1 with no memory of where they actually were. As long as
            // tickets are only ever appended (never removed, reordered, or
            // replaced — the pattern this bank follows), every previously-saved
            // index still points at the exact same ticket it always did, so the
            // fix is to pad the saved answers out with fresh, unanswered entries
            // for the newly-added tickets instead of discarding the whole session.
            const savedCount = saved.answers.length;
            if (saved.answers.length < DATA.length) {
                const padding = Array.from({length: DATA.length - saved.answers.length}, () => ({selected:[], checked:false, correct:null}));
                saved.answers = [...saved.answers, ...padding];
            } else if (saved.answers.length > DATA.length) {
                // The bank shrank or was restructured — old indices can no longer be
                // trusted to mean the same ticket, so fall back to a clean slate
                // rather than risk showing the wrong ticket's saved history.
                return freshState();
            }

            const answers = saved.answers.map((a) => ({
                selected: new Set(Array.isArray(a.selected) ? a.selected : []),
                checked: !!a.checked,
                correct: a.correct === true ? true : (a.correct === false ? false : null)
            }));

            // A saved section must be "" (all sections) or one of the known domains.
            const section = typeof saved.section === "string" && (saved.section === "" || SECTION_ORDER.includes(saved.section))
                ? saved.section
                : "";

            // Nothing attempted yet — deal a freshly shuffled deck on every reload.
            // Once at least one ticket is checked, the deck order freezes so a
            // reload resumes the exact same shuffle instead of scrambling it again.
            const anyTraversed = answers.some((a) => a.checked);
            if (!anyTraversed) {
                return { index:0, finished:false, section, order: buildOrder(section ? sectionIndices(section) : undefined), answers };
            }

            // A saved order can be the full deck, a single-section queue, OR a
            // shorter "review mode" queue (just the previously-wrong tickets) —
            // accept any length from 1 up to DATA.length, as long as every entry is
            // a distinct valid index, so a reload during a section or review round
            // resumes that same reduced queue instead of discarding it back to the
            // full shuffled deck.
            const validOrder = Array.isArray(saved.order)
                && saved.order.length >= 1
                && saved.order.length <= DATA.length
                && new Set(saved.order).size === saved.order.length
                && saved.order.every((v) => Number.isInteger(v) && v >= 0 && v < DATA.length);

            let order = validOrder ? saved.order : buildOrder();
            let finished = !!saved.finished;

            // Tickets added since this session was saved: when the saved queue
            // covers its whole scope (all sections, or the active section), append
            // the new tickets to it so they show up on a plain reload, without
            // resetting. A partial queue (a review round of wrong tickets) is left
            // exactly as it was. If the round had already finished, it reopens on
            // the first new ticket.
            const scope = section ? sectionIndices(section) : DATA.map((_, i) => i);
            const oldScope = scope.filter((i) => i < savedCount);
            const newScope = scope.filter((i) => i >= savedCount);
            let firstNewPos = -1;
            if (validOrder && newScope.length && order.length === oldScope.length && oldScope.every((i) => order.includes(i))) {
                firstNewPos = order.length;
                order = [...order, ...newScope];
                finished = false;
            }

            let index = firstNewPos >= 0 && saved.finished
                ? firstNewPos
                : Math.max(0, Math.min(order.length - 1, Number(saved.index) || 0));

            // Shuffle mode isn't saved, so a queue saved under the other mode is
            // rebuilt to match the mode the page starts in (Off: back into
            // ascending question order). The ticket that was on screen stays on
            // screen at its new position.
            const savedInBankOrder = order.length > 1 && order.every((v, k) => k === 0 || order[k - 1] < v);
            if (order.length > 1 && savedInBankOrder === shuffleOn) {
                const currentQi = order[index];
                order = buildOrder(order);
                index = Math.max(0, order.indexOf(currentQi));
            }

            return {
                index,
                finished,
                section,
                order,
                answers
            };
        } catch (e) {
            return freshState();
        }
    };

    const state = loadState();

    // Transient "select N answers" nudge — shown when the Next/Check button is
    // clicked with some but not enough options picked. Deliberately kept out
    // of `state`/localStorage: it's a momentary UI toast, not something that
    // should survive a reload or reappear on its own. `qi` scopes it to the
    // exact ticket it was raised for, so it can never bleed onto a different
    // one after navigating away and back.
    let underSelectNotice = null;
    let underSelectNoticeTimer = null;
    const clearUnderSelectNotice = () => {
        if (underSelectNoticeTimer) { clearTimeout(underSelectNoticeTimer); underSelectNoticeTimer = null; }
        underSelectNotice = null;
    };
    const showUnderSelectNotice = (qi, need, have) => {
        clearUnderSelectNotice();
        underSelectNotice = { qi, need, have };
        underSelectNoticeTimer = setTimeout(() => {
            underSelectNoticeTimer = null;
            underSelectNotice = null;
            renderTicket();
        }, 3500);
        renderTicket();
    };

    const saveState = () => {
        try {
            const serializable = {
                index: state.index,
                finished: state.finished,
                section: state.section,
                order: state.order,
                answers: state.answers.map((a) => ({
                    selected: [...a.selected],
                    checked: a.checked,
                    correct: a.correct
                }))
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
        } catch (e) {
            // Storage unavailable (private browsing, quota, etc.) — fail silently, quiz still works in-memory.
        }
    };

    // Deals a brand-new shuffled ticket order, back to the first position. Used
    // whenever the deck should reshuffle (finishing the whole set, or an
    // explicit full reset).
    const reshuffleDeck = () => {
        state.order = buildOrder();
        state.index = 0;
    };

    const els = {
        stats: document.getElementById("stats"),
        queue: document.getElementById("queue"),
        ticket: document.getElementById("ticket"),
        shift: document.getElementById("shift"),
        sectionSelect: document.getElementById("sectionSelect")
    };

    // Fills the "Practice section" dropdown once (the domain list and their
    // ticket counts are static) and reflects whatever section is active.
    const populateSectionPicker = () => {
        if (!els.sectionSelect) return;
        const allOption = `<option value="">All sections (${DATA.length})</option>`;
        const sectionOptions = SECTION_ORDER.map((name) => {
            const count = sectionIndices(name).length;
            return `<option value="${esc(name)}"${count ? "" : " disabled"}>${esc(name)} (${count})</option>`;
        }).join("");
        els.sectionSelect.innerHTML = allOption + sectionOptions;
        els.sectionSelect.value = state.section || "";
    };

    // Switches the active queue to a single section (or back to "All sections"
    // when name is ""). Existing answers are kept as-is — jumping between
    // sections never erases progress — only the order/position/finished flag
    // change, exactly like starting a review round.
    const selectSection = (name) => {
        clearUnderSelectNotice();
        const valid = name === "" || SECTION_ORDER.includes(name);
        state.section = valid ? name : "";
        state.order = buildOrder(state.section ? sectionIndices(state.section) : undefined);
        state.index = 0;
        state.finished = false;
        if (els.sectionSelect) els.sectionSelect.value = state.section;
        saveState();
        renderAll();
        document.getElementById("ticket")?.scrollIntoView({behavior:"smooth", block:"start"});
    };

    // Flips shuffle mode and rebuilds the current queue (the full deck, a
    // single section, or a review round) in the new order. Answers are kept,
    // and the ticket currently on screen stays on screen at its new position.
    const renderShuffleToggle = () => {
        const input = document.getElementById("shuffleToggle");
        const stateText = document.getElementById("shuffleToggleState");
        if (input) input.checked = shuffleOn;
        if (stateText) stateText.textContent = shuffleOn ? "On" : "Off";
    };

    const toggleShuffle = (on) => {
        clearUnderSelectNotice();
        shuffleOn = !!on;
        const currentQi = state.order[state.index];
        state.order = buildOrder(state.order);
        const newPos = state.order.indexOf(currentQi);
        state.index = newPos === -1 ? 0 : newPos;
        saveState();
        renderShuffleToggle();
        renderAll();
    };

    const esc = (s) => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
    const escAttr = (s) => esc(s).replace(/"/g,"&quot;");

    const mdToHtml = (md) => md.split(/\n\n+/).map((p) => {
        const withBold = esc(p).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
        return `<p>${withBold}</p>`;
    }).join("");

    const toggleSelect = (qi, key) => {
        const a = state.answers[qi];
        if (a.checked) return;
        clearUnderSelectNotice();
        const q = DATA[qi];
        if (q.select === 1) {
            a.selected = new Set([key]);
        } else if (a.selected.has(key)) {
            a.selected.delete(key);
        } else {
            a.selected.add(key);
        }
        saveState();
        renderTicket();
    };

    const checkAnswer = (qi) => {
        const a = state.answers[qi];
        const q = DATA[qi];
        if (a.selected.size !== q.select) return;
        clearUnderSelectNotice();
        a.checked = true;
        a.correct = arraysEqualAsSets([...a.selected], q.correct);
        saveState();
        renderAll();
    };

    const goTo = (i) => {
        clearUnderSelectNotice();
        state.index = Math.max(0, Math.min(state.order.length - 1, i));
        state.finished = false;
        saveState();
        renderAll();
        document.getElementById("ticket")?.scrollIntoView({behavior:"smooth", block:"start"});
    };

    const finishQuiz = () => {
        clearUnderSelectNotice();
        state.finished = true;
        state.index = 0;
        saveState();
        renderAll();
        document.getElementById("shift")?.scrollIntoView({behavior:"smooth", block:"start"});
    };

    // Re-queues only the tickets that were answered incorrectly, clears their
    // prior selection so they can be attempted fresh, and drops back into the
    // ticket view starting at the first one. Correctly-answered tickets are
    // left untouched — once every missed ticket is checked again, "End of
    // shift" naturally reappears (it triggers off the queue that was just
    // finished — the full deck, a section, or a previous review round — not
    // always the full DATA set) with the updated score.
    const reviewErrors = (wrongOriginalIdx) => {
        if (!wrongOriginalIdx || !wrongOriginalIdx.length) return;
        clearUnderSelectNotice();
        wrongOriginalIdx.forEach((qi) => {
            state.answers[qi] = {selected:new Set(), checked:false, correct:null};
        });
        state.order = wrongOriginalIdx;
        state.index = 0;
        state.finished = false;
        saveState();
        renderAll();
        document.getElementById("ticket")?.scrollIntoView({behavior:"smooth", block:"start"});
    };

    const renderStats = () => {
        const total = DATA.length;
        let resolved = 0, correct = 0;
        for (const a of state.answers) {
            if (a.checked) {
                resolved++;
                if (a.correct) correct++;
            }
        }
        const acc = resolved ? `${Math.round((correct / resolved) * 100)}%` : "—";
        els.stats.innerHTML = `
            <div class="stat"><span class="num mono">${resolved} / ${total}</span><span class="lbl">Resolved</span></div>
            <div class="stat"><span class="num mono">${correct}</span><span class="lbl">Correct</span></div>
            <div class="stat"><span class="num mono">${acc}</span><span class="lbl">Accuracy</span></div>`;
    };

    const renderQueue = () => {
        els.queue.innerHTML = state.order.map((qi, pos) => {
            const a = state.answers[qi];
            const classes = ["chip"];
            if (pos === state.index) classes.push("current");
            if (a.checked) classes.push(a.correct ? "correct" : "wrong");
            return `<button class="${classes.join(" ")}" data-i="${pos}" aria-label="Ticket ${pos + 1}">${pos + 1}</button>`;
        }).join("");
        els.queue.querySelectorAll(".chip").forEach((btn) => {
            btn.addEventListener("click", () => goTo(parseInt(btn.dataset.i, 10)));
        });
        // The strip scrolls horizontally (see .queue in styles.css) and can hold
        // a few hundred chips, so the current ticket's chip can easily sit off-screen
        // to either side. Keep it in view — centered when possible — every time
        // the queue re-renders, so the visible range always follows the user's
        // actual position instead of staying wherever it was last scrolled to.
        const currentChip = els.queue.querySelector(".chip.current");
        if (currentChip) {
            currentChip.scrollIntoView({behavior:"smooth", block:"nearest", inline:"center"});
        }
    };

    const renderTicket = () => {
        if (!DATA.length || !state.order.length) {
            els.ticket.innerHTML = `
                <div class="perf"></div>
                <div class="ticket-head"><div><span class="ticket-id mono">NO TICKETS YET</span></div></div>
                <p class="prompt">The question bank is empty. Add questions to the <code>DATA</code> array at the top of <code>script.js</code>.</p>`;
            return;
        }
        const i = state.index;
        const qi = state.order[i];
        const q = DATA[qi];
        const a = state.answers[qi];
        const isLastTicket = i === state.order.length - 1;

        const badgeHtml = !a.checked
            ? `<span class="badge open">Open</span>`
            : a.correct
                ? `<span class="badge good">Resolved — Correct</span>`
                : `<span class="badge bad">Resolved — Review</span>`;

        const optionsHtml = q.options.map((opt) => {
            const picked = a.selected.has(opt.k);
            const classes = ["opt"];
            let flag = "";
            if (picked && !a.checked) classes.push("picked");
            if (a.checked) {
                const isCorrectOpt = q.correct.includes(opt.k);
                if (picked && isCorrectOpt) { classes.push("reveal-correct"); flag = `<span class="opt-flag">✓ correct</span>`; }
                else if (picked && !isCorrectOpt) { classes.push("reveal-wrong"); flag = `<span class="opt-flag">✕ incorrect</span>`; }
                else if (!picked && isCorrectOpt) { classes.push("reveal-missed"); flag = `<span class="opt-flag">✓ should be selected</span>`; }
            }
            const markClasses = ["mark", "mono", ...(q.select === 1 ? ["circle"] : [])].join(" ");
            const markContent = a.checked
                ? (q.correct.includes(opt.k) ? "✓" : (picked ? "✕" : opt.k))
                : opt.k;
            return `<button type="button" class="${classes.join(" ")}" data-k="${opt.k}" ${a.checked ? "disabled" : ""}><span class="${markClasses}">${markContent}</span><span class="opt-text">${esc(opt.t)}</span>${flag}</button>`;
        }).join("");

        const resultBanner = !a.checked
            ? ""
            : a.correct
                ? `<div class="result-banner good">Correct — matches Salesforce documentation.</div>`
                : `<div class="result-banner bad">Not quite — read the resolution notes below.</div>`;

        const resolutionHtml = !a.checked ? "" : (() => {
            const refsHtml = q.sources.map((s) => `<a class="ref" href="${s.u}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3h7v7"/><path d="M10 14L21 3"/><path d="M21 14v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h6"/></svg>${esc(s.l)}</a>`).join("");
            return `<div class="resolution"><h3>Resolution notes</h3>${mdToHtml(q.explanation)}<div class="refs"><span class="ref-label">Attached knowledge articles</span>${refsHtml}</div></div>`;
        })();

        // The ticketnav's single trailing button now covers three jobs at once,
        // depending on where this ticket stands, instead of a separate "Check
        // answer" / "Try again" pair above the options:
        //  - nothing picked yet: "Skip question" — just advances, exactly like
        //    the plain Next action always has.
        //  - a selection is in progress (or complete) but not checked yet:
        //    "Check answer" — evaluates it, staying disabled until exactly
        //    q.select options are picked (same gate the old Check button used).
        //  - already checked, right or wrong: "Next"/"Finish" — always just
        //    advances. There's no retry loop anymore; a wrong answer moves on
        //    the same as a right one, after the resolution notes are read.
        const hasSelection = a.selected.size > 0;
        const hasFullSelection = a.selected.size === q.select;
        let nextMode, nextLabel;
        if (!a.checked && !hasSelection) {
            nextMode = "skip";
            nextLabel = "Skip question";
        } else if (!a.checked) {
            // Left enabled even when under-selected — clicking without enough
            // options picked doesn't silently do nothing, it raises the toast
            // below telling the user exactly how many more to pick.
            nextMode = "check";
            nextLabel = "Check answer";
        } else {
            nextMode = "advance";
            nextLabel = isLastTicket ? "Finish" : "Next ›";
        }
        const countHintHtml = !a.checked
            ? `<span class="count-hint mono">${a.selected.size} of ${q.select} selected</span>`
            : "";
        const underSelectHtml = (underSelectNotice && underSelectNotice.qi === qi)
            ? `<div class="select-warning" role="status"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><span>${SELECT_WORD[q.select]} (${q.select}) — you've picked ${underSelectNotice.have}. Select ${q.select - underSelectNotice.have} more to check this ticket.</span></div>`
            : "";

        els.ticket.innerHTML = `
            <div class="perf"></div>
            <div class="ticket-head">
                <div>
                    <span class="ticket-id mono">TICKET #${String(i + 1).padStart(2, "0")} OF ${state.order.length}</span><br>
                    <span class="ticket-topic">${esc(q.topic)}</span>
                </div>
                ${badgeHtml}
            </div>
            <p class="prompt">${esc(q.prompt)}</p>
            <span class="select-hint">${SELECT_WORD[q.select]}${q.select > 1 ? ` (${q.select})` : ""}</span>
            ${q.note ? `<span class="q-note" tabindex="0" aria-label="${escAttr(q.note)}" data-tip="${escAttr(q.note)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>Note</span>` : ""}
            ${resultBanner}
            <div class="options">${optionsHtml}</div>
            ${countHintHtml}
            ${underSelectHtml}
            <div class="ticketnav">
                <button class="btn ghost" id="prevBtn" ${i === 0 ? "disabled" : ""}>‹ Previous</button>
                <span class="pos mono">${i + 1} / ${state.order.length}</span>
                <button class="btn-bs btn-bs-primary" id="nextBtn">${nextLabel}</button>
            </div>
            ${resolutionHtml}`;

        els.ticket.querySelectorAll(".opt").forEach((btn) => {
            btn.addEventListener("click", () => toggleSelect(qi, btn.dataset.k));
        });
        document.getElementById("prevBtn").addEventListener("click", () => goTo(i - 1));
        document.getElementById("nextBtn").addEventListener("click", () => {
            if (nextMode === "check") {
                if (!hasFullSelection) { showUnderSelectNotice(qi, q.select, a.selected.size); return; }
                checkAnswer(qi);
                return;
            }
            if (isLastTicket) { finishQuiz(); } else { goTo(i + 1); }
        });
    };

    const renderShift = () => {
        // Scoped to the CURRENT queue (state.order) rather than the full DATA
        // set, so this works the same whether that queue is the full deck, a
        // single section, or a review-errors round.
        const total = state.order.length;
        if (!total) { els.shift.innerHTML = ""; return; }
        const resolved = state.order.filter((qi) => state.answers[qi].checked).length;
        // Show the summary once every ticket has been individually checked, OR
        // once the user has explicitly hit Finish — which can happen with some
        // tickets still skipped/unanswered. Either way, any ticket that was
        // never checked counts as incorrect below rather than blocking the
        // summary from appearing at all.
        if (resolved < total && !state.finished) { els.shift.innerHTML = ""; return; }

        const isCorrect = (qi) => state.answers[qi].checked && state.answers[qi].correct;
        const correct = state.order.filter(isCorrect).length;
        const wrongOriginalIdx = state.order.filter((qi) => !isCorrect(qi));
        const skippedCount = total - resolved;
        const pct = total ? Math.round((correct / total) * 100) : 0;
        const scopeLabel = state.section ? esc(state.section) : "all sections";

        // Score broken down by exam domain (topic), for whatever categories are
        // actually present in the current queue — the full deck touches every
        // topic seen so far, a section touches just 1, a review round touches
        // whichever categories its wrong tickets came from. Skipped entirely
        // when there's only one category present, since it would just repeat
        // the overall score line.
        const byCategory = {};
        state.order.forEach((qi) => {
            const topic = DATA[qi].topic;
            const bucket = byCategory[topic] || (byCategory[topic] = { correct: 0, total: 0 });
            bucket.total++;
            if (isCorrect(qi)) bucket.correct++;
        });
        const categoryNames = Object.keys(byCategory);
        const orderedCategoryNames = SECTION_ORDER.filter((name) => byCategory[name])
            .concat(categoryNames.filter((name) => !SECTION_ORDER.includes(name))); // safety net, shouldn't happen
        const categoryBreakdownHtml = orderedCategoryNames.length > 1
            ? `<div class="category-breakdown">
                    <span class="ref-label" style="display:block;">By category</span>
                    ${orderedCategoryNames.map((name) => {
                        const b = byCategory[name];
                        const catPct = Math.round((b.correct / b.total) * 100);
                        const barColor = catPct >= 80 ? "var(--good)" : catPct < 50 ? "var(--bad)" : "var(--accent)";
                        return `<div class="cat-row">
                                <span class="cat-name">${esc(name)}</span>
                                <div class="cat-bar"><div class="cat-bar-fill" style="width:${catPct}%; background:${barColor};"></div></div>
                                <span class="cat-score mono">${b.correct}/${b.total} · ${catPct}%</span>
                            </div>`;
                    }).join("")}
                </div>`
            : "";

        // Certification-style weighted score: fold this round's per-topic results
        // into Salesforce's official category blueprint, weight each category's
        // accuracy by that category's real exam weight, then renormalize across
        // only the categories this round actually touched. Only worth showing
        // once more than one official category is in play, for the same reason
        // the plain by-topic breakdown above is gated the same way.
        const byOfficialCat = {};
        orderedCategoryNames.forEach((name) => {
            const officialCat = EXAM_CATEGORY_MAP[name];
            if (!officialCat) return;
            const b = byCategory[name];
            const bucket = byOfficialCat[officialCat] || (byOfficialCat[officialCat] = { correct: 0, total: 0 });
            bucket.correct += b.correct;
            bucket.total += b.total;
        });
        const coveredOfficialCats = Object.keys(byOfficialCat)
            .sort((a, b) => EXAM_BLUEPRINT_ORDER.indexOf(a) - EXAM_BLUEPRINT_ORDER.indexOf(b));
        const coveredWeight = coveredOfficialCats.reduce((sum, c) => sum + EXAM_CATEGORY_WEIGHTS[c], 0);
        const missingOfficialCats = Object.keys(EXAM_CATEGORY_WEIGHTS).filter((c) => !byOfficialCat[c]);

        const weightedBreakdownHtml = coveredOfficialCats.length > 1
            ? (() => {
                    const weightedSum = coveredOfficialCats.reduce((sum, c) => {
                        const b = byOfficialCat[c];
                        return sum + (b.correct / b.total) * EXAM_CATEGORY_WEIGHTS[c];
                    }, 0);
                    const weightedPct = coveredWeight ? Math.round((weightedSum / coveredWeight) * 100) : 0;
                    const passed = weightedPct >= EXAM_PASSING_PCT;
                    const rowsHtml = coveredOfficialCats.map((c) => {
                        const b = byOfficialCat[c];
                        const catPct = Math.round((b.correct / b.total) * 100);
                        const barColor = catPct >= 80 ? "var(--good)" : catPct < 50 ? "var(--bad)" : "var(--accent)";
                        return `<div class="cat-row">
                                <span class="cat-name">${esc(c)} <span class="cat-weight mono">${EXAM_CATEGORY_WEIGHTS[c]}%</span></span>
                                <div class="cat-bar"><div class="cat-bar-fill" style="width:${catPct}%; background:${barColor};"></div></div>
                                <span class="cat-score mono">${b.correct}/${b.total} · ${catPct}%</span>
                            </div>`;
                    }).join("");
                    const coverageNote = missingOfficialCats.length
                        ? `Renormalized across the ${coveredOfficialCats.length} of ${EXAM_BLUEPRINT_ORDER.length} official categories this bank covers so far (weights re-summed to 100%). Not yet covered: ${missingOfficialCats.map((c) => `${esc(c)} (${EXAM_CATEGORY_WEIGHTS[c]}%)`).join(", ")}.`
                        : `All ${EXAM_BLUEPRINT_ORDER.length} official categories covered — weights used exactly as published.`;
                    return `<div class="exam-weighted">
                            <span class="ref-label" style="display:block;">Certification-weighted score · exam blueprint</span>
                            ${rowsHtml}
                            <div class="exam-weighted-total">
                                <span>Weighted score (${coveredWeight}% of exam weight covered)</span>
                                <span class="exam-weighted-pct ${passed ? "pass" : "fail"} mono">${weightedPct}%</span>
                            </div>
                            <p class="exam-weighted-note">${coverageNote} Salesforce's real passing bar for this exam is ${EXAM_PASSING_PCT}% — this is an estimate of how that same math would score this round, not an official result.</p>
                        </div>`;
                })()
            : "";

        const reviewHtml = wrongOriginalIdx.length
            ? `<div class="review-chips">${wrongOriginalIdx.map((qi) => {
                    const pos = state.order.indexOf(qi);
                    const skipped = !state.answers[qi].checked;
                    return `<button class="chip mono" data-i="${pos}" style="width:auto;padding:0 10px;">Ticket ${pos + 1}${skipped ? " (skipped)" : ""}</button>`;
                }).join("")}</div>`
            : `<p style="margin:0;">Every ticket resolved correctly.</p>`;

        const reviewErrorsBtnHtml = wrongOriginalIdx.length
            ? `<button class="btn" id="reviewErrorsBtn" style="margin-top:14px;">Review errors (${wrongOriginalIdx.length})</button>`
            : "";

        els.shift.innerHTML = `
            <div class="shift">
                <h2>End of shift</h2>
                <p>${resolved === total ? `All ${total} tickets resolved` : `${resolved} of ${total} tickets answered — ${skippedCount} skipped ticket${skippedCount === 1 ? "" : "s"} counted as incorrect`} — ${scopeLabel}.</p>
                <div class="score-line">Score: ${correct}/${total} - ${pct}%</div>
                <div class="row">
                    <div><div class="num">${correct} / ${total}</div><div class="lbl">Correct</div></div>
                    <div><div class="num">${pct}%</div><div class="lbl">Accuracy</div></div>
                </div>
                ${categoryBreakdownHtml}
                ${weightedBreakdownHtml}
                ${wrongOriginalIdx.length ? `<span class="ref-label" style="margin-bottom:8px;display:block;margin-top:${(categoryBreakdownHtml || weightedBreakdownHtml) ? "16px" : "0"};">Tickets to review</span>` : ""}
                ${reviewHtml}
                ${reviewErrorsBtnHtml}
            </div>`;

        els.shift.querySelectorAll(".chip").forEach((btn) => {
            btn.addEventListener("click", () => goTo(parseInt(btn.dataset.i, 10)));
        });
        document.getElementById("reviewErrorsBtn")?.addEventListener("click", () => reviewErrors(wrongOriginalIdx));
    };

    const renderAll = () => {
        renderStats();
        renderQueue();
        renderTicket();
        renderShift();
        document.getElementById("ticketCount").textContent = `${DATA.length} ticket${DATA.length === 1 ? "" : "s"}`;

        els.stats.style.display = state.finished ? "none" : "";
        els.queue.style.display = state.finished ? "none" : "";
        els.ticket.style.display = state.finished ? "none" : "";
    };

    populateSectionPicker();
    els.sectionSelect?.addEventListener("change", (e) => selectSection(e.target.value));
    renderShuffleToggle();
    document.getElementById("shuffleToggle")?.addEventListener("change", (e) => toggleShuffle(e.target.checked));

    document.getElementById("resetAll").addEventListener("click", () => {
        clearUnderSelectNotice();
        state.finished = false;
        state.section = "";
        state.answers = DATA.map(() => ({selected:new Set(), checked:false, correct:null}));
        reshuffleDeck();
        saveState();
        if (els.sectionSelect) els.sectionSelect.value = "";
        renderAll();
    });

    // ---------- Export (Word doc / PDF) — original DATA order, questions +
    // suggested answers + correct answers only, no explanations or sources.

    const buildExportRowsHtml = () => DATA.map((q, idx) => {
        const optionsHtml = q.options.map((o) => `<div class="pq-opt">${esc(o.k)}. ${esc(o.t)}</div>`).join("");
        const correctLabel = q.correct.length > 1 ? "Correct answers" : "Correct answer";
        return `
            <div class="pq">
                <p class="pq-num">Question ${idx + 1}</p>
                <p class="pq-topic">${esc(q.topic)}</p>
                <p class="pq-prompt">${esc(q.prompt)}</p>
                <div class="pq-options">${optionsHtml}</div>
                <p class="pq-correct">${correctLabel}: ${esc(q.correct.join(", "))}</p>
            </div>`;
    }).join("");

    const buildExportBodyHtml = () => `
        <h1>Sharing and Visibility Architect</h1>
        <p class="print-meta">Practice questions — ${DATA.length} total.</p>
        ${buildExportRowsHtml()}`;

    const exportWord = () => {
        const doc = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="utf-8"><title>Sharing and Visibility Architect — Practice Questions</title>
<style>
    body{ font-family: Calibri, Arial, sans-serif; font-size:12pt; color:#111; }
    h1{ font-size:18pt; margin:0 0 4px; }
    .print-meta{ font-size:10pt; color:#555; margin:0 0 24px; }
    .pq{ margin:0 0 20px; }
    .pq-num{ font-weight:700; margin:0 0 2px; }
    .pq-topic{ font-size:9pt; text-transform:uppercase; letter-spacing:0.05em; color:#666; margin:0 0 6px; }
    .pq-prompt{ font-weight:600; margin:0 0 8px; }
    .pq-options{ margin:0 0 8px 18px; }
    .pq-opt{ margin:2px 0; }
    .pq-correct{ margin:0; font-weight:700; }
</style></head>
<body>${buildExportBodyHtml()}</body></html>`;
        const blob = new Blob(["﻿", doc], { type: "application/msword" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Sharing-and-Visibility-Architect-Practice-Questions.doc";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    const exportPdf = () => {
        const printArea = document.getElementById("printExport");
        printArea.innerHTML = buildExportBodyHtml();
        document.body.classList.add("printing-export");
        const cleanup = () => {
            document.body.classList.remove("printing-export");
            window.removeEventListener("afterprint", cleanup);
        };
        window.addEventListener("afterprint", cleanup);
        window.print();
    };

    const exportMenu = document.getElementById("exportMenu");
    const exportBtn = document.getElementById("exportBtn");
    const exportMenuList = document.getElementById("exportMenuList");

    const closeExportMenu = () => {
        if (!exportMenuList) return;
        exportMenuList.hidden = true;
        exportBtn?.setAttribute("aria-expanded", "false");
    };
    const openExportMenu = () => {
        if (!exportMenuList) return;
        exportMenuList.hidden = false;
        exportBtn?.setAttribute("aria-expanded", "true");
    };

    exportBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        if (exportMenuList?.hidden) openExportMenu();
        else closeExportMenu();
    });
    document.getElementById("exportPdfBtn")?.addEventListener("click", () => {
        closeExportMenu();
        exportPdf();
    });
    document.getElementById("exportWordBtn")?.addEventListener("click", () => {
        closeExportMenu();
        exportWord();
    });
    document.addEventListener("click", (e) => {
        if (exportMenu && !exportMenu.contains(e.target)) closeExportMenu();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeExportMenu();
    });

    renderAll();
})();
