// Case studies. STUDIES holds the words and evidence, CaseStudy turns them into a scroll story.
// Every fact here comes from project files, code history or Hana's own notes. Do not add figures without a source.
// "ai" lines say plainly where an AI coding assistant wrote the code.
const CH = ['Context', 'Problem', 'Investigation', 'People', 'Solution', 'Execution', 'Outcome', 'Reflection'];

const STUDIES = [
{
  id: 'order-to-cash', n: 'Order-to-Cash', kind: 'Independent project, synthetic data', art: 'o-dash.webp', artAlt: 'Order-to-Cash dashboard showing credit holds, delivery and invoice rework, with demo data',
  h: 'An order is only finished when it is paid.',
  q: 'Where do orders wait between being placed and being paid, and what should someone do about it?',
  facts: [['My part', 'Business questions, process analysis, testing and product decisions'], ['Setting', 'My own project. 500 synthetic orders, no real company or customer'], ['Status', 'Working demo that runs on my computer. Testing is limited']],
  ch: [
    { c: 0, pose: 'present', s: 'One order passes through credit, warehouse, delivery and finance.', p: 'Each team sees its own step. Nobody sees the whole wait. I built a system that follows every order from start to payment, shows where time is lost and answers questions about it in plain language.' },
    { c: 1, s: 'An average can hide the orders that are stuck.', p: 'Most orders move smoothly. A few are held, or their invoice is rejected and sent round again. Those are the ones that delay cash, and a simple total does not show them.' },
    { c: 2, s: 'I rebuilt the path of each order from 3,834 recorded steps.', p: 'Every event has an order, an activity and a time. Put in sequence, they show how work really flows, not how it was meant to.', slim: 1 },
    { t: 'path' },
    { t: 'line', s: 'The longest wait was not the problem. Payment took 452 hours on average, but nothing says it was late.', p: 'The data has no due dates, so calling that a delay would be a guess. The holds are different: they average 47.9 hours against a sample target of 24. That is where I would start.' },
    { t: 'area' },
    { c: 3, pose: 'arms', s: 'People need the answer. They should not have to choose which AI gives it.', p: 'My first version asked users to pick between two copilots. I had it changed: they now see one assistant, a coordinator decides who answers, and a small “How I got this” link shows the source.' },
    { t: 'who', r: [['Operations', 'Which step is slow, and in which area?'], ['Finance', 'Which orders are held, and what is the rule?'], ['Manager', 'What should we fix first?']] },
    { c: 4, s: 'Python calculates. The AI chooses and explains.', p: 'A language model can sound sure and still be wrong about a number. So it never does the maths. It picks from a fixed list of functions, the code runs them on the data, and it explains the result.' },
    { t: 'bot' },
    { t: 'choice', title: 'Choices, and what they cost', r: [['Send data to an online AI, or run one locally?', 'Run it locally', 'The data stays on the computer and there is no fee per question. It is slower, and only works while that computer is on.'], ['Let the AI search everything, or give it tools?', 'Tools, plus document search', 'Tools give exact figures. Retrieval (RAG) finds the process rule. Each does the job it is good at.'], ['One agent, or several?', 'A coordinator, an analyst and an advisor', 'It separates what the data shows from what to do about it. It is slower and adds more places to fail.']] },
    { c: 5, s: 'What it looks like in use.', p: 'Real screens. Every customer, sale and price is made up.', slim: 1 },
    { t: 'shots', r: [['o-dash.webp', 'Overview', 'It opens with what needs attention, not with every number.'], ['o-time.webp', 'Where time goes', 'Steps ranked by waiting time. Payment is left out, and the page says why.'], ['o-proc.webp', 'Process', 'Compare areas for any step in the process.'], ['o-bot.webp', 'Copilot', 'Ask about delays, an area, an order or what to do next.']] },
    { t: 'gaps', s: 'Three failures taught me more than the demo that worked.', r: ['Asked about slow areas, the AI picked a function that had no area data', 'The document search broke, and the AI politely said the rule did not exist', 'The advisor left out the last step of a four-step rule'], p: 'The fixes: a clearer, simpler function for areas; testing the search on its own, then showing failures on screen; and removing a limit on the advisor’s answer. Each question was asked again afterwards.' },
    { t: 'who', r: [['Me', 'Set the goal, questioned the answers, tested with the real model and decided how it should work for users', 1], ['AI coding assistant', 'Wrote most of the code and the synthetic data, and explained it as we built']] },
    { c: 6, pose: 'point', s: 'It finds the delay and names the next step. It has not been proven on a real business.', p: 'The delays were built into the synthetic data. Finding them shows that the method works, not that any company has this problem.' },
    { t: 'state', yes: ['500 orders traced from order to payment', 'Holds, invoice rework and area delays identified', 'Copilot with tool calling and document search', 'Coordinator, analyst and advisor working together'], no: ['A larger test set with a measured accuracy score', 'Real company data', 'Connection to a business system', 'Measured results'] },
    { c: 7, s: 'The slowest step and the most important step are not always the same.', p: 'The analysis tells you where time goes. Business judgement tells you which delay matters. The next thing I would do is test whether one named reviewer for each hold brings that time down.' }
  ]
},
{
  id: 'merchantora', n: 'Merchantora', kind: 'Family business', art: 'm-hero.webp', artAlt: 'Whole spices in wooden bowls, the opening picture of the Merchantora redesign',
  h: 'Before a buyer trusts the spice, they have to trust the site.',
  q: 'How does a trader in Kochi earn the confidence of a buyer who has never heard of it?',
  facts: [['My part', 'Research, structure, content, website and deployment'], ['Setting', 'A family business. The owner makes the business decisions'], ['Status', 'First version is live. The redesign is built and not yet on the main address']],
  ch: [
    { c: 0, pose: 'present', s: 'Merchantora sources spices in Kochi. Its readers buy for businesses, not for a kitchen shelf.', p: 'It supplies hotels, restaurants and caterers, and wants to speak to buyers further away. The owner runs the trade. I work on how the company explains itself, and on where it could go next.' },
    { c: 1, s: 'The site looked finished. The story was not.', p: 'The first home page had fourteen sections. Several made the same point twice, and the inner pages explained it again. A buyer had to work to find three things: what is sold, how quality is handled and how to ask for a price.' },
    { c: 2, s: 'What does a business buyer check before writing to a supplier they do not know?', p: 'I studied how competitors present themselves, including global players such as Cargill. Then nine live pages were reviewed one at a time, looking for repetition, unfinished content and dead ends.' },
    { t: 'merge', title: 'Fourteen sections, sorted by what a buyer needs', note: 'Struck-out sections moved to their own page or were folded into another.',
      a: [['From origin to opportunity', 0], ['Closer to the source', 1], ['Ingredients with an origin', 2], ['Sourced where quality begins', 3], ['From origin to global markets', -1], ['Built for buyers who can’t compromise', 6], ['Quality isn’t checked at the end', 4], ['Trade with better intelligence', -1], ['Built around your business', 6], ['From ingredient to brand', 5], ['Better sourcing for a changing world', -1], ['Inside the spice trade', -1], ['Building a smarter way to source', -1], ['Tell us what you’re looking for', 6]],
      b: ['Opening', 'What we do', 'The spices', 'Where spices come from', 'Quality', 'Private label', 'Buyers and enquiry'] },
    { c: 3, pose: 'arms', s: 'Some answers were not mine to give. So I kept a list for the owner.', p: 'Design could move ahead on layout. It could not move ahead on facts about the business. Separating the two kept the work going without guessing.' },
    { t: 'ask', title: 'What only the owner could settle', cols: ['The question', 'What the site does until then'],
      r: [['Which origins can we stand behind?', 'Product origins stay off every page until they are confirmed'], ['Is turmeric part of the range?', 'It is not named or listed as a product'], ['Where should an enquiry go?', 'The form opens the buyer’s own email or WhatsApp, already filled in'], ['Which quality checks can we describe?', 'The original wording is kept and marked for confirmation']] },
    { t: 'who', r: [['The owner', 'Runs the trade, confirms the facts and decides the direction'], ['Me', 'Competitor research, site structure, content, briefs, review, deployment and domain setup', 1], ['AI coding assistant', 'Reviewed pages and wrote code for the December redesign, working from my briefs']] },
    { c: 4, s: 'If we cannot prove it yet, the site should not say it.', p: 'That became a rule in the build. Origins sit behind one setting. When the owner confirms them, a single change brings them back on every page.' },
    { t: 'choice', title: 'Choices, and what they cost', r: [['Framework, or plain pages?', 'Plain pages', 'All content sits in one file and the pages are generated from it. Less to maintain, but no accounts or live data.'], ['Database for enquiries, or email and WhatsApp?', 'Email and WhatsApp', 'They are already the company’s contact points. The trade-off: enquiries are not stored or counted on the site.'], ['New addresses, or keep the old links?', 'New addresses, with redirects', 'Pages that no longer exist send visitors to the closest new one.']] },
    { c: 5, s: 'Same company. Same spices. A clearer first minute.', p: 'Drag the line to compare the two home pages.', slim: 1 },
    { t: 'compare', a: 'm-before.webp', b: 'm-after.webp', la: 'First version', lb: 'Redesign' },
    { t: 'shots', r: [['m-n-products.webp', 'Products', 'Search, families and an A to Z, so a buyer can reach one spice quickly.'], ['m-n-quality.webp', 'Quality', 'Five stages in plain words: source, inspect, test, verify, ship.'], ['m-n-sourcing.webp', 'Sourcing', 'One page explains it once, where three used to repeat it.'], ['m-n-label.webp', 'Private label', 'Unbranded packs, labelled as an illustration.']] },
    { t: 'time', title: 'Dates from the project’s own history, 2026', r: [['3 Oct', 'First version', 'Uploaded to the repository'], ['18 Dec', 'Restructure', 'Home page cut to focused sections'], ['21 Dec', 'First phase', 'New opening, origin journey, spice collection'], ['22 Dec', 'Refinement', 'Finding a product, one type system'], ['23 Dec', 'Connections', 'Sourcing page, redirects from old links']] },
    { c: 6, pose: 'point', s: 'Fourteen sections became seven.', p: 'What changed is structure and honesty. What it does for the business is not known yet, because the redesign is not on the main address.' },
    { t: 'state', yes: ['Seven home sections, down from fourteen', 'One content file behind 20 generated pages', 'Unconfirmed claims held back by design', 'Old links redirected'], no: ['Redesign on merchantora.in', 'Owner’s final confirmations', 'Enquiry and visitor numbers'] },
    { t: 'line', s: 'It also led to the next question: what should Merchantora export from India, to whom, and is money left after every cost?', p: 'The owner asked me to research that too. The work is private, so only the question is here.' },
    { c: 7, s: 'A website can only be as clear as the business behind it.', p: 'Next time I would settle the facts with the owner before the first page is designed. The most useful feature here was a switch that means “not confirmed yet”.' }
  ]
},
{
  id: 'merch-crm', n: 'Merch CRM', kind: 'Process and CRM solution design', svg: 'chain',
  h: 'One lot number should tell the whole story.',
  q: 'How can a spice importer see procurement, supply chain and customers in one connected process?',
  facts: [['My part', 'Process mapping, requirements and solution design'], ['Setting', 'Designed around Merchantora, a family business in Kochi'], ['Status', 'Solution design. Sample figures only, no live system or results']],
  ch: [
    { c: 0, pose: 'present', s: 'The business happens between buying and selling.', p: 'Merchantora imports spices into Kochi and supplies hotels, restaurants and caterers. Merch CRM is my design for the work in between: suppliers, orders, shipments, quality, stock and customers.' },
    { c: 1, s: 'A CRM that only knows customers knows half the business.', p: 'If a buyer asks “where is my order, and is it the quality we agreed?”, the answer sits with a supplier, a shipment and a lab report. A contact list cannot answer that. A connected process can.' },
    { c: 2, s: 'Follow one lot from the need to the repeat order.', p: 'I mapped eight steps. At each one: what happens, what can go wrong and what the system must record.', slim: 1 },
    { t: 'flow', w: ['What happens', 'What can go wrong', 'What the CRM records'], r: [['Need', 'Demand and stock show what to buy.', 'Buying on a guess.', 'Requirement, quantity and the date it is needed.'], ['Quotes', 'Suppliers send prices and terms.', 'The lowest price hides the highest cost.', 'Every quote, on the same terms.'], ['Order', 'A purchase order is agreed.', 'The specification stays in a chat.', 'Grade, moisture limit, price and payment terms.'], ['Shipment', 'Goods move and documents follow.', 'A missing paper holds the container.', 'Documents due, dates and who owns each one.'], ['Quality', 'The lot is sampled and tested.', 'It is sold before the result is in.', 'Result against the agreed specification. Hold or release.'], ['Stock', 'The lot enters the warehouse.', 'Old and new lots get mixed.', 'Lot number, location, quantity and age.'], ['Sale', 'A customer order is filled.', 'Nobody knows which lot was sent.', 'Customer, lot, price and margin.'], ['Repeat', 'The customer orders again, or stops.', 'The reason is never written down.', 'Feedback, complaints and the next follow-up.']] },
    { t: 'line', s: 'The insight: the lot number is the thread. It ties a supplier’s promise to a customer’s order.', p: 'So the design starts from the lot, not from the contact. That is what makes a complaint traceable and a margin real.' },
    { c: 3, pose: 'arms', s: 'Each team asks a different question of the same order.', p: 'A useful system gives each of them their own answer without keeping five versions of the truth.' },
    { t: 'ask', title: 'Who needs what', cols: ['The question', 'What the design gives them'], r: [['Owner: are we making money on this lot?', 'Landed cost and margin for every lot'], ['Procurement: who should we buy from?', 'Quotes compared on full cost, quality and reliability'], ['Warehouse: what arrived, and can it leave?', 'Lot, location and a clear hold or release'], ['Sales: what can I promise this customer?', 'Released stock and expected arrivals'], ['Accounts: what do we owe, and who owes us?', 'Payments tied to orders on both sides']] },
    { c: 4, s: 'The cheapest quote is not always the cheapest spice.', p: 'Freight, duty, testing and rejected goods all land on the final price. Change the view below and watch the winner change.' },
    { t: 'cost' },
    { t: 'choice', title: 'Design choices, and what they cost', r: [['Start with contacts, or with the lot?', 'Start with the lot', 'It takes more discipline when goods arrive. In return, quality, cost and customers can be traced together.'], ['Buy a standard CRM, or build one?', 'Test the process first', 'A shared sheet can prove the steps cheaply. Only then is it clear what a tool must do.'], ['Automate decisions, or prepare them?', 'Prepare them', 'The system compares and warns. A person approves the supplier and releases the lot.']] },
    { c: 5, s: 'Where AI helps: ask the documents, and get the source with the answer.', p: 'Contracts, quotes and lab reports hold answers that are slow to find. Retrieval-augmented generation (RAG) finds the right passage first, then lets a language model answer from it.' },
    { t: 'rag' },
    { t: 'choice', title: 'Release plan', r: [['First', 'Suppliers, quotes, purchase orders and lots', 'Without these, nothing later can be traced.'], ['Then', 'Shipments, documents, quality and stock', 'Adds the hold-or-release gate before anything is sold.'], ['After that', 'Customers, orders, margin and follow-ups', 'Now the CRM knows both halves of the business.'], ['Last', 'Document search with RAG', 'It is only as good as the records beneath it, so it comes last.']] },
    { c: 6, pose: 'point', s: 'It is a design, not a result.', p: 'There is no before-and-after number here, because the process has not been run yet.' },
    { t: 'state', yes: ['Process mapped from need to repeat order', 'Roles and requirements defined', 'Landed cost comparison designed', 'Release plan and the place for RAG'], no: ['Owner’s review of the process', 'Trial with real orders', 'System build', 'Measured results'] },
    { c: 7, s: 'Procurement, supply chain and sales are one process with three names.', p: 'The technology is the easier part. The harder part is getting everyone to agree on what one lot is, who can release it and what it really cost.' }
  ]
},
{
  id: 'ai-delivery', n: 'AI Operating Model', kind: 'Concept presentation, October 2026', svg: 'loop',
  h: 'AI entered every role. The way we work did not change.',
  q: 'Are we using AI to speed up the old workflow, or redesigning the workflow because AI exists?',
  facts: [['My part', 'Research, diagnosis and the proposed operating model'], ['Setting', 'A concept for software teams: PM, BA, design, development and QA'], ['Status', 'Proposal. Not piloted or measured']],
  ch: [
    { c: 0, pose: 'phone', s: 'AI arrived in every role at once. The rules for using it did not.', p: 'Product, analysis, design, development and QA can all produce work faster with AI. I wanted to know what that does to the system around them.' },
    { c: 1, s: 'Speed in one role can become a bottleneck in the next.', p: 'Code arrives faster than anyone can review it. Prototypes set expectations before the experience is agreed. I called the result an alignment tax.' },
    { t: 'gaps', s: 'Five ways a team pays it.', r: ['Several versions of the same requirement', 'Prototypes that drift past design ownership', 'AI answers without the project’s context', 'Fast code, manual testing', 'No clear owner for what AI produced'], p: 'The problem is not too much AI. It is AI without a shared workflow, boundaries and gates.' },
    { c: 2, s: 'I studied tools by the job they do, not by the hype around them.', p: 'I read official product documentation across discovery, requirements, design, development and testing, and used the NIST AI Risk Management Framework for governance.', slim: 1 },
    { c: 3, pose: 'arms', s: 'AI sits inside every stage. A named person still owns it.', p: 'The model keeps work flowing and makes each decision visible.', slim: 1 },
    { t: 'flow', w: ['The work', 'Where AI helps', 'Who owns it'], r: [['Discover', 'Client calls, research and feedback.', 'Capture and group what was said.', 'PM and BA'], ['Define', 'Requirements, workflow and acceptance criteria.', 'Draft, then flag conflicts and edge cases.', 'BA'], ['Design', 'Experience, interface and prototype.', 'Explore more options, faster.', 'Designer'], ['Build', 'Code, integration and unit tests.', 'Carry out a bounded, approved task.', 'Developer'], ['Verify', 'Automated checks, exploration and UAT.', 'Generate and maintain repeatable tests.', 'QA'], ['Release', 'Risk review, deployment and monitoring.', 'Summarise the evidence for a decision.', 'PM, tech lead and QA']] },
    { c: 4, s: 'Every AI action needs a clear answer to four questions.', p: 'This is the control layer: small enough to remember, strict enough to use.' },
    { t: 'big', r: [['Context', 'What information may the AI use?'], ['Authority', 'What may it change or execute?'], ['Validation', 'What must a person verify?'], ['Traceability', 'Can we see what changed, why and from which source?']] },
    { c: 5, s: 'Do not roll out twenty tools. Pilot one workflow, measure it, then scale.', slim: 1 },
    { t: 'time', title: 'The adoption plan I proposed', r: [['Weeks 1–2', 'Map', 'Baseline cycle time, rework and defects'], ['Weeks 3–4', 'Pilot', 'One feature through the new flow'], ['Month 2', 'Measure', 'Review effort, escaped defects, lead time'], ['Month 3', 'Scale', 'Shared prompts, permissions and gates']] },
    { c: 6, pose: 'point', s: 'Success is not how much AI we used.', p: 'It is whether the team delivers faster with equal or better quality. This is still a proposal, so that question is open.' },
    { c: 7, s: 'For an analyst, AI moves the work from writing documents to framing problems.', p: 'When a draft takes seconds, the value is in asking the right question, checking the evidence and resolving what is unclear. That is the bridge I want to build.' }
  ]
},
{
  id: 'drape', n: 'Drape by Arathi', kind: 'Independent build for a small business', art: 'd-cal.webp', artAlt: 'Booking calendar of the Drape by Arathi system, with demo data',
  h: 'Never promise two brides the same morning.',
  q: 'How can a draping business take every booking without losing track of time or money?',
  facts: [['My part', 'Requirements, business rules, product and technology decisions'], ['Setting', 'A saree draping and bridal styling business, owned by Arathi'], ['Status', 'Built and tested locally with demo data. Not live yet']],
  ch: [
    { c: 0, pose: 'present', s: 'Every job is a person, a place, a time and a payment.', p: 'Drape by Arathi drapes sarees for weddings and family events. I am building one system for its enquiries, bookings, customers, invoices and expenses.' },
    { t: 'who', r: [['Arathi', 'Owns the business. Needs the whole picture, money included'], ['Her staff', 'Need the day’s work. They should not see payments or income'], ['The customer', 'Needs the right hour and a bill that adds up']] },
    { c: 1, s: 'On a wedding morning, a double booking cannot be fixed.', p: 'So I treated this as a rules problem before a screens problem. The database and its rules came first, because every screen depends on them.' },
    { t: 'big', r: [['Time', 'Two jobs must not overlap, and the travel between them counts.'], ['Money', 'An advance, a part payment and a cancellation must still add up.'], ['Records', 'Practice data must never touch a real customer.']] },
    { c: 2, s: 'Follow one booking from the first message to the last payment, and the gaps appear.', p: 'Six steps, each with its own way to go wrong.', slim: 1 },
    { t: 'flow', r: [['Enquiry', 'A message arrives from Instagram, WhatsApp or a referral.', 'It is forgotten.', 'Every enquiry has a stage and a follow-up date.'], ['Booking', 'The date and hour are promised.', 'It clashes with another job.', 'Overlaps are blocked, including time between jobs.'], ['Event', 'The draping happens.', 'Staff miss a detail, or see too much.', 'Staff see the job. Money stays with the admin.'], ['Invoice', 'The customer gets a bill.', 'Two bills exist for one job.', 'One active invoice for each booking.'], ['Payment', 'An advance, then the balance.', 'It is entered twice, or dated tomorrow.', 'Duplicates, overpayments and future dates are refused.'], ['Report', 'What came in, and from where?', 'Demo figures mix with real ones.', 'Demo records are kept apart and can be cleared safely.']] },
    { t: 'gaps', s: 'The first version passed all 44 checks. A closer review still found six gaps.', r: ['Demo and real records could mix', 'An approved override could be used again', 'Cancelling an invoice left the balance wrong', 'A payment could be dated in the future', 'Travel time between jobs was not enforced', '“Today” could be the wrong day in India'], p: 'I asked for all six to be fixed, each with its own test, before any screen was built.' },
    { c: 3, pose: 'arms', s: 'The owner knows how the business runs. My job is to turn that into rules a system can keep.', p: 'Where I did not have her answer, I did not hide it inside the code. Each one has a safe starting value and stays on a list.' },
    { t: 'ask', title: 'Still open with Arathi', cols: ['The question', 'The starting point until she answers'],
      r: [['How many bookings can you take in a day?', 'One. It can be changed in settings'], ['How much time do you need between jobs?', '60 minutes. It can be changed in settings'], ['Should a tentative booking hold the date?', 'No. It shows on the calendar and does not block it'], ['Can staff see phone numbers and prices?', 'Yes for customers and the price list. No for payments and income']] },
    { t: 'who', r: [['Arathi', 'Owns the business and has the final say on how it runs'], ['Me', 'Set the business rules, chose the technology, defined what had to be tested and asked for proof at each stage', 1], ['AI coding assistant', 'Wrote the code and the tests to those requirements, and reported what was unfinished']] },
    { c: 4, s: 'Block it by default. Let one person overrule it, and make them say why.', p: 'Real life has exceptions, so a hard “no” could push people to work around the system. Only the admin can override, a written reason is required, and it is logged.' },
    { t: 'try' },
    { t: 'choice', title: 'Choices, and what they cost', r: [['Start again on a new kind of database, or keep PostgreSQL?', 'Keep PostgreSQL', 'Bookings, invoices and payments depend on each other, and the tested rules already lived there.'], ['Free website hosting, or AWS Amplify?', 'AWS Amplify', 'The free hosting plan does not allow commercial use. Amplify needs more setup.'], ['Go live quickly, or test everything first?', 'Test first', 'No charges and no launch without approval. It is slower, and Arathi has not used it for real yet.']] },
    { c: 5, s: 'From a rule on paper to a screen someone can use at 5 am.', p: 'These are the real screens. Every name and amount is fictional.', slim: 1 },
    { t: 'shots', r: [['d-dash.webp', 'Dashboard', 'Open dates for the next 30 days, then what needs attention today.'], ['d-enq.webp', 'Enquiries', 'Each one sits in a stage, and overdue follow-ups are marked.'], ['d-cal.webp', 'Calendar', 'Each day shows confirmed bookings against the daily limit.'], ['d-book.webp', 'Booking', 'Appointment, services, payments and balance in one place.'], ['d-inv.webp', 'Invoice', 'Paid and owed, with a PDF to share.'], ['d-rep.webp', 'Reports', 'Which services, sources and months bring the work.']] },
    { t: 'nums', r: [['44', 'checks on the first database'], ['6', 'gaps found in review'], ['151', 'database tests passing after the fixes'], ['22', 'full journeys tested in the browser, for both roles']] },
    { c: 6, pose: 'point', s: 'It works in testing. It has not met a real wedding day.', p: 'I have not measured how Arathi works today, so there is no “hours saved” here. This is what the system can do, and what is still missing.' },
    { t: 'state', yes: ['Blocks overlapping jobs', 'Keeps staff away from payments and income', 'Keeps every balance tied to its booking', 'Records who overruled a rule, and why'], no: ['Live deployment', 'Arathi’s answers and her real services and prices', 'Testing in Safari and Firefox', 'Results from real use'] },
    { c: 7, s: 'Passing every test only proves you asked those questions.', p: 'The six gaps came from asking new ones. Next time I would sit with the owner and walk through a real week before the first table is designed. That is also the next step here.' }
  ]
},
{
  id: 'healthcare', n: 'Healthcare Operations', kind: 'Self-directed learning project', art: null, artAlt: '',
  h: '55,500 records. The first question is whether to believe them.',
  q: 'What can a hospital manager safely decide from this data, and what should they leave alone?',
  facts: [['My part', 'The questions, the data checks and the analysis'], ['Setting', 'A practice dataset. No hospital, client or real patient'], ['Status', 'SQL and Python stages done. Dashboard not started']],
  ch: [
    { c: 0, pose: 'data', s: 'There is no client here. I treated the data as if there were one.', p: 'The dataset has 55,500 hospital admissions and 15 columns, covering patients, stays, insurance and billing. I chose it to practise the full path from raw file to a decision someone could defend.' },
    { c: 1, s: 'Nothing was missing. That made it easy to trust too soon.', p: 'Every cell was filled in. A file like that looks clean, and it is tempting to go straight to charts. A repeated record or an impossible bill would then shape every average without anyone noticing.' },
    { c: 2, s: 'So I checked the file before I asked it anything.', p: 'Every dot below is one record.', slim: 1 },
    { t: 'dots' },
    { t: 'line', s: 'A negative bill could be a refund, an adjustment or a mistake. The data does not say which.', p: 'So those 108 stay marked as an open question. Deleting them quietly would have been the easy answer, and a wrong one to present as fact.' },
    { t: 'cols', title: 'Fifteen columns, four kinds of question', note: 'Choose a question to see which columns can answer it.',
      cols: ['Name', 'Age', 'Gender', 'Blood type', 'Medical condition', 'Date of admission', 'Doctor', 'Hospital', 'Insurance provider', 'Billing amount', 'Room number', 'Admission type', 'Discharge date', 'Medication', 'Test results'],
      r: [['How long do people stay?', [5, 12, 11, 4], 'Length of stay is not a column. It comes from two dates, so both have to make sense first.'], ['Where does the billing come from?', [9, 8, 11, 4, 7], 'This is where duplicates and negative bills do the most damage.'], ['Who is being treated, and for what?', [1, 2, 4, 13, 14], 'It describes patients. It cannot show why something happened.'], ['Which records are the same?', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], 'An exact duplicate has to match on all fifteen.']] },
    { c: 3, pose: 'phone', s: 'With no team around me, I worked for one reader: the manager who has to act.', p: 'I did not have stakeholders to interview, so I am not claiming any. Instead, I hold every query to the same five questions.' },
    { t: 'five', r: ['What is the business question?', 'Why does anyone need the answer?', 'What does the result say?', 'What decision could it change?', 'How would I explain it to management?'] },
    { c: 4, s: 'Clean first. Explore second. Chart last.', p: 'Each tool has one job, and each stage only starts when the one before it can be trusted.' },
    { t: 'flow', w: ['What happens', 'The risk', 'How I handled it'], r: [['Raw file', 'One CSV with 55,500 rows and 15 columns.', 'It looks complete, so nobody checks it.', 'Count first: rows, columns and empty cells.'], ['SQL Server', 'Cleaning and business questions.', 'Repeats inflate every total.', '534 exact duplicate rows identified before analysis.'], ['Python', 'Exploration, statistical tests and charts.', 'A pattern gets read as a cause.', 'Test it, and say what the data cannot show.'], ['Power BI', 'A dashboard for the manager. This is next.', 'A polished chart hides a weak number.', 'Not started. The checks above come with it.']] },
    { t: 'choice', title: 'Constraints that shaped it', r: [['SQL Server does not run directly on a Mac', 'I ran it in Docker', 'It works, with extra setup and some errors that Windows guides do not mention.'], ['Power BI’s desktop app needs Windows', 'Build the dashboard in the browser', 'Possible, with fewer features. That is the plan for the next stage.'], ['The data is made for practice', 'Show the method, not medical claims', 'Nothing here says anything about a real hospital.']] },
    { c: 5, s: 'The first load failed. The guide was written for a different system.', p: 'An option in the usual SQL Server import command is not supported on Linux, which is what runs inside Docker. The data was fine. The setting was not.' },
    { t: 'nums', r: [['55,500', 'records checked'], ['534', 'exact duplicate rows'], ['108', 'negative billing amounts'], ['0', 'empty cells at the start']] },
    { c: 6, pose: 'point', s: 'The checks are done. The findings are not published yet.', p: 'I want to be able to explain and defend every number before it goes on this page.' },
    { t: 'state', yes: ['Data loaded and checked', 'Cleaning and analysis in SQL Server', 'Exploration and statistical tests in Python'], no: ['Power BI dashboard', 'Published findings', 'A reason for the 108 negative bills'] },
    { c: 7, s: 'The first result of an analysis is knowing what not to trust.', p: 'Technically, I learned to run SQL Server where it was not designed to run. As an analyst, I learned that “the data does not say” is a useful answer when it stops a bad decision.' }
  ]
},
{
  id: 'kerala-grocery', n: 'Kerala Grocery', kind: 'My own product', art: 'k-home.jpg', artAlt: 'Kerala Grocery home screen in Malayalam',
  h: 'The kitchen speaks Malayalam. The list should too.',
  q: 'Can a shopping list work the way a Kerala home already does?',
  facts: [['Setting', 'My own product, not client work'], ['Status', 'Live and free, with no sign-up'], ['Languages', 'Malayalam and English']], url: 'https://keralagrocery.in', go: 'Open keralagrocery.in',
  ch: [
    { c: 0, pose: 'phone', s: 'One person knows what is running out. Another person is at the shop.', p: 'Kerala Grocery is a shopping list for that moment. It is a short story because the product is small on purpose.' },
    { c: 1, s: 'A list can fail in the language, in the handover or in the signal.', p: 'So the question was not “which features?”. It was “where does the list break between the kitchen and the shop?”' },
    { c: 4, s: 'Each feature had to repair one break.', slim: 1 },
    { t: 'choice', title: 'From need to feature', r: [['I think of it in Malayalam', 'Two languages, and Manglish search', 'Type a Malayalam word in English letters and still find the item.'], ['How much do we usually buy?', '305+ items with photos and usual quantities', 'Choosing is quicker than typing, and a photo avoids the wrong item.'], ['Someone else is shopping', 'Send it on WhatsApp', 'The list goes to an app people already have. No account needed.'], ['There is no signal in the shop', 'It works offline', 'The list still opens without a connection.'], ['I know the dish, not the ingredients', 'AI help', 'A dish, a recipe or a YouTube link becomes a list.']] },
    { c: 5, s: 'What it looks like in the hand.', slim: 1 },
    { t: 'shots', r: [['k-home.jpg', 'Home', 'Categories, photos and Malayalam names.'], ['k-ai.jpg', 'From a dish to a list', 'Start with what you want to cook.']] },
    { c: 6, pose: 'point', s: 'It is live and anyone can use it.', p: 'I do not have usage numbers to show, so I am not claiming any. The next useful question is how often a list made at home is finished at the shop.' }
  ]
}];

