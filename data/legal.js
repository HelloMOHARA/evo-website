// Legal pages. Terms of use was migrated from evo-pm.com on 25 September 2026, with the changes
// listed below. The privacy policy was migrated too, then rewritten in December 2026.
//
// Block format is the same as data/insights.js and renders through components/Blocks.jsx:
//   '## '  heading        '- ' bullet        '1. ' numbered        anything else  paragraph
//
// Three classes of change were made to the live text, all recorded in
// CHANGES-2026-09-24.md so they can be reviewed:
//
//  1. Domains. The live pages describe "our websites (www.evo.pm and app.evo.pm)" and
//     give personaldata@evo.pm as the contact for data requests. EVO's site is
//     evo-pm.com and the platform is app.evo-pm.com, and the same policy gives
//     personaldata@evo-pm.com three paragraphs earlier. A privacy notice that names
//     domains the company no longer uses does not, on its face, cover the site the
//     reader is on, so these are corrected to the live domains.
//  2. Headings. ALL-CAPS headings are sentence-cased. No wording changed except the
//     privacy policy's "OUR RIGHTS", which contradicted both its own opening line
//     ("You have many rights") and its own contents list ("Your rights").
//  3. Five plain typographical errors on the live page: 'date or birth' for 'date of
//     birth', 're- cord' for 'record', and three missing spaces after a full stop. No
//     operative wording changed.
//  4. Nothing else. Every operative sentence is the live wording, including the
//     inconsistency between verifying users are 18 or over and protecting the privacy
//     of children 16 or under, which is EVO's to resolve rather than mine.
//
// Still outstanding for EVO's own review:
//  - Terms of use carries no "last updated" date. One should not be invented.
//  - The correspondence address (STC House, Bromley) differs from the registered
//    office (100 Fenchurch Street). Both appear; that is normal, but confirm both.

