---
layout: post
title: "Upcoming Updates"
author: "Wiso"
---

List of updates planned for the future.

Find below the table of contents, which will detail information about each feature and FAQ regarding it. 

This post will be updated with relevant screenshots and videos throughout updates, and the monthly posts will reference it should there be any changes.

# Table of contents

[AOS](#aos)

- [AOS Pack](#aos-pack)
- [Codebase](#codebase)
- [Beta testing](#beta-testing)

[Collections](#collections)

[Singleplayer](#singleplayer)

[Groups and Dynamic Areas](#groups-and-dynamic-areas)

- [Groups](#groups)

- [Examine Mode](#examine-mode)

- [Dynamic Areas](#dynamic-areas)

[Evidence and Inventories](#evidence-and-inventories)

[Cases](#cases)

- [Multiplayer Cases](#aos-pack)
- [Singleplayer Cases](#codebase)

[Authentication](#authentication)

[Replays](#replays)

[Scripting](#scripting)

[Layouts](#layouts)

[Masterserver](#masterserver)

[Feature set and cycle Limits](#feature-set-and-cycle-limits)

- [Feature Set](#feature-set)
- [Other Ideas](#other-ideas)

[Contribution and Acknowledgements](#contribution-and-acknowledgements)

- [Credits](#credits)

## AOS

Short for Attorney Online Chaos. The beta client.

AOS (Or DClient, Spritechat..) is a take on the various feedback and suggestions recieved over the years. Ranging from QoL to major overhauls to the asset and authentication system. AOS primairly aims to expand the capabilities of AO in each relevant direction. Improving the base client and the experience to be able to handle more types of creative roleplays and address long-standing issues.


### Codebase

AOS was based on akashi and 2.11. However, there's a lot of issues that concern the AO codebase that needed addressing and clean up if the feature set is to be prepared for. 

From giant files like courtroom.cpp or needing to change 3 different files to re-order an alert message, contributions to the code base did not follow any enforced standard outside of clang, there are those who have attempted to do so as is, and suffered the consequences of being burdened by old, hard to understand design choices, the inability to communicate with the original contributors, being held back by legacy or compatability issues and so on. For these reasons and more, the codebase has been restructured for AOS.

AOS will be accompaigned by a wiki that explains what each individual group of files is for, and what the intended design principle behind a given feature was. Along side the contribution.md and code of conduct, following these will hopefully make the development process a smoother experience for both contributor and reviewer. Some of these choices are purely subjective, and some are tied to "best practices", these should not be seen as mandatory. Discussion on codebase health and the limits of scope for AOS are welcome.

The project remains open source with the usual licenses. Anyone is free to fork, modify or share the software as they please. The wiki will also contain specifications in regards to users who wish to handle AOS clients and support them on their own custom software, be that with accommodating the actual features or just a notice of lack of support.

If you wish to contribute to AOS' development, the code will be up on the [Attorney Online Chaos github](https://github.com/AttorneyOnline-Chaos). * The full codebase will be up after clean up.

### AOS Pack

For content creation and server hosting, AOS mainly utilizes "Collections". Sprites can be edited from inside the client and the associated char.json is generated automatically as each sprite is edited and resources are provided.

The AOS Pack will include all relevant ace attorney content, 2D, PWT/AJT 2DHD and 3D. At this time, as QT6 remains what AO uses, 3D real time rendering is a goal for the future, but it is unclear how that would fit alongside 2D content and what effect it would have. 3D sprites will remain as regular sprites for this pack.

The AOS Pack will be released as a collection. A collection acts similarly to "mounted folders", but has a linked ID that allows it to be updated, and for update notices to be sent out to each person who downloads it. Collections and their data can be linked to a server, effectively meaning server content can be a number of collections that can each be individually updated.

### Beta-testing

AOS will slowly be distributed as time goes on as a beta-test. Currently slated for the end of each month to begin a beta-testing period and end the last one.

Follow development on the blog or via the AOS role on discord in the #development channel. The distributions will occur on the website, as well as via the launcher in AOS Mode. We hope to gather feedback and refine each step as development continues.

If a beta-test is announced, head to the launcher, **ensure you are in an empty folder** and in settings, turn on AOS mode.

<p align="center">
  <img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588229586045505616/image.png?ex=6b37d191&is=6b368011&hm=baa8bf136b8d7301e58766a9722ea63e7e6d50b017fdd42968d2fd2ec2bc04b4&"  width="400">
</p>

## Collections

Collections are packs that users can one-click download into their program. Every collection has an author, contributors and versions. These collections can be browsed and updated in-client at any time, and will inform the user if they have made any local modifications to them that is not present from the source.

If a new version of a collection a user has installed is published, they will be given a notice the next time they visit the collections tab. Or otherwise the next time they join a server if that server's content is linked to an existing collection.

Users may submit their own collections to the collections server, which allows other users to browse and grab whatever they're looking for. Each collection comes with a title and tag that can be searched. A user may delegate others as collection contributors, allowing them to edit the collection's contents at any time.

All first-time submissions go through a review period, certain files are disallowed in a collection and a guide for how to submit collections will be present in the tab.

Collections contain mainly the following assets:
- Characters
- Backgrounds
- Layouts (Previously Themes)
- Sounds (General, Tracks)
- Fonts
- Cases
- Areas
- Scripts
- A collection.json
- A thumbnail image

Collections will be loaded in the order the user has them on their local collections tab. From top to bottom in terms of priority. If a collection has an overlapping or conflicting file, it will warn the user. Servers who've tied their content to a collection will cause the client to use the specific file content that the linked collection version has, regardless of if a similarly named file exists.

## Singleplayer

Users can now enter an emulated singleplayer server. For the purposes of previewing content, messages, and so on, users can either enter singleplayer from the main lobby screen or bring it up while inside a server with the client command /mc sp.

The singleplayer "server"'s config can be viewed inside the singleplayer folder. It functions almost one-to-one to a real server's config excluding moderation.

Singleplayer can be used for playing singleplayer cases as well.

## Groups-and-Dynamic-Areas

## Groups
Groups are "parties" that a user can make or be invited into. Every group has a group leader and a group leader can have assign other leaders if they choose. Users can "follow" the group leader whenever they move from one area to another, as well as pair with upto 9 other people other than the user. The user will stay in a group even if they disconnect if they are registered on the server, until they leave manually or if the group leader / server host sets an automatic time out on groups. A group will disband if it has no online members left, unless it is given persistance via a server owner.

<p align="center">
  <img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588264926361944174/image.png?ex=6b37f27a&is=6b36a0fa&hm=0cbe03fadcb4b40d40a014fda566fa36c68fcf889107fdcb51d48a00f1d8ea72&" width="400">
</p>

## Examine-Mode

Users may go into "Examine" mode in singleplayer cases or multiplayer, in which case they may click on background interaction points. Clicking on these points provides dialogue or gives evidence a certain number of times or runs a custom script. This data can be pre-set up for a case/roleplay via the interaction point editor, or the case editor for singleplayer.

<p align="center">
  <img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588270131623231629/image.png?ex=6b37f754&is=6b36a5d4&hm=8c20d515ab101f05d1c8fea111929053edb77337a0827f2dac81f612d4e9196d&" width="400">
</p>

A user in examine mode can "ping" anywhere that will show to everyone in their group. This can be used if the case has no pre-set interaction points or is otherise improvized or to just point something out.

<p align="center">
  <img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588267812915249172/image.png?ex=6b37f52b&is=6b36a3ab&hm=7ed96b06cf21ad7eacdb14e01679b4165cd8e1767d952d6390bf39d141e739ae&" width="400">
</p>

## Dynamic-Areas

Users can now create an area from an existing one, such as from a courtroom, these areas may be used to make an additional courtroom/game room when all are filled.

Users in a group may, with role-permission, also create their own areas for the purposes of a roleplay. This area will stay until the group disbands, the number of areas a group can create is based on the server owner's config or explicit role-permissions via scripting. This is useful for a set of areas for a large roleplay, such as an investigation or other types and so on. The visibility of these areas by default are private to the members of the group, but a group leader can make them public if they have role-permission to do so. Server staff can always see any type of area.

Areas can be "connected", to allow or disallow entry from one area to any other explicitly, this is settable during the area creation or viewable from an area management sub-window, these types of areas can be saved and loaded at any time and are stored in the areas folder. Areas can have attached scripts for any custom roleplay elements.

## Evidence-and-Inventories

The evidence menu has been split into three elements.

- Global Evidence and Global Profiles (such as the current area)
- Group evidence/profiles (Based on the current group) 
- Personal Inventory

When a user is inside an area that has group-evidence setup by the CM (or the user's current group just has shared evidence), they can toggle between seeing global evidence and group-specific evidence. Such as defense-only evidence for the defense group or witness-only evidence for surprise evidence reveals.

A user may have a personal inventory on a given server, which can include flavor items for roleplay. A CM can allow or disallow the presentation of private inventory items, it is off by default.

Users may load an inventory, and transfer an item to group evidence. Any evidence presented in the area shows up in global evidence.

## Cases

There are two types of cases currently supported. Multiplayer cases and Singleplayer cases.


### Multiplayer Cases

Multiplayer cases involve the following elements:
- Cast Sheet
- Evidence and Profiles
- Testimonies

A saved MP case can have its testimonies, evidence and profiles loaded into an area where the user has permissions to (CM), alongside a saved cast sheet. The cast sheet itself can be customized.

Some evidence/profiles can be CM-only, or made defense/prosecution/witness etc only until it is presented. This is based on the players in a given "group". By default, a defense/prosecutor/witness group is created when a case is loaded, but this can be changed in the case's options.

Testimonies can be loaded at once or invidiually, and interacted with via a seperate panel. This testimony will display its content inclusive of any text color, size, emote etc changes.

<p align="center">
  <img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588279536376741908/image.png?ex=6b380016&is=6b36ae96&hm=4e72bf5baa3cf9cc2678ca9ffac429c3c7ef7a081f9459758916cc308f04622a&" width="400">
</p>

It is possible to edit any of the statements on the fly, add, remove and scroll through them. Only a CM can testify, edit and so on, and only a CM or those in the "Witness" group will have their messages recorded when the testify button is pressed and testimony is being recorded.

When a testimony is loaded, select it from the dropdown and hit "play", doing so will play the testimony as if it was being recorded for the first time, white text instead of green and so on.

These cases can be submitted to the collections server, alongside their evidence and testimonies. Items that are considered CM-only in a case can be viewed by requesting to view them while browsing a case, doing so registers that logged in user as someone who has seen the CM "doc", the case author and staff can view that list.

### Singleplayer Cases

Users may now obtain singleplayer cases in the collection's cases tab. This can be an actual ace-attorney style case or simply a stylized interactive experience. Cases function on the flow of "Interaction points", where a user will see a visual-novel style scene and then be prompted, either to talk, examine, move, present, etc.. In whatever style UI the case bundles or linked collection.

A case can be made in the singleplayer case editor, and published to the collections server for review. Users can then download this case and play it for themselves. A list of available cases and their tags can be browsed at any time.

## Authentication

Connecting users are now assigned an ID. This is done with Oauth2, and a server maybe joined via discord, steam or gmail. Or, if socials are not an option, the server owner can allow key-file authentication. The server owner can otherwise set the badge to "Cookie" which runs the standard IPID system if they want "Guest" connections. This data is stored in the user's "user_tokens".

<p align="center">
  <img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588245746954543104/image.png?ex=6b37e09e&is=6b368f1e&hm=1c0d009997ae00d2f3da36b10c9024a8cec7ff13f5b8dbc5cdea5c2847e87f0f&"  width="400">
</p>

A user is not registered and the connection does not add to the player count or similar behavior anymore until authentication is complete. Roles given to users are persistant, actions such as muting or so on will stay even if the user re-joins. The various "badges" have configable settings, such as only allowing discord users of a certain age, disallowing vac-banned steam accounts, etc.

A user's own ID can be viewed at any time by doing /ID. This identifies them and allows server owners to give users persistant roles, without the need to run a command (i.e /login) everytime they join. These roles can be read for the purposes of running scripts and commands, entering areas and more. These roles can be given for a limited amount of time, or until a flag is triggered. For example, setting /advert's script can set a flag to remove a user's ability to advert again until they have a sufficent count, causing them to be able ping the social only once.

Any server owner may adjust their config to opt-in to the identity service the collections server runs. Effectively allowing a user in opt-ed in servers to have the same ID across them. This has no effect on their roles or mutes/bans etc.

**Never give your token to anyone. There will never be a reason to ask for it**.

If any issues arise, owners can run /dump which will force all users (including their own registration) to be reset and need to re-login. Users stay logged in by default for a month using whatever badge and do not need to sign in again until then.

## Replays

The client now attempts to replay files in a real-time manner, these replays have "Seeking" -- which allows them to be traversed as if they were a video. The replay has a log that allows users to jump to a specific line or point in the replay as they wish.

It is possible to save and have a replay from a singleplayer server be used in a multiplayer server, allowing users to play "Scenes" automatically. This can only be done if the user has sufficent role permissions.

## Scripting

Scripting allows server owners to run commands that can be refreshed at any time. These commands read a selected list of attributes, primarily allowing the interaction with users, areas and evidence/inventories.

The scripting system currently uses LUA. Any server software that supports this script and adds it to their config will allow users of the server to use it. This means that a given server can make their own custom commands without rebuilding the server, and this script can be shared to others for their own server to use without modifications on their side outside of role setup as well.

For singleplayer cases, scripts allow more indepth interactions. Case creators may make scenes where a user only recieves special dialogue after they have done actions in a particular order within a certain amount of time. The case editor has templates for ease of access for common use-cases like this, but users may choose to go further if they desire. Note that published singleplayer cases may not contain custom scripts without explicit permission.

## Layouts

Layouts are an attempt at addressing the issues that currently pertain to "Themes". With layouts, a user can hot reload any part of their client's UI simply by saving their .ui files present in their base/UI folder. This includes the lobby, courtroom, various sub-windows, and so on.

The layouts are made via the qt designer. It allows editing ui files directly with drag-and-drop elements.

 <p align="center">
  <img src="https://media.discordapp.net/attachments/1588229020892405892/1588272986195099821/image.png?ex=6b37f9fc&is=6b36a87c&hm=f3066730c7c83e39b831507949808f9c467d91203c22943c8c8316c3042868fd&format=webp&quality=lossless" width="400">
</p>

These various elements have attribuites which can be edited, allowing the import and use of custom resources as well.

 <p align="center">
  <img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588272485856452608/image.png?ex=6b37f985&is=6b36a805&hm=7319d206b0a4bf4837a5fca3bb8359c1425b2f77aeebf598452e80d2405054d6&" width="400">
</p>

These custom "resources" can have states applied to them, such as getting grey-scaled when off, changing when hovered, etc..

 <p align="center">
  <img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588272514776437017/image.png?ex=6b37f98c&is=6b36a80c&hm=7af6273ded513e27d4c2c4a2bea0148995e9e579d8602ce9cb720d91ddfea3bb&" width="400">
</p>

The benefits of UI in this way are:

- Hot-reloadable

The moment a .ui file is saved, the changes are done. No restart of the client or reload is needed, simply close and re-open the window if it is already open.

- Previewable on a drag and drop editor

Editing any part is simple, click on what you'd like to change, and change the text, the image and so on, or add your own. This can be done even while the client is open.

- Natively given by QT

The QT editor is part of the QT Creator kit, it can be downloaded standalone and its files can be shared to any other user, or uploaded as a layout collection.

- Supports most designs

Via the widgets, it is possible to even include 3D elements in a ui file, or play various effects on-click, on-hover, etc.. For creative designs.

- Avoids theme issues

It is no longer required to reload the entire client's theme for a change, and there is no X/Y position guessing. It is possible to manually put the X/Y attribuites of an element in the designer if that is desired. 

The resources that a UI uses can be viewed at any time and are re-useable, there is no need to duplicate certain theme elements across multiple files.

<p align="center">
  <img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588275831359406271/image.png?ex=6b37fca2&is=6b36ab22&hm=3a14e1180488eb3a1c6a1527c9fef3e94ef43b0b261d1e5addaca95cd1aaef7b&" width="400">
</p>

The cons of UI in this way are:

- Requires the QT Designer

The QT designer is not a very popular tool, and despite its capabilities, there are tools such as QML that can also do this with more "Modern" capabilites in mind. The designer itself also requires a free qt-account and is approx. 3 gigs.

- Forces theme migration

Many themes would have to migrate and be re-made in this style. And maintainence for theme creators will be slightly higher, even if the process in a vaccum is easier.

The current layout system is still being considered, but this approach seems the simplest as yet.

## Masterserver

The masterserver for AOS is "beta masterserver", this mainly supports the additional features of AOS, as well as enables ones such as masterchat via identity.

The regular masterserver will remain available and will be updated to allow server tags and server notices in the future, and servers will display their player count without needing to click on it. Server owners will be guided on how to make their custom server software support these changes, if any.

The beta masterserver will be used for AOS beta-testing and the main master server will be used for events until futher notice.

Official vanilla will be connected to via a button post AOS beta. Its pinned slot will be taken by whatever event server is currently on-going. If there are no on-going events, servers will be sorted by the criteria of current online player count and server uptime.


## Feature-set-and-Cycle-Limits

Moving forward, items in the suggestion box, ideas and progress on development and plans for content will be posted in the blog page and relevant annoucnement sections once a month to once every two months.

Below is the currently planned feature set followed by ideas that did not make it to this development cycle. A feature with a (*) next to it means it has not yet been implemented in practice.

## Feature Set

- Chat Notations

Chat notations allow users to send in special actions in the client chatbox, this includes playing sound effects, changing emotes mid-sentence, or sending data that scripts rely on.


<p align="center">
  <img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588264081901625424/image.png?ex=6b37f1b1&is=6b36a031&hm=2bf9a9955d69f695bf9d1548a99808a59a16dddfda1fd746f6f9506091e20417&" width="400">
</p>

   - It is now possible to use the scroll wheel to scroll through the emote pane.

   - Command Helper: While typing a command, the server will suggest auto-complete commands, both in OOC commands and IC notations.

<p align="center">
<img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588264608324391022/image.png?ex=6b37f22f&is=6b36a0af&hm=0fa50153551eb087fd4058656d1ae7bf8da222c232b1962df11fceed9f62606e&" width="400">
</p>
   
   - Colored text now appears both in the log and in the chatbox.

<p align="center">
  <img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588262916111605840/image.png?ex=6b37f09b&is=6b369f1b&hm=fd57fa12962fabf7944ef84071ebb78bb882ba74e8d696f9b0193cfa4ba94606&" width="400">
</p>


<p align="center">
<img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588262954774696058/image.png?ex=6b37f0a4&is=6b369f24&hm=26b38017f20661882de24f70a4a8429eafcd5f852ce94f4192ff0434830526c0&" width="400">
</p>

   - It is now possible to change the font size, add text effects (bold, italic, underline, strikethrough) and more to a text message.

   <p align="center">
  <img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588263365309108456/image.png?ex=6b37f106&is=6b369f86&hm=f5c95103f19863656a554f12097ca6dd23af4c7d1970311bdb90852a21065342&" width="400">
</p>

   - It is now possible to change the font size, add text effects (bold, italic, underline, strikethrough) and more to a text message.

   <p align="center">
  <img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588263365309108456/image.png?ex=6b37f106&is=6b369f86&hm=f5c95103f19863656a554f12097ca6dd23af4c7d1970311bdb90852a21065342&" width="400">
</p>

- In-client Sprite editor / Case editor

The case and sprite editor allows users to edit their content and preview it at the same time, the associated jsons will be updated automatically, but manual editing is still possible.

- Evidence URLs

Evidence can now be streamed via a URL, such as from a google doc or other location.

- Text can now be colored with hex codes, and those codes can be saved into misc/colors.json to be used with a short-hand. It will appear properly to other users even if their colors.json is different.

- Pauses in text via \p now stop the (b) animation.

- Custom status will inherit the main status color. Such as Casing - Turnabout Example using casing's color.

- You may now advert to the discord via an in-client command.

- Server polls can be ran and persist through restarts until cleared.

- Debug has been moved to its own window and will not spam that window unless activated, replaced with masterchat.


- (*) Cut-ins

Shows a cut-in of a particular character when testimony/cross-examination is triggered.

- (*) Gimmicks

Psyche locks: Break a lock by chat notation. 

Mood Matrix: Send \mood:an1 and so on to trigger the mood matrix overlay, this overlay goes ontop of all other layers, including effects.

   <p align="center">
  <img src="https://cdn.discordapp.com/attachments/1588229020892405892/1588279892573819082/Ha2An2Sa1Su2.webp?ex=6b38006b&is=6b36aeeb&hm=4b49c3c5f53dabd4cfee666fea5bb5872b8278df392b3a13d9bb23091e85c424&" width="400">
</p>

Percieve: Zooms in to an area in the client, hitting "Gotcha!" will report to all other clients to also zoom into where you looked.

Thought resonance: Thought route overlay with customizable questions using the custom font. Can put 3 or 4 choices.

AAI Logic: Logic background on a sub-window that allows boxes of text to be connected together, if it is pre-set by the CM, it will automatically do a success/fail animation. If it is not, it queues it up for the CM to accept/refuse.


## Other Ideas

- 3D

3D real time manipluation is a decent suggestion and would help elevate the levels of immersion in roleplay and open the aveneue for users to use rendered backgrounds, models and so on. This can take shape in the form of examining 3D evidence and affecting 3D character bones. Unfortunately, this is a very big change that involves issues to be tackled in the engine itself, and Qt6 may not be the best fit for such a client. As it stands, there are many hurdles to pass through. From obtaining the required models, to setting up proper cameras, to interactions and the barrier for customization, file sizes and more would be raised quite high for the average user. 

There have been proofs of concepts for this before, we plan on investigating this further, however, it will not be part of this cycle.

- Asset Streaming

Asset streaming refers to streaming the characters players use in order to save space on user's disks. This is similar to the concept of WebAO. While there are ways to achieve this, there are many negatives to trying to stream larger content this way and a concern on data usage. As collections evolve and the feature set for AOS is finalized, it may be possible for servers to opt-in to this in the future, however, it will not be part of this cycle.

## Contribution-and-Acknowledgements

### Contribution

If you would like to contribute master or AOS, directly via the github or indirectly via ideas-feedback-forums in the discord. Or simply visit staff room at any time a staff member is online to have your feedback noted.

Feedback may also be provided via the [Feedback Forum](https://docs.google.com/forms/d/1xKAQrX7Prh-_koUM2-8Zwz3_arkYtSrvmaFA3FYYaQg/edit) and [Feedback Channel](https://discord.com/channels/278529040497770496/1300386258882924595).

### Credits (1/1/2027)

Find below the credits and inspirations list. 

A great number of the features and ideas presented are from the suggestion and feedback forum/channel as well as on the server. After the feature set is finalized for the cycle, this list will be updated over time to be more exhaustive.

Custom Mood Matrix UI by NN (親分).

Initial CHAOS workload, badge and plugins, groups design by Tricky Leifa.