// line drawings for the two design projects
const ART = {
  chain: `<svg viewBox="0 0 900 560"><path pathLength="1" d="M60 420C160 420 150 300 250 300S350 400 440 380 520 190 620 200 700 330 840 130"/>${[['Need', 60, 420], ['Quotes', 160, 356], ['Order', 250, 300], ['Shipment', 345, 352], ['Quality', 440, 380], ['Stock', 530, 266], ['Sale', 620, 200], ['Repeat', 840, 130]].map(([t, x, y], i) => `<g style="--i:${i}"><circle cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y - 28}">${t}</text></g>`).join('')}</svg>`,
  loop: `<svg viewBox="0 0 900 560"><path pathLength="1" d="M450 90C640 90 780 170 780 280S640 470 450 470 120 390 120 280 260 90 450 90Z"/>${[['Discover', 450, 90], ['Define', 745, 185], ['Design', 745, 375], ['Build', 450, 470], ['Verify', 155, 375], ['Release', 155, 185]].map(([t, x, y], i) => `<g style="--i:${i}"><circle cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y - 28}">${t}</text></g>`).join('')}<text class="mid1" x="450" y="290">People own every gate</text></svg>` };
// figures calculated from the project's synthetic data: [step, orders, average hours, path]
const PATH = [['Order received to credit check', 500, 3.5, 'all'], ['Credit check to approved', 394, 2.3, 'straight'], ['Credit check to hold', 106, 2.5, 'hold'], ['On hold until approved', 106, 47.9, 'hold'], ['Approved to picked', 500, 13.9, 'all'], ['Picked to delivered', 500, 20.6, 'all'], ['Delivered to invoice', 500, 6.4, 'all'], ['Invoice until rejected', 76, 31.2, 'rework'], ['Rejected to corrected', 76, 29, 'rework'], ['Corrected to new invoice', 76, 3.4, 'rework']];
const ROUTES = { all: ['All orders', 'All 500 orders, with every route shown.'], straight: ['Straight through, 335', '335 orders went straight through, with no hold and no rejected invoice.'], hold: ['Credit hold, 106', '106 orders were held for 47.9 hours on average. That is twice the sample target of 24 hours.'], rework: ['Invoice rework, 76', '76 orders had an invoice rejected. The loop added about 64 hours on average before a new invoice went out.'] };
const BOT = [['How long do credit holds take, and what should we do?', ['Coordinator: needs data and rules', 'Analyst: runs the step-time function', 'Advisor: searches the credit hold rule'], 'Holds take 47.9 hours on average across 106 orders, against a sample target of 24. Record the reason, name one reviewer, escalate after 24 hours, then approve, ask for part payment or reject.', 'Source: order data and credit_hold.md'], ['How many orders are on hold now?', ['Coordinator: needs data only', 'Analyst: counts open orders by stage'], 'None. Every order in the data has been paid.', 'Source: order data'], ['Which area is slowest at credit approval?', ['Runs the area comparison function'], 'All four areas take 2.2 to 2.4 hours. That is a gap of about 12 minutes, so there is no real difference to act on.', 'Source: order data. The AI listed three “slowest” areas. The conclusion here is the corrected reading.']];
// sample suppliers and documents, invented for the two demos
const SUP = [['Supplier A', 480, 40, 98, 8], ['Supplier B', 505, 36, 101, 2], ['Supplier C', 520, 30, 104, 1]];
const DOCS = [['Contract, Supplier B', 'Moisture must not exceed 12.5% on arrival. The buyer may reject the lot above this limit.', 'moisture limit reject specification contract agreed quality maximum'], ['Lab report, Lot 014', 'Lot 014 sampled on arrival. Moisture 13.1%. Foreign matter within limit.', 'moisture lot 014 lab result test pass quality release'], ['Quote, Supplier B', 'Price held for 15 days. Payment 30% in advance, 70% against documents.', 'payment terms advance price valid quote pay'], ['Shipment note, Lot 014', 'Arrived 6 days late. Certificate of origin received, phytosanitary certificate pending.', 'late delay shipment documents missing certificate pending arrive paperwork']];
const ASKS = [['Can we release lot 014?', [1, 0], 'No, hold it. The lab found 13.1% moisture and the contract allows 12.5%. A person should decide whether to reject or renegotiate.'], ['Which papers are missing?', [3], 'The phytosanitary certificate for lot 014 is still pending. The certificate of origin has arrived.'], ['How do we pay Supplier B?', [2], '30% in advance and 70% against documents. The quoted price is held for 15 days.'], ['Will prices rise next year?', [], 'I can’t answer that from these documents. Nothing here covers next year’s prices.']];

