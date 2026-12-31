---
layout: post
title: "Ongoing Maintenance"
author: "Wiso"
---

List of planned changes. Further information regarding upcoming announcements.


It has now been almost 3 years since the release of 2.11.0. In that time, a great number of features, additions and events and have been made for AO by the community as a whole, however, not many of these are widely known, nor was it added to a new "release" of the software. To mix a phrase from a prior blog, as we reach a turning point in the lifetime of the project, development returns.

To start, we have this Blog section that you're viewing right now! This is the place to be for any announcements and information in the future, existing locations such as the MOTD box of the client and socials will be updated, continue to be used and will also point to new announcements.

The planned updates for AO will be outlined alongside news about upcoming events and some changes to existing ones. This would not be possible without each of:

 * The Developers and contribuitors on the [Github](https://github.com/AttorneyOnline). Each contribution, issue and pull request helps shape the experience.
 
 * The content creators, both in the content team and outside of. From introducing new content to cleaning and optimizing existing ones, sharing themes and effects that help improve the gameplay experience.

 * The Event Hosts. From casing, to roleplay, to game modes. With the aid of developers and content creators, these events are the life blood of AO and have evolved over time from text on an all white background document.

 * The AO Community. Crossing over 10 years, for the support from the community and the growth from then till now. Thank you to those who have showed their appreciation, both outwardly or simply by participating. Those who have pointed out problems, spent time and effort into creating something the users can collectively enjoy. No matter what the activities may be or for however long, we hope for your continued enjoyment of all that is Attorney Online.

Moving forward, posts will now be monthly to bi-monthly. They will discuss new features, planned updates as well as items from the suggestions and feedback forum. This post concerns maintainece and FAQ. For information on the update, please see [Upcoming Updates](2027-1-1-Upcoming-Updates.md). 

Find below each sections' details and FAQ. Note that some details are not final.

[Development](#development)

- [Maintainence](#maintenance)
- [Contribution](#contribution)

[Content](#content)

- [Base and Full Pack](#base-and-full-pack)
- [Collections](#collections)

[Community](#community)

- [Events](#events)
- [Guidelines](#guidelines)

[Internal Changes](#internal-changes)

# Development

### Maintenance
**What's going on with the website?**

The website is being updated. The BLOG section will be overhauled, so will the home page, the support and FAQ page and more. Broadly, the following is being adjusted:

 - The BLOG page will include a side bar to allow for easier finding of blogs.

 - The DISCORD button will be retired in favor of a SOCIALS section in the home page. Which will feature a discord widget instead and any future socials if any.

 - The duplicate Download buttons will be retired and one will be kept and put in a center location.

 - The SUPPORT & FAQ page will be renamed to "HOW TO PLAY" and include 3 sections cycled through a tab. With an instructional video at the top demonstrating the capabilities of AO.

  - Client: Information about the client itself, where to get assets, as well as videos instructing on matters such as custom characters, offsets, effects and layers, etc.. As well as a video going through all the features of the client.

  - Server: General information about AO community servers. A "HOW TO SERVER" guide and video, as well as the MS-Guidelines.

  - Web: Explanation for WebAO and guides on how to setup WebAO assets.

 - The EVENTS page will display currently on-going events. Such as case-making events, monthly roleplaying themes, or art/content creation. Some events may include prizes.

These changes were in part contributed by Rue, the original website donater.

**What are "Legacy" servers?**

"Legacy" is just a tag for servers that do not support websockets because it is an older server software, which essentially means the latest client cannot connect to them normally anymore, only an older version will work. It was added at the start of 2.11 and the use of websockets.

This tag will be removed and so will the color outline. Changes will be made to allow the server descriptions and etc to be viewable alongside the server-notice. Servers running older versions will fall into the same category as those running "Custom" software. They can maintain those versions or upgrade to the latest version as they wish. Always exercise due diligence when joining custom community servers.

**Why does WebAO [...]?**

[WebAO](https://web.aceattorneyonline.com/) is the web-version of attorney online that allows opted-in server hosts to have users join via the web, no download required.

There are some present issues with WebAO that will be detailed here. We are working to amend these issues and ask for your patience, cooperation and to report any further issues via the github or via community channels.

- Emotes play their animations quicker than client.

- Continous blankposts or quick "immediate" toggle messages cause client-web desync.

- Scrolling the track list on certain browsers/devices causes them to be played excessively.

- Some emotes "Do not appear".

This is due to inis setup for "looping (a) emotes" that have no real (a) or (b). WebAO always looks for an (a) or (b) file in that character's folder for each extension put in the extensions file.

- Closing X tab makes it unable to be brought back without refreshing and losing connection.

- The "Google Forum" link in MOTD box doesn't work.

This has been fixed.

- The themes are hard to use.

WebAO themes are going to be overhauled, many users understandably find them hard to use even on desktop. Users have also already shown good designs made by them, akin to client themes. There will be more theme options and the default theme will be changed accordingly.

- No Support for custom files.

A decent number of activites have users who have self-made custom files that add to the experience. Due to limited storage, security and a number of other reasons, direct asset streaming from an unknown source is not at all recommended. However, webAO will be considering how to allow users to be able to see these custom files akin to client users. Likely in the form of the webAO downloader as a customs file manager for your device.

- Client Parity and MasterServer changes

Web will be updated to have as much parity as possible with the client featureset, and will include some QoL changes to the server list in regards to server tags, notices and area preview. There are things web can do better than client and client can do better on web, we apologize for any features that are difficult on one as opposed to the other and hope for your understanding on these limitations as we work to better them. 

**What is "AOS"?**

AOS is short hand for Attorney Online CHAOS. This is a more expiremental and less strict version of Attorney Online's Master repositories aimed at allowing the progression of features and additions that may cause breaking changes or cause large incompatability. Until a cycle is complete and then it may overtake master when enough time has passed and the benefits worthwhile. Then another expiremental version will arise and the cycle continues.

DClient or "SpriteChat" is the current WIP project name of the improved base client. It is a collection of feedback and suggestions given through the feedback forum, server chats, socials, or otherwise. It has been worked on for nearly a year. Some structural and internal changes need to be done to handle the new capabilities of the client, and not all features will come out of the box ready for production. See the full scope in the [Upcoming Updates](2027-1-1-Upcoming-Updates.md) post.

The AO2 software has seen continous usage throughout the years and continues to be updated, in this time, many features and additions have been considered, however, many of them fell short due to scope, time or lack of correlation to the main activity of most servers' casing experience. A number of users believe this is sufficient and that the client need not add anything more, only improve its performance.

These contributions were made nonetheless, there are many branchs, forks and custom software that users have taken time to offer to the community to fill a niche that the base client otherwise does not. From catering to other game franchises' specific mechanics, to broad features aimed at allowing event hosts an easier time in accomplishing a desired effect. This is a natural progression of open source software. As time goes on, people will look towards fresh and new experiences and giving these aspects due consideration is vital to the continued health of a community.

The AO2 client is a software designed for the engagement of roleplaying. Allowing users to create their own experiences and tell stories to share with others. The primary activity of Attorney Online is Ace-Attorney Roleplay via obtainable assets, "Casing", "investigation", "Testimony", "Contradictions" and "Interrogations" and other aspects of mystery visual novel media have been the core of the place for a long time.

There was never a limit on what the software could accomplish. Nor should there ever be any barrier between "base" activites and "custom". There has existed for a long time a "Non-Vanilla" channel in the official discord for this explicit purpose -- the community is not a fractured place defined by the game it most commonly serves, but the "AO Community" is welcome to all those who roleplay and create, participate in, or even just spectate experiences by users for other users.

There is a significant amount of overlap between many mystery novels and for this reason and more, users have taken it upon themselves to provide a place for players to find them. This is due to ambitions for an improved experience, frustration over the inability to find those experiences and a wonder if they will ever be catered to. This is done at the expense of their time, cutting themsleves off from others who could have potentially engaged in these activies and rendering a thinly vieled sense of detachment towards users not sharing the same spaces. 

This is not intended or accepted behavior and while every user is entitled to their own opinions and is welcomed to enjoy all that which AO or its public customs offer, they may not actively hinder the experience of others. Nor should community server owners be tasked with a sacrifice to enjoy their time, nor may developers be made uncomfortable for serving one or the other contribution that does not align with a particular popular activity.

These are natural and understandable issues that should be tackled by the community as a collective, many users already participate and help grow various communities. We extend our thanks to those who have been receptive and engaged with an open-mind even to activties they themseleves may not have intially found interesting. But participate with good faith and commit to creating an experience for themselves and those involved for the sake of having fun. That is what the place is for.

A number of these works will be show cased and discussed. Contact was made with many of these creators and a number of them have given their permission and well wishes to see this project through to whatever extent. Creators may show off their work, big or small, events will be hosted that will be announced in the non-vanilla section. Any and all users are welcome to host any and all activites inline with the base rules and ms-guidelines. Furthermore, these works will be displayed on the main socials of attorney online in dedicated locations for those wishing to find a specific activity and the resources to craft their own.

These works were made for a reason; because they (hopefully) make something more fun. We extend our thanks once more to those willing to expend their time and effort for contribution and all credit will be provided accordingly with respect to the contribution and code of conduct documents.

This is given with the understanding that the main goal is to upgrade the existing software, provide a base client worthy of the many cases, roleplays, gamemodes, or otherwise various events that users wish to create. Currently, changes include:

 - Smooth Reconnection: Clients no longer disconnect entierly and instead attempt to reconnect when a disconnection occurs. The user is returned to the same area as the same character they were and sent logs (upto 5 minutes) that they missed during this time. This can be toggled to be done manually or automatically.

 - Users are now "Users": Users are no longer tied to a character slot, instead, they are defined as a user. This means users no longer "Take up" other user's characters in an area, and "mute" and other effects now apply to that user's instance, irrespective of what character or where, and persist through relogging. A user who presses a server's name no longer instanttly sends their data or count towards the player count nor holds up other users until authentication is passed.
 
 - Seamless custom swapping: The /switch command may now be used to switch into custom characters without the need for "ini swapping". Simply /switch into any viable character folder. Servers can now link their content to a collection, allowing them to add or remove served content without the need for a restart, users choose whatever content they want.

 - Advanced Auth: Server operators may enforce "Advanced auth" which allows them to have new users join via OAuth2, optionally chosen by the operators. From using discord, gmail, steam.. Or if that is not desired; key-file, password or "Cookie" - the IPID system. 
 
   - Servers may choose in their config to opt-in to the master server's authentication system if they do not want to setup their own, this data is replicated on the server in case of an outage, so users may continue to login until the master server returns to sync back. Users logged in via the main MS screen can login to any opted-in server automatically.

   - OAuth2 offers many advantages over regular connections in the form of registration and persistance of roles, this data is per-server only and follows RFC-9700 practices. However, regardless of anything, **this is still sensitive data and should never be provided to an untrusted source**. Ensure that any server you're joining can be trusted. **The AO Team will never ask for your ID or Token. Never give your token to anyone**. Community server owners may emergency dump data if need be, forcing all users to reset.

 - Collections: One-click download, Akin to "Steam workshop", users will be able to browse and select individual characters, or entire collections that include layouts, audio, characters, effects.. etc. Users may upload their works and they will be reviewed before being made public with appropriate tags for searches. Please exercise caution and due dillgence even when browsing supposedly trusted works.

 - Theme Re-design: Themes will be redesigned to be more modular and allow the creation of more dynamic themes. Currently, the specifications allow users to use the qt-designer to hot-reload UI files. As well as "script" events (such as clicking an image and causing an audio cue of "Objection!" to play locally, causing a still image to animate, etc..). However, this rework will take a significant amount of time.

 - Masterlist: Changed to allow server operators to include "Tags" and "Notices" for their servers. Listing main activites as tags (i.e Ace attorney), or other information via the notice, such as their rules or important information when a user first clicks on the server listing.

 - "Master chat": Will return as a means to chat between all opted-in servers. The exacts are still being worked out, currently it will contain 3 parts: "Main", "Activities" and "MOTD". Main is a chat window for all opt-in server owners to allow chatting between all serveers, activites is for announcing activities, and MOTD shows the most recent announcement, alongside any notices. A small indicator will pop up if theres a new message in any tab not being viewed.

 - Singleplayer and Interactive Replay: Users can now grab cases made by other people (Or scripted replays in general) to play as a singleplayer experience. Primairly supports mystery novel investigations with point-and-click and light lua scripting. The client now also records real-time replays that can be viewed after any instance ends. With a log that allows users to jump to any point. Singleplayer can be opened at any time to also preview or test content, via /multiclient singleplayer.

 ..and more.

As some events will include community-ran servers, the AO Team will extend support to these creators for the time. Any and all users found intentionally disrupting activites, or not being inline with the base rules or ms-guidelines in anyway will be publicly or privately reprimanded. Please proceed in a civil manner with respect to people's time and the understanding of the general mannerisms of being in an online public space.

We hope that by taking these steps, it is made clear that the community as a whole is what this place offers and no user should ever feel compelled against contribution for any reason of detachment, lack of viability to the broader community, worry over negative stigma towards a group or individual and not advert on MS because of it.. Etc. The social experience and enjoyment of an activity are what AO is for. Not all ideas are good ideas, some actions lead to consequences, and users will choose to do what they wish. Acknowledging the rules and hopefully with good intentions. You may contact the AO Team via github, discord tickets or directly for any questions or reports.


### Contribution

**How do I contribuite**?

If you wish to contribuite to the AO github, but do not know how or what to contribuite. Please take a look at the [Contributing](https://github.com/AttorneyOnline/.github/blob/main/CONTRIBUTING.md) and [Code of Conduct](https://github.com/AttorneyOnline/.github/blob/main/CODE_OF_CONDUCT.md) documents.

Briefly, the idea will be discussed, it will be decided if the idea should go to the master client, or is better suited for AOS instead. The contributor provides a pull request and it is then reviewed. The work is then either complete, or drafted until it is. Any contributions must be in a PR and then reviewed by a maintainer or assigned individual.

Once read, you may ask the AO Team to be assigned an issue/task if you dont have one in mind, or pick one for yourself. Support will be provided from start to finish and other people may be assigned to help with the task if required.

Previously, developers would have to search and contact tech support or maintainers directly to get the proper tools to build the client, and it wasn't a nice process. Now, there exists a setup script, "Configure". Which will grab all that is needed to build and run the client smoothly when the github is cloned. (By @Omnitroid)

**What do the roles mean?**

Roles have been adjusted. They are:

 Contributor: Given for any contribution to the Github.

 Active Contributor: Given for more than one contribution to the Github in the span of a month. Retained for 2 months.

 Dev: Given for applying on the forum or directly and atleast one contribution to the Github. Developers are assigned tasks, or otherwise self-assign themselves a time period to commit to the development of AO as a whole. Retained for 3 months or until otherwise requested.

 Content: Given for any contribution to the base pack or full pack content. Vanilla or AOS collections.

 Active Content: Given for more than one contribution to the base pack or full pack content in the span of a month. Vanilla or AOS collections. Retained for 2 months.

 Tech Support: This role used to be given manually, but can now simply be chosen via the channels and roles. Users may ping this role to recieve help about software issues. Users can pick up this role if they are willing to help, with respect to the channel rules.

Any and all contributions are welcome. Even if an idea isn't fully realized, feedback and suggestions can help move development forward with respect to people's time and ability.

# Content

With the change for posts, the distribution of content will be changed. Users may now see a "Staging server" in their favorites by default. Content will be updated monthly there for testing and discussion in #content-talk. 3D content is handled very differently than 2D when it comes to file optimization and quality, and so packs for these characters and backgrounds will be added in a staggered manner into staging and then into master when reviewed each month.

### Base and Full Pack

Base pack refers to the light-weight vanilla pack designed for use on the vanilla server. Mainly featuring 2D sprites.

Full pack refers to the pack designed for use on the AOS server, and will feature various combined collections as one big collection.

Thanks to the work of the users on the content team, as well as others outside of it, the following will be changed:

 - AAI/AAI2 will become part of "base pack".

 - The mounted "effects" pack will persist through future updates and be part of base.

 - Various backgrounds will be added to "base pack" and all relevant backgrounds will be added to "Full Pack".

 - 3D characters (DD, SOJ, PLvsPW, TGAA1/2, etc..) will be provided. There are currently considerations that allow the real rendering of 3D assets, however, it is very experimental. Until then, the characters will be provided as sprites as mountable folders as a part of "Full pack". Pending any changes in regards to one-click collections.

If you'd like to contribuite towards content, please use the [Feedback Forum](https://goo.gl/forms/Tcq69sx2QybKwwau2). The trial content role will be assigned and a task will be given, alongside access to the guidelines and general practices. Upon completion, it will be credited accordingly in the sheet every update.

### Collections
As of AOS, Content is to be provided via "Collections". These will be content packs made by the community or curated for various types of activities. These collections will allow a one-click install, allow users to check which files they might be missing and what files differ from the original state in which they were first obtained due to customizations, and allow single player cases to link directly to them to experience them without issue.

# Community

### Events

Events will be displayed both on the discord events channel and on the website. On-going events will feature activities ranging from themed roleplay or casing to art/content creation. Prizes will be included in some events ranging from roles, to tags on the collections screen to gifts.

Some events will be community-ran. And events will usually take place over a month or two. Barring any special events, these events will be re-ran if no on-going event for the month exists. Multiple events may run at once.

Currently upcoming are:

- Investigations (AAI) style case theme. A case that has the investigator go through a crime-scene or related to find evidence, confront witnesses and gather testimony to discover the true perpetrator. 
    - After the case-making period, a hosting period for all submitted cases will begin. A case's score will be determined by public vote, adherance to ace-attorney investigations style gameplay and general cool confrontations, story, etc.. regardless of if a case is completed (but a completed and hosted case helps!).
    - Regardless of result, submitted cases will recieve a custom tag on the collection cases screen, and top 3 voted will recieve an additional tag.

- Layout content creation. Highest voted will become part of the initial AOS collection.
    - A layout creation tutorial will be provided alongside template files.

### Guidelines

Please find below the updated ms-guidelines. These changes are **not** final and **do not** begin the compliance period. That will start sometime around the post for the february update to give time for discussion, this post is meant to help those unsure at this time.

    All servers on the Master Server List are run by the community. Any user can host any server on any software. Please exercise caution and due diligence with anything online.

    Each server owner is responsible for their own server. Attorney Online only allows listing and owners are expected to operate their own server (Rules, Content, moderation, events..) appropriatley while following a set of basic guidelines to the best of their ability.

    1. The server owner (or chosen operator) must have atleast one way to be directly contacted by maintainers. Such as:
        1. A Social media account. (Ex. Discord handle that is not blocking message requests).
        2. A working email address.

    2. If the server allows languages other than English, it must be marked in your server listing's name with the language brackets or tags (Ex. My First Server\[EN\]\[DE\]\[RU\] for English/German/Russian).
        1. Any server without a language marker is assumed by default as English only.

    3. All server content, rules, and essential information must be shown in an acessible location to a first-time user without any external tools.
        1. The server listing's description is the primary method of communicating information, Content, custom software and rules may be put there directly or linked to (Ex. via a google document). Linking to a collection if the server supports them also works.

        2. The user must NOT be forced through any required sign ups, or any excessive steps (i.e URL shortners/gates). Unsolicited advertising, spam will be grounds for delisting.

        3. If the server requires verification from the users, Discord/Google/GitHub/Steam authentication (oauth2) or minimal playtime, Make sure to sufficiently communicate it to the user from within the program itself and mention it in the server listing's description.

    4. Your server must be atleast joinable by the latest supported version of the Master Attorney Online client and users must be able to use its basic features.  
        1. Basic features include: Out-Of-Character / In-Character chatting capability, area movement capability, seeing characters, backgrounds and hearing audio by obtaining assets.

        2. The Attorney Online Team will provide announcements and a two months notice of any breaking changes that would result in your server being incompatible, as well as information and guidance on how to make it compatible.

        3. If the alotted time passes and your server still remains incompatible, owners may be directly contacted and provided more time, given an effort is being made. Further assistance may be provided if the software is open source (Which is highly recommended).

        4. Servers will be given a tag that indicates their current support for the base client.

    5. Breaking software licenses will be grounds for your server being delisted. 
        1. [AO2 Client](https://github.com/AttorneyOnline/AO2-Client) is currently GPL3, the [Server](https://github.com/AttorneyOnline/akashi) and [WebAO](https://github.com/AttorneyOnline/webAO) are AGPLv3.

        2. Modified code of AGPLv3-licensed software requires you to link to the source code in your server listing's description.

        3. Under the GPL3 and AGPL3 licenses any user is allowed to fork, modify and share the software.

    6. By publicly advertizing, the server agrees to adhere to the following:
        1. Any and all laws and regulations applicable to the server's jurisdiction, including but not limited to data protection and children's privacy laws.

        2. Never share personally identifiable information. Personally Identifiable Information includes any information, such as first or last names, postal addresses, locations, IP addresses, credentials, documents, or information that may be used to identify an individual.
            1. IP addresses, Hardware IDs must be given a different marker and sufficiently anonymized. (Such as using IPIDs as identifiers).
            
            2. The server owner must disclose if someone other than themselves has access to this information in a direct or indirect manner, via the server listing description or server rules.

        3. All messages sent are not confidential and may be subject to retention for an indefinite period of time unless otherwise specified by the owner.

        4. No content is intended to be construed as medical or legal advice. Seek a professional.

        5. The information sent to the server listing from your server must be accurate. If the server sends information (i.e Player count), intentionally exploiting or spoofing the count will be grounds for delisting.
            1. Unintentionally incorrect information due to publicly known bugs or issues is permissable with the understanding that it will be fixed in the future.

    7. The server must disclose its rules in a clear manner, providing details where appropriate and enforce it. Owners are encouraged to operate their server and events on their own terms and try to provide a decent experience for users.
        1. Issues and concerns should be raised to the server owner or the relevant moderators in some way that is accessible to the user (i.e ModCall), Owners may contact the Attorney Online Team for any inquries.

        2. Misuse will lead to immediate punishment. Server List maintainers may take any and all necessary action, including deranking, delisting, or full bans based on the severity of an infraction. Including but not limited to: 
            1. Any and all forms of distribution of malicious content/software (Viruses, Key logging, etc..) will lead to a ban.

            2. Any and all forms of Doxxing, targetted harrasment campaigns and Raiding will lead to a ban.

            3. The server must disclose their minimum age requirement clearly in its rules, as well as the notice or server description.
                1. If not provided, it is by default assumed 16 or above.

                1. Cases, Roleplays, game modes or otherwise any activity that includes the usage of sensitive topics must provide a clearly visible disclaimer about the topics undertaken and are expected to approach them with care and with the understanding of the risks involved. An activity is no excuse for inappropriate behavior or harm of others.

                2. Any all forms of NSFW, Slurs and illegal content are not allowed. The server may not publicly or privatley provide this content or link to anywhere that does. Endangering or intentionally harming users will be met with punishment.

        3.  The Server List is a privilege, not a right, and interruption, degradation, or cessation of services may occur at any time and for any reason.

These guidelines will be placed in the "How to server" section of the website. And will be accordingly updated in socials. There will be a 2 month compliance period for all owners and additional time given if for whatever reason there is an issue pertaining to it and an effort is being made.


**Why MS-Guidelines?**

It is not lost on us that some of the guidelines provide a difficult descision for some as some people found this place at a young age and enjoyed the chaos that often ensured, or gotten used to a particular way of communication that is frowned upon by others, however, the damage that can be caused from lack of care demands at the very least to provide a clear ruleset. This is an online social space, and it comes with all the benefits and negatives of any other.

Attorney Online has always been recommended only to users 16 years or above. This was penned over 5 years ago in the [privacy policy](https://servers.aceattorneyonline.com/privacy). Users have since then moved to 18 or more in various community servers.

It is important to understand that this ruleset only applies to servers adverting to the masterlist and the AO Team has no intention of overstepping the bounds of freedom we provided for the users' experience.

Users will not need to provide any publically identifiable information, the "Notice" will pop up to any first-time user of a community server that isn't using the default guideline and should inform them. By accepting, they provide the confirmation and proceed with that understanding. Server operators who confirm someone is breaking the rules are to take action as they see fit.

These guidelines aim to help. By adverting, the AO Team will enforce these rules and will inform of any changes, updates or otherwise. Operators will be made aware of any and all issues should they arise and given due consideration and time to reach a resolution.  There is no need to assume, If your server wishes to provide anything that looks like it could be against the guidelines, please message the staff if you want to make sure.

**My server uses custom software, but it doesn't support the base client's minimum features.**

There are no expectations for any server software to turn compliant overnight. As mentioned in the development section, these are usually made with the intention of additional features that a base client cannot use. 

The AO Team will be providing general guidance on how to make the appropriate changes to ensure atleast basic features are useable and consideration for any strain that compatability causes on the custom software will be in mind. 

No server will be affected by this rule without notice unless otherwise specified. With respect to the time and ability of the server operator, additonal time may be given and further specifications will be provided. The changes to the base client will hope to make this process easier in the future. A client that does not support the base client minimum feature set and instead caters to something different but still wishes to advertize should contact staff first.


# Internal Changes

Earlier this month there were a number of proposed changes. This was quite sudden and we would like to apologize for any confusion caused throughout that period. Internal changes are still on-going.

A number of these proposed changes were sensible and driven to try and reach a positive outcome.  

Unfortunately, a number of other choices were not exactly executed with proper time and consideration. Over the course of a few days, these were discussed.

We would like to state very clearly that all of this was done in a rather amicable manner. There was clear intent shown to try and improve aspects with regards to guidelines, development and much more. The community's support during this time was very much appreciated, alongside help in pointing out any further issues even now after those days concluded. In only a few short hours, a large number of community members came to us asking to rectify the situation.

We understand that we have been asked for our point of view on the matter many times. In short, it understandably did not go over all too well and it was made clear that there are better approaches.

However, this does not give anyone any credit to disrespect any of the parties involved. There was real fault present from our side and others, and it helps to move forward with that understanding. This goes for all parties and everyone attempted in good faith to do what they could.

Seriously, it was always about having a fun time casing and roleplaying here, and people take time to try and improve that experience, sometimes in different ways. Nothing more. For any who had misplaced intentions and willingly went out of their way to cause trouble or incite a scene, regardless of what their desired outcome was, intentionally spreading toxicity will not be tolerated.

Crystal Warrior has announced a detachment from Attorney Online. Their server and project, Killing Fever Online, no longer lists as per their own wishes. They have done a significant amount of work both for Master (2.8-2.10.0) as well as continued to work on projects such as Killing Fever Online and also had a hand in the recent changes. We wish to thank them for all of what they have contribuited thus far and we hope for their continued propserity in whatever it is they choose to do. Their earlier post has been removed, instead, it can be viewed directly on their new website [Killing Fever Online](https://www.killingfeveronline.com/).

Featuring elements such as:
 - A [Character maker](https://github.com/Killing-Fever-Online/KFO-CharMaker/releases) for AO-based characters that may help with the content creation process.
 - "Demo scripting". A visual scripting interface for the server's demo scripting using Blockly. Allowing RP automation with a better visual reference rather than having to dive into documentation.
 - A [Log Reader](https://github.com/Killing-Fever-Online/AO2-LogReader) which allows easier tracking of movement for roleplays and has seen use in roleplays.
 - Server-defined commands.

..And more, viewable on the [KFO-Github](https://github.com/Killing-Fever-Online). Support their works there.

Internal changes are still on-going, we hope to be done with them in the near future. Development will continue and we plan to take it in a good direction with the aid of contributors and the community at large.

Please look forward to all that will be brought in future announcements and enjoy your time on AO.

![Alt text](https://aceattorneyonline.com/img/logo-new.svg)