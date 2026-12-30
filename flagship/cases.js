// Additional project notes. Keep commercial roles distinct from prototypes and founder work.
export const cases = [
  {
    slug:'garilink',name:'GariLink',role:'Founder contribution · Flutter development',service:'mobile-apps',
    summary:'A vehicle rental app that lets a renter check a car against the trip they have planned before requesting a booking.',
    link:['Flutter project','https://github.com/dustankibaja/GariLink/tree/main/mobile_flutter'],
    body:[
      ['Choosing a vehicle','A customer needs to know whether a car fits the trip, whether it is free on the right dates and what the rental will cost. The booking flow brings those decisions together before the customer sends a request.'],
      ['Two sides of a booking','Dustan worked on the Flutter interface and app architecture. Renters browse vehicles and request dates. Owners need separate tools to manage listings and availability. Supabase and PostgreSQL support the data model.'],
      ['What was tested','The team prepared Android demos and evaluated the booking flow. The work documented here covers development and testing. A commercial launch and full production database validation remain unconfirmed.']
    ]
  },
  {
    slug:'football-intelligence',name:'Footmo',role:'Independent research · Data engineering',service:'custom-software',
    summary:'Football Intelligence is a research application for testing probability estimates against match results as they become available.',
    link:['Research repository','https://github.com/dustankibaja/football-intelligence'],
    body:[
      ['What was known before kick-off?','An evaluation is misleading if a model can use information that arrived after a match. The research separates historical results, calculations and predictions so each run can be inspected.'],
      ['A record for every run','The Python pipeline records model versions and estimates. FastAPI and a PostgreSQL data layer connect the research records to the interface.'],
      ['Testing against future fixtures','The prospective trial records estimates before comparing them with later results. The work explores reproducibility and evaluation. It makes no promise of predictive accuracy or financial return.']
    ]
  },
  {
    slug:'ea-luxurious',name:'E & A Luxurious',role:'Founder contribution · E-commerce',service:'online-shops',
    summary:'A storefront project focused on the moment a shopper returns from payment and needs to know what happened to the order.',
    link:['View storefront','https://ealuxshop.dev/'],
    body:[
      ['The customer’s question','After leaving a store to pay, a shopper needs a clear answer when they come back. An ambiguous confirmation could lead them to submit the order twice.'],
      ['Following the payment','Dustan worked on the Stripe return flow, checkout error messages and order confirmation screen. The interface checks the returned payment status before showing a successful order.'],
      ['First impressions','The work also covered the opposite end of the journey. The main image was preloaded to reduce the visible transition as the storefront opened, and page metadata gave shared links a clearer description.']
    ]
  },
  {
    slug:'hq-logistics',name:'HQ Logistics',role:'Founder project · Logistics website',service:'websites',
    summary:'A logistics website explaining how cargo moves from the port in Dar es Salaam to a dry port.',
    link:['View website','https://cargo-tracker-hub.vercel.app/'],
    body:[
      ['A shipment in context','A customer unfamiliar with freight handling may know the destination but have little idea what happens between arrival and collection.'],
      ['Showing the journey','The website connects the service descriptions to the stages of a shipment. An example timeline makes it easier to distinguish a completed step from the next handoff.'],
      ['The tracking example','The interface uses sample tracking events to illustrate the customer experience. Live shipment data would require a separate connection to the operator’s records.']
    ]
  },
  {
    slug:'tanzania-energy',name:'Tanzania Energy',role:'Founder project · Quotation prototype',service:'websites',
    summary:'A fuel supply website with an interactive estimate for customers planning a bulk order.',
    link:['View website','https://tanzanian-energy-hub.vercel.app/'],
    body:[
      ['What determines a quote?','A bulk buyer needs to specify the fuel type and quantity before a supplier can price a request. Those choices anchor the form.'],
      ['Trying different quantities','The prototype calculates an estimate in the browser. A buyer can change the quantity and see how it affects the total before approaching the supplier.'],
      ['Where the estimate ends','The example demonstrates the front end. Final pricing, order acceptance and dispatch remain with the supplier.']
    ]
  },
  {
    slug:'vijana-wetu',name:'Vijana Wetu Foundation',role:'Community work · IT and web development',service:'websites',
    summary:'A foundation website that helps visitors connect youth programmes with stories from the community.',
    link:['Foundation website','https://vijana-wetu-foundation.vercel.app/'],
    body:[
      ['Finding the right programme','A young person looking for an opportunity and a potential supporter arrive with different questions. The site gives them separate ways into the foundation’s work.'],
      ['From programmes to stories','Dustan’s IT work with the foundation includes the website. Programme descriptions explain what the organisation does, while stories and impact pages give that work context.'],
      ['Keeping the site useful','Separating ongoing programmes from individual updates gives the team a place to publish new stories without rewriting the main description each time.']
    ]
  },
  {
    slug:'hydrox',name:'HydroX East African',role:'Founder project · Industrial catalogue',service:'websites',
    summary:'A product catalogue for industrial cooling and filtration equipment, with a separate route for technical support.',
    link:['View catalogue','https://hydrox-corporate-hub.vercel.app/'],
    body:[
      ['Two reasons to visit','A buyer comparing cooling equipment needs product information. A customer with equipment already installed needs help describing a fault.'],
      ['Organising the catalogue','Dustan worked on the website and product presentation. Grouping equipment and consumables by purpose gives a buyer a starting point even when they do not know a specific model.'],
      ['Making support easier to find','The technical support form gives existing customers a dedicated place to explain the issue instead of starting a new sales conversation.']
    ]
  },
  {
    slug:'hope-store',name:'Hope Liquor Store',role:'Founder project · Retail front end',service:'online-shops',
    summary:'An early retail storefront exploring how to separate featured products from promotions on a small screen.',
    link:['Storefront source','https://github.com/dustankibaja/hope-liquor-store/blob/main/index.html'],
    body:[
      ['Making room for the catalogue','A promotion can take up most of a phone screen. The store still needs to show shoppers what is available.'],
      ['A compact presentation','Dustan’s front end used a carousel for products and separate cards for promotional messages. Visitors could browse the range without reading through every campaign.'],
      ['Scope','The work covered storefront layout and product discovery. It did not include operating the store or processing orders.']
    ]
  },
  {
    slug:'payping',name:'PayPing',role:'Product concept · Business automation',service:'systems',
    summary:'A payment follow-up dashboard concept for teams that need to decide which customer to contact next.',
    link:['Prototype source','https://github.com/dustankibaja/ping-pay-profit'],
    body:[
      ['The follow-up problem','When reminders live in individual conversations, another team member has little context for the next call.'],
      ['A shared view','The prototype groups follow-up work in a dashboard so staff can review payment status and identify the next reminder.'],
      ['What the prototype tests','The design explores how to make outstanding items and next actions easy to distinguish. It does not claim automated collection or a measured change in recovery rates.']
    ]
  },
  {
    slug:'nummo',name:'NUMMO',role:'Product concept · Payments interface',service:'design',
    summary:'An interface concept for transferring money from a digital wallet to a mobile money account.',
    link:['Prototype source','https://github.com/dustankibaja/swift-bridge'],
    body:[
      ['The design question','When money moves between two services, a user needs to know which account funds the transfer and which phone will receive it.'],
      ['Designing the handoff','The concept separates the source wallet, recipient and amount. The focus is the information someone needs to review before leaving the screen.'],
      ['Scope','This is a design prototype. It does not offer a money transfer service or handle customer funds.']
    ]
  },
  {
    slug:'studio-film',name:'KB in motion',role:'Studio project · Motion graphics',service:'motion',
    summary:'A short film showing how KB Softwares brings a business idea to life through typography, timing and sound.',
    link:['Play studio film','/film.mp4'],
    body:[
      ['What does software look like?','The work begins before there is a screen to show. A studio film needs to communicate the idea behind a product as clearly as the finished interface.'],
      ['Building the sequence','The studio used short phrases and timed transitions to guide the viewer from one idea to the next. Motion sets the reading pace and gives the brand a recognisable rhythm.'],
      ['Where it lives','The film is available from the website footer. Visitors choose when to play it, so they can also explore the site without audio.']
    ]
  },
  {
    slug:'emtifize',name:'Emtifize AI',role:'Independent research · Software integration',service:'custom-software',
    summary:'An engineering project connecting a Python research system to a Flutter companion app for demo trading.',
    body:[
      ['Connecting two environments','The desktop component communicates with MetaTrader 5. A mobile user needs to know whether the desktop service is connected and what the latest test produced.'],
      ['Separating the components','Dustan worked on the Python service and the Flutter companion app. Pairing the two lets a phone show the state of a test without running the desktop platform.'],
      ['Research limits','The project explores demo execution and the evaluation of historical data. It is experimental, with no claim of live performance or profitability.']
    ]
  },
  {
    slug:'learning-platform',name:'Online school',role:'Design prototype · Education',service:'custom-software',
    summary:'A prototype for an online school, organised around the different decisions a teacher, a learner and an administrator need to make.',
    link:['Read the planning guide','/insights/school-platform/'],
    body:[
      ['Starting with one lesson','The prototype explored how a teacher could share material, a student could find it on a phone and staff could follow the class.'],
      ['Designing for each role','A learner needs the next lesson. A teacher needs to review work. An administrator needs a way to manage access. The design treats these as separate views of the same school.'],
      ['What was delivered','The prototype supported a discussion about scope and priorities. It represents design work before implementation, without naming the school or publishing any learner records.']
    ]
  },
  {
    slug:'tsa',name:'Tanzanite Skills Academy',role:'Founder project · Student records',service:'custom-software',
    summary:'A small student management application demonstrating the journey from an entry form to a stored student record.',
    link:['Project overview','https://github.com/dustankibaja/TSA'],
    body:[
      ['A focused starting point','The first task for an administrator is to add a student and find that entry again. The application limits its scope to creating, viewing and removing records.'],
      ['Behind the form','The front end connects to a Node.js and Express backend that stores records in MySQL. The separation makes it possible to inspect each step when a record fails to appear.'],
      ['Scope','This is a full-stack development example. It makes no claim of deployment with live student data.']
    ]
  },
  {
    slug:'orbit',name:'Orbit',role:'Product concept · Personal planning',service:'design',
    summary:'A dashboard concept connecting long-term goals to the tasks and focus sessions a person can complete today.',
    link:['Project source','https://github.com/dustankibaja/orbit-life-compass'],
    body:[
      ['A shorter planning horizon','A goal may take months, but the person opening a dashboard needs to decide what to do next. The interface puts daily tasks beside longer-term progress.'],
      ['A block of focused work','The prototype brings a timer and session history into the same application as the task list. A session can be considered alongside the goal it supports.'],
      ['Reviewing the day','Routines, reminders and reflection views provide different ways to review what happened and decide what to carry forward.']
    ]
  },
  {
    slug:'design-portfolio',name:'Dustan’s Design Hub',role:'Personal portfolio · Web design',service:'websites',
    summary:'A visual design portfolio for Dustan Kibaja, built around the work a prospective collaborator wants to inspect.',
    link:['Portfolio source','https://github.com/dustankibaja/dustan-visuals-studio'],
    body:[
      ['The visitor’s decision','A visitor needs to see examples of visual design before reading a long biography. The portfolio makes the work the main point of entry.'],
      ['A frame for the work','Reusable frames present pieces from different projects. A shared navigation and footer give visitors a consistent way to move between the work and contact information.'],
      ['Whose work is shown?','This is the founder’s personal portfolio. The studio catalogue separates founder experience from commissions delivered by KB Softwares.']
    ]
  }
]