// PRIVACY POLICY: rewritten in December 2026 to match the new website. DRAFT until EVO has
// checked it. Lines starting '?? ' are open questions, shown as yellow tags while SHOW_TBC is on.
// When it is approved, fill in `updated` and answer or remove every '?? ' line.
export const privacyPolicy = {
  slug: 'privacy-policy',
  title: 'Privacy policy',
  updated: null,
  body: [
    '## Who we are',
    'Evo Digital Technologies Limited ("EVO", "we") is the data controller, which means we are responsible for the personal information described in this policy. Our company number is 11477247 and our registered office is 4th Floor, 100 Fenchurch Street, London EC3M 5JD. We are registered with the Information Commissioner\'s Office (ICO) under number ZB172988.',
    'You can contact us about privacy at personaldata@evo-pm.com, or by writing to EVO, STC House, 7 Elmfield Road, Bromley BR1 1LT, quoting the reference "Personal Data".',
    'This policy covers our website (evo-pm.com), our platform (app.evo-pm.com), our apps and our helpdesk.',
    '?? Where EVO handles residents\' details for a landlord, is EVO the controller, or does it act on the landlord\'s instructions (a processor)? The policy should say which',
    '## The information we collect',
    '### When you use this website',
    '- **Contact form:** your name, email address, phone number, organisation, and what you tell us about your homes and your enquiry.',
    '- **Newsletter sign-up:** your email address, your name if you give it, and your marketing choice.',
    '- **Visitor statistics:** which pages you view, the page or site you came from, your approximate location, and the type of device and browser you use. See [Cookies and visitor statistics](#cookies).',
    '- **Technical information:** our hosting provider handles your IP address so it can deliver the site to you and keep it secure.',
    '### When you use our apps, platform or helpdesk',
    '- **Account and contact details:** these might include your name, address, date of birth, phone numbers, email address and social media profiles.',
    '- **Repairs and service information:** what you tell us in the apps, in online forms, by message or by phone so that we can provide the service.',
    '- **Payment information:** if you buy from us or provide services to us, we may collect card or bank details. Card payments are taken by a specialist payment processor and we do not keep your card details. You can read [Stripe\'s privacy policy](https://stripe.com/gb/privacy). Bank details used for payments and Direct Debits are stored securely with our banking partners.',
    '?? Confirm this list still matches the apps, platform and helpdesk, including photos of repairs and call recordings if you keep them',
    '## How we use your information',
    'UK law says we need a valid reason, called a lawful basis, for each use of your information.',
    '| What we do | Our lawful basis |',
    '| --- | --- |',
    '| Answer your enquiry and discuss our service with you | Legitimate interests: responding to people who contact us |',
    '| Provide repairs, compliance and other services, including service messages | Contract, or legitimate interests where our contract is with your landlord |',
    '| Take and make payments | Contract |',
    '| Send you our newsletter and other marketing emails | Consent, which you can withdraw at any time |',
    '| Count visits without cookies, using Vercel | Legitimate interests: running a useful website |',
    '| Understand how people use the website, using Google Analytics | Consent, which you can withdraw at any time |',
    '| Keep our website, apps and systems secure, and prevent fraud | Legitimate interests: protecting our users and our business |',
    '| Keep the records the law requires | Legal obligation |',
    '?? Lawful bases are a suggestion based on what the website does. EVO or its data protection adviser to confirm',
    'You can choose not to give us your information, but we may then be unable to provide some or all of our services to you.',
    '**Marketing:** we only add you to our mailing list if you ask us to. Every marketing email has an unsubscribe link. We do not share your information with companies outside our group for their own marketing.',
    '**Testimonials:** if you give us feedback, we may use it to improve our services. We will ask for your consent before we publish it.',
  ],
  cookies: [
    '## Cookies and visitor statistics',
    'Cookies are small files that a website stores on your device. We do not use advertising cookies on this website.',
    '**Google Analytics:** if you accept, Google Analytics sets cookies that help us understand how people use the site, such as which pages they visit and how they found us. The cookies are called _ga and _ga_ followed by an ID, and they last for up to two years. We have turned off Google\'s advertising features. If you reject them, nothing loads from Google Analytics. We ask you again after about six months. You can read [how Google uses this information](https://policies.google.com/technologies/partner-sites).',
  ],
  vercel: [
    '**Visit counts:** we also use Vercel Web Analytics to count visits and see which pages are useful. It does not use cookies. It recognises a visit using a code made from the request your browser sends, and that code is discarded after 24 hours. The results are shown to us as totals, and we use them only to improve this website. You can [read how Vercel handles this information](https://vercel.com/docs/analytics/privacy-policy).',
  ],
  afterCookies: [
    '**Videos:** our explainer video is hosted by Vimeo. Nothing loads from Vimeo until you press play. We ask Vimeo not to track you, but it may still set a small number of cookies that keep its player secure. You can read [Vimeo\'s cookie policy](https://vimeo.com/cookie_policy).',
    '**Contact form:** the form is provided by HubSpot, which may set cookies that keep the form secure.',
    '?? To be checked once the HubSpot form is connected. If it sets any tracking cookies, the cookie banner will need to cover them too',
    '**Our platform and apps:** app.evo-pm.com and our apps may use cookies or similar storage to keep you signed in and remember your preferences.',
    '?? EVO or MOHARA to confirm which cookies app.evo-pm.com and the apps use',
    'You can block or delete cookies in your browser settings. Some parts of our platform may not work without them.',
    '## Who we share your information with',
    'We never sell your information. We share it only where we need to, with:',
    '- Your landlord or managing agent, and the trades who carry out the work, where that is needed to provide the service.',
    '- Companies that provide our systems. For this website these are Vercel (hosting and visit counts), Google (website analytics, if you accept), HubSpot (enquiries), Mailchimp (newsletter) and Vimeo (video).',
    '- Payment providers and our banking partners.',
    '- Credit reference agencies, law enforcement and fraud prevention agencies, where needed to tackle fraud or where the law requires it.',
    '- Other companies you have asked us to deal with for you.',
    '?? Confirm the list of companies, including those behind the apps and helpdesk',
    '## Sending information outside the UK',
    'Vercel, Google, HubSpot, Mailchimp and Vimeo are based in the United States, so some information may be handled there. When this happens, we must make sure it has the protection UK law requires.',
    '?? Confirm the safeguard in place with each company, for example the UK-US data bridge or the UK\'s approved contract terms, and name it here',
    '## How long we keep your information',
    'We keep your information for as long as we need it to provide our services to you, and longer only where the law or a regulator requires it. We keep your newsletter details until you unsubscribe.',
    '?? Add how long EVO keeps enquiries, resident and repair records, and financial records',
    '## How we protect your information',
    'We use strict procedures and security features to help prevent unauthorised access. No information sent over the internet is completely secure, so we cannot guarantee the security of what you send to us.',
    '## Your rights',
    'You have the right to:',
    '- Be told how your information is used, which is the purpose of this policy.',
    '- Ask for a copy of the information we hold about you.',
    '- Ask us to correct information that is wrong or incomplete.',
    '- Ask us to delete your information, or limit how we use it, in some circumstances.',
    '- Object to how we use your information, including where we rely on legitimate interests. You can always object to direct marketing.',
    '- Withdraw your consent at any time, where we rely on it.',
    '- Ask us to transfer some of your information to you or to another provider, where this is technically possible.',
    'To use any of these rights, email personaldata@evo-pm.com.',
    '## If you have a complaint',
    'If you are unhappy with how we have used your information, email personaldata@evo-pm.com or write to us at the address above. We will acknowledge your complaint within 30 days, look into it without undue delay and tell you the outcome.',
    'You can also complain to the Information Commissioner\'s Office at https://ico.org.uk/make-a-complaint/',
    '?? Confirm who at EVO reads personaldata@evo-pm.com and will handle complaints',
    '## Links to other websites',
    'Our website links to sites run by other organisations. This policy does not cover them, so please read their own privacy policies.',
    '## Children',
    "We aim to protect the privacy of children aged 16 or under. If you are aged 16 or under, please ask your parent or guardian's permission before you give us personal information.",
    '## Changes to this policy',
    'We may change this policy when the way we use information changes. The latest version will always be on this page.',
  ],
};

