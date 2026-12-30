// The business profile and on-page links share one list of confirmed identities.
export const profiles = [
  ['Google Maps', 'https://www.google.com/maps/place/KB+softwares/data=!4m2!3m1!1s0x185c457486f89c1d:0xf75488b4744846a7?hl=en'],
  ['Clutch', 'https://clutch.co/profile/kb-softwares'],
  ['GoodFirms', 'https://www.goodfirms.co/company/kb-softwares'],
  ['The Manifest', 'https://themanifest.com/company/kb-softwares'],
  ['Instagram', 'https://www.instagram.com/kbsoftwares.hq/']
]

export const questions = [
  ['Where is KB Softwares based?', 'Dustan Kibaja founded KB Softwares in Dar es Salaam, Tanzania. We work with businesses in Tanzania and collaborate remotely with teams abroad. You can brief us in English or Swahili.'],
  ['Can you build the website and the software behind it?', 'Yes. We design websites and online shops, develop mobile apps and build internal systems. For a retailer that might mean a storefront for customers and a dashboard where staff check payments and prepare orders.'],
  ['What should I send for a quote?', 'Tell us who will use the product, what they need to do, which tools you already use and when you want to launch. If you have a budget range, include it. We agree on the scope, costs and milestones before development starts.'],
  ['Can I commission just the creative work?', 'Yes. You can commission branding, social media content or a motion graphics video on its own. Share the audience, the message and where the work will appear.'],
  ['Who manages the product after launch?', 'We agree on source code access, hosting, documentation and responsibilities at handover. If you need ongoing support, we define what it covers, how to report an issue and how changes will be priced.']
]

export const serviceDetails = {
  websites:['Website development','KB Softwares designs and builds websites in Dar es Salaam, Tanzania. We create landing pages, product sites and business websites that help visitors enquire, buy or download an app.','What do you need from me for a website?','Start with the action you want a visitor to take. Send your services, contact details, any brand materials and a sample enquiry. We use these to plan the pages and identify missing content.'],
  'online-shops':['E-commerce development','We build online shops for businesses in Tanzania, connecting product listings and checkout to payments, order tracking and fulfilment.','Can checkout work with mobile money?','Yes. We plan the payment flow around your provider and merchant account. A payment request can time out, so we keep orders pending until the provider confirms payment.'],
  'custom-software':['Custom software development','KB Softwares develops custom software in Dar es Salaam, Tanzania, for teams that need to manage orders, payments, approvals and reports in one place.','Can you replace our spreadsheets in stages?','Yes. We start with one process, agree on which records to import and test the new workflow against a sample of existing records before switching over.'],
  'mobile-apps':['Mobile app development','KB Softwares develops Android and iOS apps in Dar es Salaam, Tanzania. We use Flutter to build booking apps, customer portals and tools for field teams.','Do we need separate Android and iPhone apps?','Flutter lets us share much of the code. We still test on each platform, especially for notifications, permissions, payments and the release process.'],
  systems:['Business automation','We connect business tools, design approval workflows and automate repetitive data entry for operations teams in Tanzania.','What should we automate first?','Choose one frequent task with rules your team can explain. Document when a person needs to intervene, then measure time and errors before and after a pilot.'],
  growth:['Digital marketing','KB Softwares plans digital campaigns and builds landing pages that help businesses in Tanzania turn interest into qualified enquiries.','How do you measure a campaign?','Choose a business outcome such as a quote request. Track the source of each enquiry and follow it through to a conversation or sale.'],
  seo:['Search engine optimisation','We help Tanzanian businesses improve search visibility through technical SEO, local business information, service pages and content that answers customer questions.','Can you guarantee a first-place ranking or an AI recommendation?','No. Search engines choose which pages to show. We can fix access problems, improve source material and measure which searches lead people to your business.'],
  design:['Graphic design and branding','KB Softwares provides graphic design and branding in Dar es Salaam, Tanzania. Our work includes visual identities, campaign graphics and app interfaces.','Can you work with our current brand?','Yes. Share your guidelines and a few examples in use. We can extend the existing identity to an app, a website or reusable campaign templates.'],
  motion:['Motion graphics','KB Softwares creates motion graphics in Dar es Salaam, Tanzania. We script, storyboard, animate and edit product demos, brand films and short social videos.','What should I provide for a product video?','Share the feature you want to demonstrate, brand assets, approved screenshots and the intended channels. We agree on duration, voice, captions and screen formats before animation.'],
  'social-media':['Social media management','KB Softwares manages social media for businesses in Dar es Salaam and across Tanzania. We plan calendars, produce graphics and short videos, and report on campaign results.','How do we decide what to post?','Start with questions your customers already ask. Pick a feature or concern for each post, then use comments, saves and qualified enquiries to plan the next set.']
}
export const moreServices = [
  ['startup-mvp','Startup MVP development'],['ai-automation','AI automation'],['website-as-a-service','Website as a service']
]

// Use the same project references for visible examples and structured data.
export const localExamples = {
  'custom-software':{
    question:'How can we test a business system before paying for a full build?',
    answer:'Start with a prototype of one task that involves several people. For an online school, we mapped how a teacher shares a lesson, a learner opens it on a phone and an administrator manages access. The prototype helped define the scope before development.',
    work:'learning-platform',label:'See the online school prototype'
  },
  websites:{
    question:'What affects the cost of a business website?',
    answer:'The biggest cost difference is often what visitors and staff need to do. A site that accepts bookings or payments needs more development and testing than a simple enquiry form. For Albastini, we brought game rules, tournaments, the shop and app downloads together on one site.',
    work:'albastini',label:'See the Albastini website project'
  },
  'mobile-apps':{
    question:'What should the first version of a booking app include?',
    answer:'Start with one complete booking. A customer needs to find an option, check dates and cost, and send a request. The owner needs to see that request. Our founder worked on the Flutter interface for GariLink, a vehicle rental app that reached the Android demo stage.',
    work:'garilink',label:'Explore the GariLink booking flow'
  },
  design:{
    question:'How do you keep a campaign recognisable across formats?',
    answer:'Keep the visual cues a customer recognises and adjust the layout to suit the message. For Albastini, a tournament announcement has to make the event easy to find, while an app promotion needs a clear download prompt.',
    work:'albastini',label:'Explore the Albastini campaign and website'
  },
  motion:{
    question:'Can we see a product video before the final edit?',
    answer:'Yes. Storyboards let you review the message and sequence before animation. For Gemineye, we used a blinking cursor and an unfinished greeting to introduce Conversation Cards. The preview shows how those frames work together on a phone.',
    work:'gemineye',label:'See the Gemineye motion preview'
  },
  'social-media':{
    question:'How do you turn an app feature into a social post?',
    answer:'Start with a situation the audience recognises. For Gemineye, the awkward pause after a first greeting gave us a way to introduce Conversation Cards. A second storyboard focused on the Compatibility Quiz.',
    work:'gemineye',label:'Read the Gemineye campaign story'
  }
}
