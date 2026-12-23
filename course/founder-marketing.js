// Entrepreneurs' courses: course-end messages, brand support offers, legal templates and references between
// courses, written with the marketing review (Oct 2026). Applied by course/adapt.js and learning.js.
//   courseComplete[courseId] = {heading, body, button}: shown when a learner finishes that course.
//   lessons['<module id>.<lesson id>'] = {templates:{links:[{href,label,note,tag}]}, support:{title, body, button}, bridges:[{to, kind, text}]}
export const courseComplete={
 "entrepreneurs-clarify": {
  "heading": "You have finished Clarify",
  "body": "Well done. You now have a clear purpose, vision and mission, a picture of your context and stakeholders, values you can live by, a preferred organisational form, your first objectives and a Theory of Change ready to test. If you have doubts, or want to go deeper into any of it, send me a consult request and we can work on it together.",
  "button": "Send me a consult request"
 },
 "entrepreneurs-organise": {
  "heading": "Organise is complete",
  "body": "Well done. You now know who decides, who does the work and how it will run: your structure and governance, role cards and decision rights, a people plan and the minimum systems you need to start well. If something still feels unclear, or you want help putting it into practice, send me a consult request and we can work through it together.",
  "button": "Request a consultation"
 },
 "entrepreneurs-prove-show": {
  "heading": "Well done, Prove & Show is complete",
  "body": "You now have a MEAL plan that will show what is working, a brand people can recognise and trust, and a communications plan to reach the people your idea needs. If you have questions, or want to go deeper into your evidence, your brand or your communications, send me a consult request and we can work on it together.",
  "button": "Send a consult request"
 },
 "entrepreneurs-protect": {
  "heading": "Congratulations, you have finished Protect!",
  "body": "You now have a first budget and cash flow forecast, financial controls, a legal map, the policies and procedures you need to start safely and a risk register with clear owners. If you have doubts, or want to go deeper into any part of it, send me a consult request and we can work on it together.",
  "button": "Send me a consult request"
 }
};
export const lessons={
 "101.form": {"bridges": [
   {
    "to": "entrepreneurs-organise",
    "kind": "ahead",
    "text": "The form you lean towards here decides who will govern you. In Course 2 · Organise you will design that governance: an advisory group like the bakery's, a board later on, and the decisions co-founders must always take together."
   }
  ],
  "support": {
   "title": "Choosing your legal form?",
   "body": "I have a legal background and help founders compare the options for their idea. Together we can prepare the right questions for local legal advice.",
   "button": "Book a consultation"
  }
 },
 "103.capabilities": {"bridges": [
   {
    "to": "entrepreneurs-clarify",
    "kind": "back",
    "text": "If you took Course 1 · Clarify, your objectives and Theory of Change table are the list to work from: each activity points to a capability you will need. If not, start from the three or four results you most want in your first year."
   }
  ]
 },
 "103.governance": {"support": {
   "title": "Setting up your governance?",
   "body": "I help small founding teams decide who decides what, from an advisory group to a future board. We can design yours together.",
   "button": "Book a consultation"
  }
 },
 "104.contracts": {"support": {
   "title": "Not sure which terms each person needs?",
   "body": "I can help you work out who should be an employee, a contractor or a volunteer, and adapt the agreements to your work. We will also note what to check with a lawyer where you operate.",
   "button": "Talk it through with me"
  }
 },
 "104.onboarding": {},
 "105.compliance-essentials": {"bridges": [
   {
    "to": "entrepreneurs-protect",
    "kind": "ahead",
    "text": "These essentials are deliberately short. In Course 4 · Protect you will turn the ones you need into full policies and procedures, such as safeguarding for 17-year-old trainees and data protection for their records, from templates you adapt to local law."
   }
  ]
 },
 "105.information": {},
 "105.issues": {},
 "106.data-collection": {},
 "106.accountability": {},
 "107.credibility": {},
 "108.storytelling": {},
 "108.website": {"support": {
   "title": "Support with your website",
   "body": "I build websites, brands and designs for purpose-led organisations. If you want a site that presents your brand clearly, along with your documents and presentations, we can decide together how to work.",
   "button": "Book a consultation"
  }
 },
 "108.reputation": {"bridges": [
   {
    "to": "entrepreneurs-protect",
    "kind": "ahead",
    "text": "In Course 4 · Protect you will build a risk register. The crisis scenarios you list here, such as an allergen mistake or a data breach, belong in it, each with an owner, early warning signs and controls that make it less likely."
   }
  ]
 },
 "109.controls": {"bridges": [
   {
    "to": "entrepreneurs-organise",
    "kind": "back",
    "text": "Course 2 · Organise is where you draft your delegation of authority, and its limits become the approval rules here. If you have not written one yet, begin with a single line: who may approve a payment, up to how much, and who checks it."
   }
  ]
 },
 "102.inputs": {
  "bridges": [
   {
    "to": "entrepreneurs-protect",
    "kind": "ahead",
    "text": "In Course 4 · Protect you will cost this list properly. Each input becomes a line in your first-year budget and cash flow forecast, so gaps such as kitchen rent or trainee pay become numbers you can plan for."
   }
  ]
 },
 "102.outcomes": {
  "bridges": [
   {
    "to": "entrepreneurs-prove-show",
    "kind": "ahead",
    "text": "The evidence you note for each outcome is the seed of your indicators. In Course 3 · Prove & Show you will turn signals like 'can run the morning bake without help' into indicators with baselines and targets you track from the pilot."
   }
  ]
 },
 "103.delegation": {
  "bridges": [
   {
    "to": "entrepreneurs-protect",
    "kind": "ahead",
    "text": "In Course 4 · Protect you will use these same limits in your financial controls: who approves a payment, who signs as second signatory and who checks the bank statements each month, so the matrix you draft here keeps money safe."
   }
  ],},
 "104.culture": {
  "bridges": [
   {
    "to": "entrepreneurs-clarify",
    "kind": "back",
    "text": "Course 1 · Clarify asks you to describe each value as behaviour, not a word. If you did, use those descriptions as your test here: if respect means paying trainees for training hours, check that your rotas and pay really do it."
   }
  ],},
 "106.results-framework": {
  "bridges": [
   {
    "to": "entrepreneurs-clarify",
    "kind": "back",
    "text": "If you took Course 1 · Clarify, your Theory of Change table is your starting point: copy across the outputs and outcomes you can monitor in your pilot, keeping their codes. If you did not, Course 1 builds that pathway step by step."
   }
  ]
 },
 "106.meal-plan": {
  "bridges": [
   {
    "to": "entrepreneurs-protect",
    "kind": "ahead",
    "text": "In Course 4 · Protect you will give MEAL its own line in your first-year budget, so the time spent counting loaves, following up trainees and running reviews is paid for and visible, not squeezed in around everything else."
   }
  ],
  "support": {
   "title": "A MEAL plan your team can keep up",
   "body": "I help founders build monitoring and evaluation that a small team can actually run. If you want help with your indicators and plan, send me a consult request.",
   "button": "Book a consultation"
  }
 },
 "107.consistency": {
  "bridges": [
   {
    "to": "entrepreneurs-organise",
    "kind": "back",
    "text": "If you took Course 2 · Organise, add brand decisions to your delegation of authority and RACI: who approves a new name, a partner's logo or a trainee's story. If not, one line naming the brand owner and what they approve is enough to start."
   }
  ],},
 "109.core-budget": {
  "bridges": [
   {
    "to": "entrepreneurs-clarify",
    "kind": "back",
    "text": "If you took Course 1 · Clarify, the inputs in your Theory of Change are your first list of costs, and your objective codes let you set the budget out by objective. If not, list the resources your first year needs before you cost them."
   }
  ],
  "support": {
   "title": "Want help with your first budget?",
   "body": "I work with founders on budgets, cash flow and simple financial controls they can manage. If you want to build yours together, send me a consult request.",
   "button": "Book a consultation"
  }
 },
 "110.whistleblowing": {
  "bridges": [
   {
    "to": "entrepreneurs-prove-show",
    "kind": "back",
    "text": "If you took Course 3 · Prove & Show, you designed a feedback and complaints mechanism for the people you serve. This lesson adds what sits behind it: an independent route for serious concerns such as abuse or fraud, and a record of every incident."
   }
  ]
 },
 "101.objectives": {
  "support": {
   "title": "Want a second pair of eyes on your strategy?",
   "body": "I help founders turn their purpose, vision and objectives into a strategy they can act on. If you want to shape yours together, send me a consult request.",
   "button": "Book a consultation"
  }
 },
 "102.assumptions": {
  "support": {
   "title": "Check your Theory of Change with me",
   "body": "I work with founders on the logic of their Theory of Change, its assumptions and how to test them before launch. If you want help with yours, I am happy to look at it with you.",
   "button": "Book a consultation"
  }
 },
 "105.stack": {
  "support": {
   "title": "Help choosing and setting up your tools",
   "body": "I also build the everyday systems small teams need: shared folders, forms, simple databases and websites. If you want yours set up, let me know.",
   "button": "Book a consultation"
  },},
 "107.visual": {
  "support": {
   "title": "Want help building your brand?",
   "body": "This course gives you what you need, and your work as PDFs. If you want your brand built so your documents, presentations and website all carry it, I can do it for you or with you.",
   "button": "Book a consultation"
  }
 },
 "110.policy-needs": {
  "support": {
   "title": "Help adapting your policies",
   "body": "I have a legal background and help founders work out which policies they need and adapt the templates to their work. Final documents should still be reviewed by a qualified lawyer where you operate.",
   "button": "Book a consultation"
  }
 },
 "101.stakeholders": {},
 "101.values": {},
 "103.board": {},
 "103.roles": {},
 "104.recruitment": {},
 "104.checkins": {},
 "104.volunteers": {},
 "105.finance-overview": {},
 "106.evaluation": {},
 "108.social": {},
 "108.email": {},
 "109.restricted": {"support": {
   "title": "Funding with conditions attached?",
   "body": "I can go through your first grant or donation terms with you, set up a simple funds register and check you can deliver what you promise before you sign.",
   "button": "Book a consultation"
  }
 },
 "109.audit": {},
 "110.risk-register": {}
};
