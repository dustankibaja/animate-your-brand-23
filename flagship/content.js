export const email = 'info@kbsoftwares.site'
const previous = [
  {slug:'custom-software', title:'Custom software', summary:'Bring orders, payments and reporting into a system built around the way your people work.',
  question:'Where does work get stuck?', intro:'A customer pays on their phone. Finance finds the payment in a statement. Operations waits for a screenshot before releasing the order. We design the workflow so each person can see what happened and what needs their attention.',
  steps:[['Map the handoffs','We sit down with the people who do the work and trace one real transaction, including the exceptions.'],['Build a working slice','Your team tries the core workflow with realistic data before we add reports, integrations and additional roles.'],['Plan the changeover','We agree how to migrate existing records, train staff and keep the business running during the transition.']],work:'winger'},
  {slug:'mobile-apps',title:'Mobile applications',summary:'Android and iOS apps for customers, field teams and the people who keep operations moving.',
  question:'What should someone be able to do on the move?',intro:'A good mobile product starts with the task someone needs to finish on a small screen, sometimes with a weak connection. We build the first release around that task and the services behind it.',
  steps:[['Define the first session','Map how someone signs up and reaches a useful result. Decide which permissions and information you really need.'],['Test the interaction','Review the Flutter prototype on a phone. We test sign-in, API connections, notifications and what happens when a payment or connection fails.'],['Prepare for release','Agree on supported devices, store assets, test coverage and who will respond to issues after launch.']],work:'winger'},
  {slug:'websites',title:'Web development',summary:'Business websites and online shops in Dar es Salaam, with WhatsApp enquiries, product catalogues and checkout.',
  question:'What brings a visitor to your website?',intro:'A first-time visitor may need to see your work. A returning customer may already be looking for a product or a phone number. We make those paths clear on a phone and on a desktop.',
  steps:[['Structure the story','A Dar es Salaam retailer may need a catalogue with WhatsApp enquiries. A supplier may need a quote form that captures quantities and delivery locations. We map those decisions before designing the pages.'],['Prototype the key pages','Review the homepage and one complete task on a phone and a desktop. We agree on whether you need a content editor, a React and TypeScript interface or integrations with existing systems.'],['Prepare your team','We test contact forms, mobile loading and search previews. Before launch, we agree on domain access, hosting renewals, handover and who updates the site.']],work:'albastini'},
  {slug:'systems',title:'Business automation',summary:'Connect the tools you already use. Give staff a reliable way to handle approvals, exceptions and reports.',
  question:'Which task is your team repeating every day?',intro:'When staff enter the same information into several tools, one missed update can put a whole order on hold. We identify the source of each record and design clear rules for passing it between systems.',
  steps:[['Audit the current process','Trace the data from its first entry to the final report. Identify who can change it and where delays occur.'],['Agree on business rules','Specify approvals, retries, duplicate checks and the situations that need a person to intervene.'],['Measure the result','Compare a pilot with your current workflow using time per task, errors and unresolved cases.']],work:'winger'},
  {slug:'design',title:'Product design & branding',summary:'Brand identities, product interfaces and design systems that feel consistent across every screen.',
  question:'What should your customers recognise instantly?',intro:'Your website, app and marketing should feel like parts of the same business. We translate your identity into a visual language that works across a mobile screen, an advert and a sales presentation.',
  steps:[['Find the essentials','Review existing assets and customer touchpoints. Decide which distinctive elements to keep.'],['Test the direction','Apply typography, colour and interaction ideas to a real screen and campaign example.'],['Make it reusable','Deliver agreed templates, components and examples so the next piece of work stays consistent.']],work:'albastini'},
  {slug:'motion',title:'Motion graphics',summary:'Product films, motion graphics and social campaigns built around one clear message at a time.',
  question:'What should someone remember after watching?',intro:'We start with a single product benefit and put it on screen. Short films, launch content and social campaigns can show someone how a feature works in the time it takes to scroll past a post.',
  steps:[['Choose a story','Agree on the audience, the message and the action you want someone to take.'],['Review the frames','Approve a script and key visuals before production so voice, pace and design work together.'],['Adapt for each channel','Prepare the agreed formats, captions and cutdowns for the places your audience spends time.']],work:'gemineye'}
]
export const services = [
 previous[2],
 {slug:'online-shops',title:'Online shops',summary:'From a product page to a paid order, we connect your catalogue, checkout and fulfilment.',
 question:'What happens after a customer taps buy?',intro:'An order has to reach the people who pack it, confirm payment and arrange delivery. We build storefronts around the way that team works.',
 steps:[['Map the catalogue','Define sizes, options, delivery areas and stock rules.'],['Design checkout','Test the complete purchase on a phone, including what happens when a payment takes time to confirm.'],['Connect operations','Agree who can change prices, process returns and see order reports.']],work:'winger'},
 previous[0], previous[1],previous[3],
 {slug:'growth',title:'Growth & digital marketing',summary:'Campaigns, landing pages and follow-up that turn interest into qualified enquiries.',
 question:'Which customers are worth reaching?',intro:'Start by looking at your last five good customers. What did they ask for, how did they find you and what convinced them to buy? We use those answers to plan the next campaign.',
 steps:[['Choose the conversion','Agree on one useful outcome, such as a booking or quote request.'],['Build the campaign','Pair each message with a landing page that delivers on the promise in the ad.'],['Trace the result','Review qualified conversations and sales by channel before increasing the spend.']],work:'gemineye'},
 {slug:'seo',title:'SEO & search visibility',summary:'Help customers find the right page when they search for your product or service.',
 question:'Which search should lead to your business?',intro:'We map actual customer questions to the pages that answer them. A visitor searching for a local provider needs different evidence from someone comparing product options.',
 steps:[['Review the site','Look for pages that are slow, hard to discover or competing for the same searches.'],['Answer the right question','Plan page titles, useful examples, local details and links that help people make a decision.'],['Measure enquiries','Review which search terms bring people to a page and how many of those visits start conversations.']],work:'albastini'},
 previous[4],previous[5],
 {slug:'social-media',title:'Social media management',summary:'A consistent publishing calendar, original creative and a plan for turning replies into conversations.',
 question:'What would your customers stop to read?',intro:'We turn common questions, product moments and customer stories into a repeatable publishing plan for your channels.',
 steps:[['Plan the calendar','Choose a purpose for each post, agree on a cadence and set a review deadline.'],['Make content','Write captions, produce graphics and cut short videos to fit each channel.'],['Follow the conversation','Review replies, saves and enquiries with your team. Use recurring questions to plan the next batch.']],work:'gemineye'}
]
export const serviceCards=[
 ['Development','Responsive websites built for speed, clarity and conversion.'],
 ['E-commerce','From storefront to checkout, built around how you sell.'],
 ['Development','Connect your people, payments and data in one platform.'],
 ['Development','Android and iOS apps for customers and teams on the move.'],
 ['Operations','Connect your tools and put repetitive tasks on autopilot.'],
 ['Marketing','Bring the right people from a campaign to a conversation.'],
 ['Search','Get discovered by people already looking for what you offer.'],
 ['Design','A distinctive identity, from your logo to your product UI.'],
 ['Creative','Show what your product does with motion and sound.'],
 ['Social','Original content and day-to-day management of your channels.']
]
export const projects = [
  {slug:'winger',name:'Winger',tag:'Marketplace engineering',headline:'One order, three different views.',role:'Co-founded venture · Product engineering',summary:'A marketplace for merchants, customers and the affiliates who connect them.',
  body:[['The challenge','A merchant needs to know which order to fulfil. The customer wants a purchase record. The affiliate needs to know whether the sale came through their referral. All three depend on the same order.'],['Designing for three roles','Dustan co-founded Winger and leads its technology work. The product separates the experience of buying, selling and referring a product, giving each participant a view of the information relevant to their job.'],['Where complexity lives','A referral click and a completed sale are different events. A marketplace needs to keep the relationship between them even if payment confirmation takes time. The interactive example shows the sequence using sample data.']]},
  {slug:'albastini',name:'Albastini',tag:'Website & digital experience',headline:'From the card table to the screen.',role:'Client project · Web design and development',summary:'A home for a Tanzanian card game played around a table and on a phone.',
  body:[['Two ways to play','Albastini has a physical deck and a mobile game. The website needs to make both easy to find while giving returning players a reason to check back.'],['Building the experience','KB Softwares built the website from the ground up around real game imagery, the rules, tournaments and the people who play. Dustan also designed graphics for tournament announcements and app promotions. An interactive opening introduces the app and the identity behind it.'],['From interest to play','The site brings the shop, app download routes and community channels together. On mobile, visitors can go straight from discovering the game to choosing where to play.']]},
  {slug:'gemineye',name:'Gemineye',tag:'Brand storytelling & motion',headline:'The first move can be a simple hello.',role:'Creative work · Campaign design and motion',summary:'Making the features of a social connection app feel familiar through stories about meeting someone.',
  body:[['The creative brief','Starting a conversation with someone new can feel awkward. We used that familiar moment as the opening for a story about Gemineye.'],['Finding the right tone','A blinking cursor, an unfinished message and a simple greeting give the story its pace. We storyboarded Conversation Cards and the Compatibility Quiz to show how two people might start talking. Typography and product screens carry the explanation, with one idea in each frame.'],['From storyboard to motion','The opening sequence below is a work in progress. It shows how the written idea translates into timing, sound and movement for a vertical screen.']]}
]
export const processSteps=[
  ['Discovery','We map who will use the product, what they need to do and which systems already hold their data.','A written brief, priorities and success criteria.'],
  ['Scope & planning','We divide the work into releases, identify external dependencies and agree on costs and responsibilities before development.','A technical plan, project milestones and proposal.'],
  ['Design & prototyping','We put the main workflow on screen so the people who will use it can try it and flag what is missing.','An interactive prototype for review.'],
  ['Engineering','We build the product in working increments and review progress with you as features come together.','Working builds and a record of key decisions.'],
  ['Testing & acceptance','Your team tries real scenarios. We check role permissions, integration failures and mobile behaviour against the agreed criteria.','Test results and a release checklist.'],
  ['Launch & handover','We agree on a rollout plan, confirm access and document ownership of the source code, hosting and third-party services.','A deployed product, documentation and a handover session.'],
  ['Ongoing support','We agree who responds to an incident, how issues are reported and what future changes will cost.','An agreed support plan and priorities for the next release.']
]
export const topics=['Social media','Web development','Marketing','SEO','Software','Education']
export const guides=[
 {slug:'social-conversations',title:'The post that starts a conversation',summary:'What your last ten customer messages can teach you about your next post.',body:[
 ['Look in your inbox','Find a question customers keep asking. For a venue, it might be whether a private event needs a deposit. That is a stronger starting point than a blank content calendar.'],
 ['Give the answer away','Open with the question in the words customers use. Show a real example of the booking process, then explain what the customer needs to bring or decide.'],
 ['Track the next question','Invite readers to send their preferred date and guest count. Count how many replies contain those details. That tells you whether the post helped someone take the next step.']]},
 {slug:'mobile-web',title:'Test your website on the bus',summary:'A quick field test for the most important page on your site.',body:[
 ['Start where a customer starts','Open your latest campaign link on a phone using mobile data. Keep one hand free. Can you see what the business does and what to do next before the artwork finishes loading?'],
 ['Interrupt the task','Begin the enquiry form, switch to a messaging app to check a detail and come back. Check whether your draft survived and whether the keyboard covers the next button.'],
 ['Follow it through','Send a test with a clearly marked name and check the inbox that receives it. Confirm that a colleague can identify the request and respond from the details provided.']]},
 {slug:'ad-to-enquiry',title:'Where a good ad loses the sale',summary:'Follow the promise in an advert all the way to the first reply.',body:[
 ['Read the advert aloud','If an advert says “Get a catering quote for your wedding”, the page it opens should make that specific action easy. A general homepage makes the customer look for the offer twice.'],
 ['Ask for a useful minimum','A caterer might need a date, location, guest count and one contact method. Save menus and dietary requirements for the next exchange.'],
 ['Count good conversations','Label each enquiry by campaign and record whether it became a quote. A cheaper click matters less if the person never reaches your sales team.']]},
 {slug:'local-search',title:'Make a service page useful locally',summary:'What a customer wants to know before they contact a business in their area.',body:[
 ['Start with coverage','Say where you work and whether you travel, deliver or provide remote support. Give concrete details that affect cost or timing.'],
 ['Show a relevant example','Explain a job in the area with permission. Describe what the customer needed, how you handled it and what they can verify.'],
 ['Make the next step specific','Tell visitors what to include in a request. If location affects the quote, ask for a neighbourhood and explain why.']]},
  {slug:'software-brief',title:'What to put in a software brief',summary:'A practical checklist for your first conversation with a development team.',body:[
    ['Describe one real day','Pick a recent order, application or request. Write down who handled it, where they recorded it and what went wrong. This is often the most valuable paragraph in the brief.'],
    ['Identify the users','List the people who create records, approve them and view reports. Include one thing each person should never be able to change.'],
    ['Define the first release','Name the single outcome that would make the first release useful. Separate essential integrations from features you could add later.'],
    ['Bring your constraints','Include a deadline, the reason for it, a working budget and who makes the final decision. Remove customer and confidential data from any examples you share.']]},
  {slug:'school-platform',title:'Planning an online learning platform',summary:'Where to start when administrators, teachers and students need different tools.',body:[
    ['Follow one class','Start with a teacher uploading a lesson, a student completing it on a phone and a teacher reviewing the work. Walk through the process with one teacher before deciding how many features you need.'],
    ['Decide who has access','Write down who enrols a learner, who can see results and how access changes when someone moves to another class. Decide how your school will handle shared devices.'],
    ['Plan for connectivity','Test a real lesson over a mobile connection. Include downloadable notes, visible file sizes and a way to resume interrupted work in the requirements.'],
    ['Pilot before expanding','Run a small class through one complete cycle. Record where people get stuck, how much support the teacher needs and which tasks still require a spreadsheet.']]}
]
export const needs=[...services.map(s=>s.title),'I’m exploring an idea']
export const stages=['New','In conversation','Proposal sent','Won','Closed']
export const schedules=['As soon as possible','Within a month','In 1–3 months','Still planning']
export const budgets={TZS:['Under 2M','2M – 5M','5M – 15M','15M – 50M','50M+'],USD:['Under 1,000','1,000 – 3,000','3,000 – 10,000','10,000 – 25,000','25,000+']}