export const termsOfUse = {
  slug: 'terms-of-use',
  title: 'Terms of use',
  updated: null,
  body: [
    '## Website Terms',
    'This page (together with the documents referred to on it) tells you the terms of use on which you may make use of any of our websites, namely, evo-pm.com or app.evo-pm.com ("our sites"), whether as a guest or a registered user. Please read these terms of use carefully before you start to use the sites. By using our sites, you indicate that you accept these terms of use and that you agree to abide by them. If you do not agree to these terms of use, please refrain from using our sites.',
    '## 1. Information about us',
    'evo-pm.com and app.evo-pm.com are websites operated by Evo Digital Technologies Limited ("We"). We are registered in England and Wales under company number 11477247 with registered office 4th Floor 100 Fenchurch Street London EC3M 5JD.',
    '## 2. Accessing our sites',
    '1. Access to our sites is permitted on a temporary basis, and we reserve the right to withdraw or amend the service we provide on our sites without notice (see below). We will not be liable if for any reason our sites is unavailable at any time or for any period.',
    '2. From time to time, we may restrict access to some parts of our sites, or our entire sites, to users who have registered with us.',
    '3. If you choose, or you are provided with, a user identification code, password or any other piece of information as part of our security procedures, you must treat such information as confidential, and you must not disclose it to any third party. We have the right to disable any user identification code or password, whether chosen by you or allocated by us, at any time, if in our opinion you have failed to comply with any of the provisions of these terms of use.',
    '4. You are responsible for ensuring that all persons who access our sites through your internet connection are aware of these terms, and that they comply with them.',
    '## 3. Intellectual property rights',
    '1. We are the owner or the licensee of all intellectual property rights in our sites, and in the material published on it except to the extent that it is user generated content. Those works are protected by copyright laws and treaties around the world. All such rights are reserved.',
    '2. You may print off one copy, and may download extracts, of any page(s) from our sites for your personal reference and you may draw the attention of others within your organisation to material posted on our sites.',
    '3. You must not modify the paper or digital copies of any materials you have printed off or downloaded in any way, and you must not use any illustrations, photographs, video or audio sequences or any graphics separately from any accompanying text.',
    '4. Our status (and that of any identified contributors) as the authors of material on our sites must always be acknowledged.',
    '5. You must not use any part of the materials on our sites for commercial purposes without obtaining a licence to do so from us or our licensors.',
    '6. If you print off, copy or download any part of our sites in breach of these terms of use, your right to use our sites will cease immediately, you will indemnify us for the consequences of such breach and you must, at our option, return or destroy any copies of the materials you have made.',
    '## 4. Reliance on information posted',
    'Commentary and other materials posted on our sites are not intended to amount to advice on which reliance should be placed. We therefore disclaim all liability and responsibility arising from any reliance placed on such materials by any visitor to our sites, or by anyone who may be informed of any of its contents.',
    '## 5. Our sites change regularly',
    'We aim to update our sites regularly, and may change the content at any time. If the need arises, we may suspend access to our sites, or close it indefinitely. Any of the material on our sites may be out of date at any given time, and we are under no obligation to update such material.',
    '## 6. Our liability',
    'The material displayed on our sites is provided without any guarantees, conditions or warranties as to its accuracy. To the extent permitted by law, we and third parties connected to us hereby expressly exclude:',
    '1. all conditions, warranties and other terms which might otherwise be implied by statute, common law or otherwise;',
    '2. any liability for any direct, indirect or consequential loss or damage incurred by any user in connection with our sites or in connection with the use, inability to use, or results of the use of our sites, any websites linked to it and any materials posted on it, including:',
    '1. loss of income or revenue;',
    '2. loss of business;',
    '3. loss of profits or contracts;',
    '4. loss of anticipated savings;',
    '5. loss of data;',
    '6. loss of goodwill; and',
    '7. wasted management or office time, whether caused by tort (including negligence), breach of contract or otherwise, even if foreseeable.',
    '3. This does not affect our liability for death or personal injury arising from our negligence, nor our liability for fraudulent misrepresentation nor any other liability which cannot be excluded or limited under applicable law.',
    '## 7. Information about you and your visits to our sites',
    'We process information about you in accordance with our privacy policy. By using our sites, you consent to such processing and you warrant that all data provided by you is accurate.',
    '## 8. Transactions concluded through our sites',
    'Contracts for the supply and use of our digital dashboard and any of the Evo Mobile Applications (as publicised on our sites) are governed by our terms and conditions relevant to the registered user type.',
    '## 9. Uploading material to our sites',
    '1. Whenever you make use of a feature that allows you to upload material to our sites, or to make contact with other users of our sites, you warrant that any such contribution or content shall not infringe the intellectual property rights of any other party and furthermore that it does not contain any material which is defamatory of any person or which breaches any applicable local, national or international laws or regulations and you indemnify us for any breach of that warranty.',
    '2. Any material you upload to our sites will be considered non-confidential and non-proprietary, and we have the right to use, copy, distribute and disclose to third parties any such material for any purpose. We also have the right to disclose your identity to any third party who is claiming that any material posted or uploaded by you to our sites is defamatory or constitutes a violation of its intellectual property rights, right to privacy or other rights.',
    '3. We will not be responsible, or liable to any third party, for the content or accuracy of any materials posted by you or any other user of our sites.',
    '4. We reserve the right to remove any material or posting you make on our sites which breaches or risks breaching these terms, however, we shall not assume any responsibility for auditing or monitoring content on our sites generated by you or other users.',
    '## 10. Defamation, viruses, hacking and other offences',
    '1. You must not post content onto our sites which is defamatory or in breach of intellectual property rights.',
    '2. You must not misuse our sites by knowingly introducing viruses, trojans, worms, logic bombs or other material which is malicious or technologically harmful. You must not attempt to gain unauthorised access to our sites, the server on which our sites is stored or any server, computer or database connected to our sites. You must not attack our sites via a denial-of-service attack or a distributed denial-of service attack.',
    '3. By breaching clause 10.2, you would commit a criminal offence under the Computer Misuse Act 1990. We will report any such breach to the relevant law enforcement authorities and we will co-operate with those authorities by disclosing your identity to them. In the event of such a breach, your right to use our sites will cease immediately.',
    '4. We will not be liable for any loss or damage caused by a denial-of-service attack, viruses or other technologically harmful material that may infect your computer equipment, computer programs, data or other proprietary material due to your use of our sites or to your downloading of any material posted on it, or on any websites linked to it.',
    '## 11. Linking to our sites',
    '1. You may link to our home page, provided you do so in a way that is fair and legal and does not damage our reputation or take advantage of it, but you must not establish a link in such a way as to suggest any form of association, approval or endorsement on our part where none exists.',
    '2. You must not establish a link from any websites that is not owned by you.',
    '3. Our sites must not be framed on any other sites, nor may you create a link to any part of our sites other than the home page. We reserve the right to withdraw linking permission without notice.',
    '4. If you wish to make any use of material on our sites other than that set out above, please address your request to it@evo-pm.com',
    '## 12. Links from our sites',
    'Where our sites contains links to other sites and resources provided by third parties, these links are provided for your information only. We have no control over the contents of those sites or resources, and accept no responsibility for them or for any loss or damage that may arise from your use of them.',
    '## 13. Jurisdiction and applicable law',
    '1. The English courts will have non-exclusive jurisdiction over any claim arising from, or related to, a visit to our sites although we retain the right to bring proceedings against you for breach of these conditions in your country of residence or any other relevant country.',
    '2. These terms of use and any dispute or claim arising out of or in connection with them or their subject matter or formation (including non-contractual disputes or claims) shall be governed by and construed in accordance with the law of England and Wales.',
    '## 14. Variations',
    'We may revise these terms of use at any time by amending this page. You are expected to check this page from time to time to take notice of any changes we made, as they are binding on you. Some of the provisions contained in these terms of use may also be superseded by provisions or notices published elsewhere on our sites.',
    '## 15. Your concerns',
    'If you have any concerns about material which appears on our sites, please contact it@evo-pm.com',
  ],
};

export const legalPages = [privacyPolicy, termsOfUse];