/** CaseStudy: renders one study and drives its scroll scenes. */
class CaseStudy {
  static order = ['order-to-cash', 'merchantora', 'merch-crm', 'drape', 'ai-delivery', 'healthcare', 'kerala-grocery'];
  constructor(root, rail, guide, calm) {
    this.root = root; this.rail = rail; this.guide = guide; this.calm = calm; this.on = false;
    setInterval(() => { if (this.on && !this.calm) for (const p of this.pins || []) if (p.seen && !p.held && p.at != null) this.go(p, p.at + 1); }, 3200); addEventListener('scroll', () => this.ask(), { passive: true }); addEventListener('resize', () => { this.fitDots(); this.ask(); });
    rail.addEventListener('click', e => { const b = e.target.closest('button'); if (b) root.querySelector(`#ch${b.dataset.c}`)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); });
    root.addEventListener('click', e => this.click(e)); root.addEventListener('input', e => this.input(e));
  }
  words(t) { return t.split(' ').map(w => `<span class="lw">${w}</span>`).join(' '); }
  open(id) {
    this.guide.hide(); const s = this.s = STUDIES.find(x => x.id == id), i = STUDIES.indexOf(s), nx = STUDIES[(i + 1) % STUDIES.length];
    document.documentElement.dataset.case = id;
    this.root.innerHTML = `<header class="ch-hero" data-pin><div class="ck-in"><p class="kind">${s.kind}</p><h1 class="m">${s.n}</h1><p class="hl m">${s.h}</p></div>${s.svg ? `<div class="art line1 ${id}" aria-hidden="true">${ART[s.svg]}</div>` : s.art ? `<figure class="art ${id}"><img src="${s.art}" alt="${s.artAlt}"></figure>` : '<canvas class="art stars" aria-hidden="true"></canvas>'}</header>
<section class="ask1"><p class="lab">The business question</p><h2 class="m lit">${this.words(s.q)}</h2><dl>${s.facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
${s.ch.map((c, j) => c.t ? this['t_' + c.t](c, j) : this.opener(c)).join('')}
<nav class="nx" aria-label="More projects">${s.url ? `<a class="btn" href="${s.url}">${s.go}</a>` : ''}<a class="big1" href="#${nx.id}"><span class="lab">Next story</span><b class="m">${nx.n}</b><span>${nx.q}</span></a><a class="all" href="#work">All projects</a></nav>`;
    const have = s.ch.filter(c => !c.t).map(c => c.c);
    this.rail.innerHTML = have.map(c => `<button type="button" data-c="${c}"><i></i><span>${CH[c]}</span></button>`).join('');
    const $$ = q => [...this.root.querySelectorAll(q)];
    this.lits = $$('.lit').map(e => ({ e, w: [...e.querySelectorAll('.lw')], n: -1 })); this.ops = $$('.op'); this.pins = $$('.pinned'); this.rev = $$('[data-r]');
    this.io?.disconnect(); this.io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('vis')), { rootMargin: '0px 0px -12% 0px', threshold: .1 }); this.rev.forEach(e => this.io.observe(e));
    this.on = true; this.pose = null; this.fitDots(); if (this.root.querySelector('.try')) this.sim(); if (this.root.querySelector('[data-cost]')) { this.cost(); this.rag(); } if (this.root.querySelector('.bot1')) this.bot(); this.ask();
  }
  close() { this.on = false; delete document.documentElement.dataset.case; document.documentElement.removeAttribute('data-down'); this.rail.classList.remove('on'); this.guide.hide(); }
  ask() { if (this.on) { const y = scrollY, d = y - (this.y || 0); if (Math.abs(d) > 6 || y < 90) { document.documentElement.toggleAttribute('data-down', d > 0 && y > 90); this.y = y; } }
    if (this.on && !this.q) { this.q = 1; requestAnimationFrame(() => { this.q = 0; if (this.on) this.draw(); }); } }

  // ---- chapter openers and scenes ----
  opener(c) { return `<section class="op ${c.pose ? 'withg' : ''} ${c.slim ? 'slim' : ''}" id="ch${c.c}" data-c="${c.c}" ${c.pose ? `data-pose="${c.pose}"` : ''}><p class="cn"><b class="m">${c.c + 1}</b><span>${CH[c.c]}</span></p><h2 class="m lit">${this.words(c.s)}</h2>${c.p ? `<p class="bd" data-r>${c.p}</p>` : ''}</section>`; }
  t_who(c) { return `<section class="who3">${c.r.map(([a, b, me]) => `<div data-r class="${me ? 'me1' : ''}"><h3 class="m">${a}</h3><p>${b}</p></div>`).join('')}</section>`; }
  t_big(c) { return `<section class="big3">${c.r.map(([a, b], i) => `<div data-r style="--k:${i}"><h3 class="m">${a}</h3><p>${b}</p></div>`).join('')}</section>`; }
  t_ask(c) { return `<section class="tbl"><h3 class="m tt">${c.title}</h3><div class="hd" aria-hidden="true"><span>${c.cols[0]}</span><span>${c.cols[1]}</span></div>${c.r.map(([a, b]) => `<div class="rw" data-r><p class="m">${a}</p><p>${b}</p></div>`).join('')}</section>`; }
  t_choice(c) { return `<section class="cho"><h3 class="m tt">${c.title}</h3>${c.r.map(([a, b, d]) => `<div data-r><p class="qz">${a}</p><p class="m an">${b}</p><p class="wy">${d}</p></div>`).join('')}</section>`; }
  t_line(c) { return `<section class="ln1"><h3 class="m lit">${this.words(c.s)}</h3><p data-r>${c.p}</p></section>`; }
  t_gaps(c) { return `<section class="gps"><h3 class="m lit">${this.words(c.s)}</h3><ol>${c.r.map(x => `<li data-r><span>${x}</span></li>`).join('')}</ol><p data-r>${c.p}</p></section>`; }
  t_five(c) { return `<section class="fiv"><ol>${c.r.map((x, i) => `<li data-r class="m" style="--k:${i}">${x}</li>`).join('')}</ol></section>`; }
  t_nums(c) { return `<section class="nms">${c.r.map(([a, b]) => `<div data-r><b class="m">${a}</b><span>${b}</span></div>`).join('')}</section>`; }
  t_state(c) { return `<section class="sta"><div><h3 class="m tt">Done</h3><ul class="y">${c.yes.map(x => `<li data-r>${x}</li>`).join('')}</ul></div><div><h3 class="m tt">Not yet</h3><ul class="o">${c.no.map(x => `<li data-r>${x}</li>`).join('')}</ul></div></section>`; }
  t_time(c) { return `<section class="tim pinned" data-k="time" style="--n:${c.r.length}"><div class="stk"><h3 class="tt m">${c.title}</h3><div class="rl"><i class="ba"></i>${c.r.map(([a, b, d]) => `<div class="tp"><b class="m">${a}</b><strong>${b}</strong><span>${d}</span></div>`).join('')}</div></div></section>`; }
  t_compare(c) { return `<section class="cmp" style="--x:50%"><figure><img src="${c.a}" alt="${c.la} of the home page" width="1440" height="900"><div class="ov"><img src="${c.b}" alt="${c.lb} of the home page" width="1440" height="900"></div><i class="hl2"></i><input type="range" min="0" max="100" value="50" aria-label="Compare the two versions"></figure><p><span>${c.lb}</span><span>${c.la}</span></p></section>`; }
  t_shots(c) { return `<section class="sho pinned" data-k="shots" style="--n:${c.r.length}"><div class="stk"><div class="fr">${c.r.map(([a, b]) => `<img src="${a}" alt="${b} screen" loading="lazy">`).join('')}</div><div class="cp">${c.r.map(([, b, d]) => `<div><h3 class="m">${b}</h3><p>${d}</p></div>`).join('')}</div><div class="tabs" role="group" aria-label="Screens">${c.r.map(([, b], i) => `<button type="button" data-f="${i}">${b}</button>`).join('')}</div></div></section>`; }
  t_flow(c, j) { const w = c.w || ['What happens', 'What can go wrong', 'The rule']; return `<section class="flo pinned" data-k="flow" data-j="${j}" style="--n:${c.r.length}"><div class="stk"><div class="nds" role="group" aria-label="Steps"><i class="ba"></i>${c.r.map(([a], i) => `<button type="button" data-f="${i}"><i></i><span>${a}</span></button>`).join('')}</div><div class="pnl">${c.r.map(([a, b, d, e]) => `<div><h3 class="m">${a}</h3><dl><div><dt>${w[0]}</dt><dd>${b}</dd></div><div class="bad1"><dt>${w[1]}</dt><dd>${d}</dd></div><div class="ok1"><dt>${w[2]}</dt><dd>${e}</dd></div></dl></div>`).join('')}</div></div></section>`; }
  t_merge(c) { return `<section class="mrg pinned" data-k="merge"><div class="stk"><h3 class="m tt">${c.title}</h3><div class="two"><ul class="l1">${c.a.map(([t, k]) => `<li data-k="${k}"><span>${t}</span></li>`).join('')}</ul><svg aria-hidden="true"></svg><ul class="r1 m">${c.b.map(t => `<li>${t}</li>`).join('')}</ul></div><p class="nt">${c.note}</p></div></section>`; }
  t_dots() { return `<section class="dts pinned" data-k="dots"><div class="stk"><canvas role="img" aria-label="55,500 dots, one for each record. 534 are marked as exact duplicates and 108 as negative bills."></canvas><div class="cp"><div><b class="m">55,500</b><p>records, one dot each</p></div><div><b class="m">534</b><p>are exact copies of another row</p></div><div><b class="m">108</b><p>have a bill below zero</p></div></div><p class="nt">The marked dots show the amounts, not their real position in the file.</p></div></section>`; }
  t_cols(c, j) { return `<section class="cls" data-j="${j}"><h3 class="m tt">${c.title}</h3><p class="nt">${c.note}</p><div class="qs" role="group" aria-label="Questions">${c.r.map(([a], i) => `<button type="button" data-q="${i}" aria-pressed="${!i}">${a}</button>`).join('')}</div><ul class="m">${c.cols.map((t, i) => `<li class="${c.r[0][1].includes(i) ? 'hit' : ''}">${t}</li>`).join('')}</ul><p class="an2" aria-live="polite">${c.r[0][2]}</p></section>`; }
  t_try() { return `<section class="try"><h3 class="m tt">Try to double-book the morning</h3><p class="nt">One job is confirmed from 9 to 11 am, with 60 minutes kept free on each side. Slide a new two-hour job along the day.</p>
<div class="day"><div class="bf"></div><div class="jb a1">Confirmed job</div><div class="jb b1">New job</div><div class="hr">${[5, 8, 11, 14, 17, 21].map(h => `<span style="left:${(h - 5) / 16 * 100}%">${h > 12 ? h - 12 + ' pm' : h + ' am'}</span>`).join('')}</div></div>
<label class="sl"><span>New job starts at <b class="tm"></b></span><input type="range" min="300" max="1140" step="15" value="630"></label>
<div class="rol" role="group" aria-label="Who is booking?"><button type="button" data-role="staff" aria-pressed="true">I’m staff</button><button type="button" data-role="admin" aria-pressed="false">I’m the admin</button></div>
<p class="vd m" aria-live="polite"></p><div class="rs1" hidden><label>Reason for the override<input type="text" maxlength="90" placeholder="Same venue, no travel needed"></label><button type="button" class="btn" data-over>Override and log it</button></div><p class="nt">A small model of the rule for this page, not the app itself.</p></section>`; }

  t_path() { return `<section class="pth"><h3 class="m tt">Where the time goes</h3><div class="rol" role="group" aria-label="Choose a route">${Object.entries(ROUTES).map(([k, [t]], i) => `<button type="button" data-path="${k}" aria-pressed="${!i}">${t}</button>`).join('')}</div><ol>${PATH.map(([t, n, h, k]) => `<li class="p-${k}" data-r><span>${t}</span><i><b style="width:${h / 47.9 * 100}%"></b></i><strong class="m">${h} h</strong><small>${n} orders</small></li>`).join('')}</ol><p class="vd m" aria-live="polite">${ROUTES.all[1]}</p><p class="nt">Average hours at each step. 17 orders had both a hold and a rejected invoice.</p></section>`; }
  t_area() { return `<section class="cst"><h3 class="m tt">Delivery is slow in one area, not everywhere</h3><div class="brs">${[['Kakkanad', 53.4], ['Vyttila', 12.2], ['Edappally', 11.7], ['Fort Kochi', 11.6]].map(([a, h], i) => `<div class="${i ? '' : 'win'}"><span>${a}</span><i><b style="width:${h / 53.4 * 100}%"></b></i><strong class="m">${h} h</strong></div>`).join('')}</div><p class="nt" style="margin-top:16px">Average hours from picking to delivery. Routes or vehicle capacity could explain it. Those are ideas to check, not findings.</p></section>`; }
  t_bot() { return `<section class="rag bot1"><h3 class="m tt">Follow a question through the copilot</h3><div class="qs" role="group" aria-label="Questions">${BOT.map(([t], i) => `<button type="button" data-bot="${i}" aria-pressed="${!i}">${t}</button>`).join('')}</div><div class="rg"><div><p class="lab">What happens behind the answer</p><ol class="trc"></ol></div><div><p class="lab">What the user sees</p><p class="m ans" aria-live="polite"></p><p class="src"></p></div></div><p class="nt">Shortened from questions tested with the real model. This is a replay, not a live AI.</p></section>`; }
  bot(i = 0) { const x = this.root.querySelector('.bot1'), [, t, a, c] = BOT[i]; x.querySelectorAll('[data-bot]').forEach((b, j) => b.setAttribute('aria-pressed', j == i)); x.querySelector('.trc').innerHTML = t.map((l, j) => `<li style="--k:${j}">${l}</li>`).join(''); const p = x.querySelector('.ans'); p.textContent = a; p.classList.remove('go'); void p.offsetWidth; p.classList.add('go'); x.querySelector('.src').textContent = c; }
  t_cost() { return `<section class="cst"><h3 class="m tt">Compare three quotes</h3><div class="rol" role="group" aria-label="Compare by">${[['price', 'Quoted price'], ['landed', 'Landed cost'], ['usable', 'Cost of usable goods']].map(([k, t], i) => `<button type="button" data-cost="${k}" aria-pressed="${!i}">${t}</button>`).join('')}</div><div class="brs">${SUP.map(a => `<div><span>${a[0]}</span><i><b></b></i><strong class="m"></strong></div>`).join('')}</div><p class="vd m" aria-live="polite"></p><p class="nt">Sample figures in ₹ per kg, made up to show the method. “Usable” spreads the cost of rejected goods over what can be sold.</p></section>`; }
  cost(k = 'price') {
    const x = this.root.querySelector('.cst'), v = SUP.map(([, p, f, d, j]) => k == 'price' ? p : k == 'landed' ? p + f + d : (p + f + d) / (1 - j / 100)), lo = Math.min(...v), w = v.indexOf(lo), L = [...x.querySelectorAll('.brs>div')], base = lo - 40;
    x.querySelectorAll('[data-cost]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cost == k));
    L.forEach((e, i) => { e.classList.toggle('win', i == w); e.querySelector('b').style.width = v[i] / Math.max(...v) * 100 + '%'; e.querySelector('strong').textContent = '₹' + Math.round(v[i]); });
    x.querySelector('.vd').textContent = { price: `${SUP[w][0]} looks cheapest.`, landed: `${SUP[w][0]} still leads after freight, duty and testing.`, usable: `${SUP[w][0]} wins once rejected goods are counted.` }[k];
  }
  t_rag() { return `<section class="rag"><h3 class="m tt">Ask the supplier file</h3><div class="qs" role="group" aria-label="Questions">${ASKS.map(([t], i) => `<button type="button" data-ask="${i}" aria-pressed="false">${t}</button>`).join('')}</div><div class="rg"><div><p class="lab">1. Find the right passages</p><ul>${DOCS.map(([a, b]) => `<li><strong>${a}</strong><span>${b}</span></li>`).join('')}</ul></div><div><p class="lab">2. Answer only from them</p><p class="m ans" aria-live="polite"></p><p class="src"></p></div></div><p class="nt">A simplified demo with made-up documents and prepared answers. It shows the behaviour I would specify: cite the source, and say so when the answer is not there.</p></section>`; }
  rag(i = 0) {
    const x = this.root.querySelector('.rag'), [, d, a] = ASKS[i]; x.querySelectorAll('[data-ask]').forEach((b, j) => b.setAttribute('aria-pressed', j == i));
    x.querySelectorAll('li').forEach((l, j) => l.classList.toggle('hit', d.includes(j))); const p = x.querySelector('.ans'); p.textContent = a; p.classList.remove('go'); void p.offsetWidth; p.classList.add('go'); x.querySelector('.src').textContent = d.length ? 'Source: ' + d.map(j => DOCS[j][0]).join('; ') : 'No matching source, so no answer is invented.';
  }

  // ---- interaction ----
  click(e) {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.f) { const p = b.closest('.pinned'); p.held = true; this.go(p, +d.f); }
    if (d.q) { const x = b.closest('.cls'), r = this.s.ch[x.dataset.j].r[d.q]; x.querySelectorAll('.qs button').forEach(o => o.setAttribute('aria-pressed', o == b)); x.querySelectorAll('li').forEach((l, i) => l.classList.toggle('hit', r[1].includes(i))); x.querySelector('.an2').textContent = r[2]; }
    if (d.bot) this.bot(+d.bot); if (d.path) { const x = b.closest('.pth'); x.dataset.p = d.path; x.querySelectorAll('[data-path]').forEach(o => o.setAttribute('aria-pressed', o == b)); x.querySelector('.vd').textContent = ROUTES[d.path][1]; }
    if (d.cost) this.cost(d.cost); if (d.ask) this.rag(+d.ask);
    if (d.role) { this.role = d.role; this.logged = null; this.sim(); }
    if ('over' in d) { const i = this.root.querySelector('.rs1 input'); if (i.value.trim().length < 4) { i.focus(); this.root.querySelector('.vd').textContent = 'It needs a written reason first.'; return; } this.logged = i.value.trim(); this.sim(); }
  }
  input(e) { const t = e.target; if (t.closest('.cmp')) t.closest('.cmp').style.setProperty('--x', t.value + '%'); if (t.closest('.sl')) { this.logged = null; this.sim(); } }
  sim() {
    const x = this.root.querySelector('.try'), $ = q => x.querySelector(q), v = +$('.sl input').value, f = m => { const h = Math.floor(m / 60); return `${h % 12 || 12}${m % 60 ? ':' + String(m % 60).padStart(2, '0') : ''} ${h < 12 ? 'am' : 'pm'}`; }, pc = m => (m - 300) / 960 * 100 + '%', role = this.role || 'staff';
    const over = v < 660 && v + 120 > 540, near = !over && v < 720 && v + 120 > 480, bad = over || near;
    $('.a1').style.cssText = `left:${pc(540)};width:12.5%`; $('.bf').style.cssText = `left:${pc(480)};width:25%`; $('.b1').style.cssText = `left:${pc(v)};width:12.5%`; $('.b1').classList.toggle('no', bad && !this.logged); $('.tm').textContent = f(v);
    x.querySelectorAll('[data-role]').forEach(b => b.setAttribute('aria-pressed', b.dataset.role == role));
    const vd = $('.vd'); vd.textContent = this.logged ? '' : !bad ? 'Free. This job can be booked.' : `Blocked. ${over ? 'It overlaps a confirmed job.' : 'There is not enough time between the jobs.'} ${role == 'admin' ? 'You can override it with a reason.' : 'Only the admin can override this.'}`; if (this.logged) vd.textContent = `Booked for ${f(v)}. Logged: admin override, “${this.logged}”`;
    vd.className = 'vd m ' + (bad && !this.logged ? 'no' : 'yes'); $('.rs1').hidden = !(bad && role == 'admin' && !this.logged);
  }

  // ---- scroll ----
  draw() {
    const V = innerHeight, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    for (const o of this.lits) { const r = o.e.getBoundingClientRect(); if (r.bottom < -V || r.top > V * 1.2) continue; const n = this.calm ? o.w.length : Math.round(cl((V * .86 - r.top) / (V * .42 + r.height * .4)) * o.w.length); if (n != o.n) { o.n = n; o.w.forEach((w, i) => w.classList.toggle('lt', i < n)); } }
    let cur = null, pose = null, first = this.ops[0]?.getBoundingClientRect(), last = this.root.querySelector('.nx').getBoundingClientRect();
    for (const o of this.ops) { const r = o.getBoundingClientRect(); if (r.top < V * .55) cur = o.dataset.c; if (o.dataset.pose && r.top < V * .9 && r.bottom > 0) pose = o; }
    if (cur !== this.cur) { this.cur = cur; this.rail.querySelectorAll('button').forEach(b => { const c = +b.dataset.c; b.classList.toggle('past', cur != null && c < +cur); b.toggleAttribute('aria-current', b.dataset.c == cur); }); }
    this.rail.classList.toggle('on', !!first && first.top < V * .55 && last.top > V * .8);
    if (pose) this.guide.show(pose.dataset.pose, pose);
    for (const p of this.pins) { const r = p.getBoundingClientRect(), k = p.dataset.k; p.seen = r.top < V * .72 && r.bottom > V * .28; if (k == 'merge' || k == 'time') { if (r.bottom > 0 && r.top < V) this['p_' + k](p, cl((V * .8 - r.top) / (V * (k == 'time' ? .4 : .62)))); } else if (p.i == null) this.go(p, 0); if (k == 'dots' && p.seen && !p.t0) this.play(p); }
  }
  go(p, i) { const k = p.dataset.k; if (k == 'dots') return this.p_dots(p, .001); const n = p.querySelectorAll('[data-f]').length; p.at = i % n; this['p_' + k](p, (p.at + .5) / n); }
  play(p) { p.t0 = performance.now(); const f = t => { if (!this.on || !p.isConnected) return; const q = Math.min(1, (t - p.t0) / 6500); this.p_dots(p, q); if (q < 1) requestAnimationFrame(f); }; this.calm ? this.p_dots(p, 1) : requestAnimationFrame(f); }
  step(p, q, sel) { const L = [...p.querySelectorAll(sel)], i = Math.min(L.length - 1, Math.floor(q * L.length)); if (p.i !== i) { p.i = i; L.forEach((e, j) => { e.classList.toggle('now', j == i); e.classList.toggle('was', j < i); }); return i; } return -1; }
  p_shots(p, q) { const i = this.step(p, q, '.cp>div'); if (i < 0) return; p.querySelectorAll('.fr img').forEach((e, j) => { e.classList.toggle('now', j == i); e.classList.toggle('was', j < i); }); p.querySelectorAll('.tabs button').forEach((b, j) => b.setAttribute('aria-pressed', j == i)); }
  p_flow(p, q) { const n = p.querySelectorAll('.nds button').length; p.style.setProperty('--q', Math.min(1, Math.max(0, (q * n - .5) / (n - 1)))); const i = this.step(p, q, '.pnl>div'); if (i >= 0) p.querySelectorAll('.nds button').forEach((b, j) => { b.classList.toggle('dn', j <= i); b.toggleAttribute('aria-current', j == i); }); }
  p_time(p, q) { const k = q, T = [...p.querySelectorAll('.tp')]; p.style.setProperty('--q', this.calm ? 1 : k); T.forEach((e, i) => e.classList.toggle('now', this.calm || k >= i / (T.length - 1) - .02)); }
  p_merge(p, q) {
    const L = [...p.querySelectorAll('.l1 li')], R = [...p.querySelectorAll('.r1 li')], svg = p.querySelector('svg'), b = svg.getBoundingClientRect(), k = this.calm ? 1 : Math.min(1, q / .82), at = k * (L.length + 1), hit = new Set(); let d = '';
    L.forEach((l, i) => { const on = at > i + .5, t = +l.dataset.k; l.classList.toggle('cut', on && t < 0); l.classList.toggle('kept', on && t >= 0); if (on && t >= 0) { hit.add(t); const a = l.getBoundingClientRect(), z = R[t].getBoundingClientRect(), y1 = a.top + a.height / 2 - b.top, y2 = z.top + z.height / 2 - b.top; d += `M0 ${y1}C${b.width * .5} ${y1} ${b.width * .5} ${y2} ${b.width} ${y2}`; } });
    R.forEach((r, i) => r.classList.toggle('now', hit.has(i))); svg.innerHTML = `<path d="${d}"/>`;
  }
  // 55,500 dots: the base is painted once, the 642 marked ones move
  fitDots() {
    const c = this.root.querySelector('.dts canvas'), h = this.root.querySelector('canvas.stars');
    for (const x of [c, h]) { if (!x) continue; const r = Math.min(2, devicePixelRatio || 1), w = x.clientWidth, H = x.clientHeight; if (!w || (x.W == w && x.Hh == H)) continue; x.W = w; x.Hh = H; x.width = w * r; x.height = H * r; x.r = r;
      const N = 55500, cols = Math.ceil(Math.sqrt(N * w / H)), s = w / cols, base = document.createElement('canvas'); base.width = x.width; base.height = x.height; const g = base.getContext('2d'); g.scale(r, r); g.fillStyle = '#7f95cc'; const z = Math.max(.6, s * .5);
      for (let i = 0; i < N; i++) { g.globalAlpha = .35 + (i * 7919 % 97) / 97 * .5; g.fillRect(i % cols * s, Math.floor(i / cols) * s, z, z); }
      x.base = base; x.s = s; x.cols = cols; x.pts = []; for (let i = 0; i < 642; i++) { const k = (i * 48271 + 1237) % N; x.pts.push([k % cols * s, Math.floor(k / cols) * s, i >= 534]); }
      if (x == h) this.paint(x, .5, 0); }
  }
  paint(c, a, q) {
    const g = c.getContext('2d'), { W, Hh, r } = c; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); const sm = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); }, u = sm((q - .22) / .2), v = sm((q - .62) / .2);
    g.globalAlpha = a * (1 - u * .72); g.drawImage(c.base, 0, 0); g.setTransform(r, 0, 0, r, 0, 0);
    const st = getComputedStyle(document.documentElement), ink = st.getPropertyValue('--ink'), hot = st.getPropertyValue('--blue'), n1 = Math.round(Math.sqrt(534 * 1.4)), gap = Math.min(W * .4, Hh * .4) / n1, x0 = W < 820 ? W * .08 : W * .52, y0 = W < 820 ? Hh * .16 : Hh * .26;
    c.pts.forEach(([x, y, neg], i) => { const e = neg ? v : u; if (!q || !e) return; const j = neg ? i - 534 : i, tx = neg ? x0 + (j % n1) * gap : x0 + (j % n1) * gap, ty = neg ? y0 + (Math.ceil(534 / n1) + 3 + Math.floor(j / n1)) * gap : y0 + Math.floor(j / n1) * gap; g.globalAlpha = e; g.fillStyle = neg ? hot : ink; const z = 2 + e * Math.max(1, gap * .5 - 2); g.fillRect(x + (tx - x) * e, y + (ty - y) * e, z, z); });
  }
  p_dots(p, q) { this.paint(p.querySelector('canvas'), 1, this.calm ? 1 : Math.max(q, .001)); const i = this.calm ? 2 : q < .3 ? 0 : q < .66 ? 1 : 2; p.querySelectorAll('.cp>div').forEach((e, j) => { e.classList.toggle('now', j == i || (this.calm && j <= i)); }); }
}

/** Guide: the same avatar, brought in to open a few chapters. Always silent. */
class Guide {
  constructor(box) { this.b = box; this.c = box.firstElementChild; this.name = null; }
  show(pose, host) { if (this.name == pose && this.b.parentNode == host) return; if (this.b.parentNode != host) { this.b.classList.remove('on'); host.append(this.b); void this.b.offsetWidth; } this.name = pose; this.v ||= new AvatarScene(this.c, (w, h, p) => { const e = AvatarExpressions[p || pose], y = h * .4, g = Math.min((h - y) * e.g / (e.h - e.face[1]), w * .42), side = Math.max(e.face[0], e.w - e.face[0]) * g / e.g; return { x: w * .5 + (e.face[0] - e.w / 2) * g / e.g * .8, y, g: side > w * .62 ? g * w * .62 / side : g, floor: h, soft: h * .16 }; }); this.v.show(pose); this.b.classList.add('on'); }
  hide() { this.name = null; this.b.classList.remove('on'); document.body.append(this.b); }
}

STUDIES.sort((a, b) => CaseStudy.order.indexOf(a.id) - CaseStudy.order.indexOf(b.id));
