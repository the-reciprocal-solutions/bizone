// Legal pages. A section is either a plain heading (placeholder, text still to come)
// or { heading, body: [paragraphs] } with full text.
// Have the company's legal adviser review this text before relying on it.

const CO = "Reciprocal Ventures Private Ltd.";
const EMAIL = "info@thereciprocalsolutions.com";

export const LEGAL = {
  terms: {
    title: "Terms & Conditions",
    path: "terms",
    updated: "18 December 2026",
    intro: `These Terms & Conditions ("Terms") are an agreement between you and ${CO} ("we", "us", "our"), the company behind BizOne. They apply when you use thebizone.com, book a demo, or subscribe to and use the BizOne platform on the web or mobile. By creating an account, paying for a plan or using BizOne, you agree to these Terms on behalf of yourself and the business you represent.`,
    sections: [
      {
        heading: "About BizOne",
        body: [
          `BizOne is a cloud-based business management platform offered by ${CO}, India. It brings billing, GST accounting, finance, inventory, purchase, vendors, CRM, credit, HR, attendance, payroll and documents into one system, with WhatsApp alerts and AI features.`,
          "In these Terms, \"you\" or \"customer\" means the business that subscribes to BizOne, and \"users\" means the people you give a BizOne login to.",
        ],
      },
      {
        heading: "Your account",
        body: [
          "You must give us correct business and contact details, and keep them up to date. You are responsible for everything done through your account, including by your users.",
          "Keep passwords private, give each user only the access they need, and remove access for staff who leave. Tell us at once if you think your account has been used without permission.",
        ],
      },
      {
        heading: "Plans and pricing",
        body: [
          "BizOne is priced per user. You can choose a Monthly, Half-yearly or Yearly plan, or a Lifetime plan. The current prices are shown on our website and in your quotation. Prices include or are shown with GST as stated at the time of purchase.",
          "The Lifetime plan is a one-time licence fee that covers the first 3 years of use. From the fourth year, an annual maintenance charge (AMC) of 10% of the licence fee plus GST is payable each year to continue receiving hosting, updates and support.",
          "We may change our prices for future billing periods. We will tell you before a change applies to your renewal. Prices already paid for a current period do not change.",
        ],
      },
      {
        heading: "Billing, renewal and cancellation",
        body: [
          "Fees are payable in advance for each billing period. Monthly, half-yearly and yearly plans renew at the end of each period unless you tell us before the renewal date that you do not wish to continue.",
          "If a payment is not received by its due date, we may remind you and, after reasonable notice, suspend access until the payment is made. Your data is kept safe during a suspension.",
          "You can cancel at any time by writing to us. Cancellation takes effect at the end of the period you have already paid for. Fees already paid are not refundable, except where the law requires a refund or we agree to one in writing.",
          "Adding users during a billing period is charged for the remaining part of that period, or as agreed in your quotation.",
        ],
      },
      {
        heading: "Demo and trial",
        body: [
          "We may offer a free demo or trial. A trial is for evaluation only, may have limits, and ends on the date we tell you. Data entered during a trial may be deleted if you do not subscribe.",
        ],
      },
      {
        heading: "Data migration, onboarding and training",
        body: [
          "Where included in your plan or quotation, our team will move your data from Tally, Excel, paper records or other software, set up BizOne for your business and train your users.",
          "You agree to give us complete and accurate source data and to check the migrated balances and records with us before going live. We take care to migrate data correctly, but you remain responsible for confirming that your opening balances and records are right.",
          "Customisation or work beyond the agreed scope may be charged separately, as agreed with you in advance.",
        ],
      },
      {
        heading: "Your data",
        body: [
          "All business data you or your users enter into BizOne, or that we migrate for you, belongs to you. You give us permission to store, process, back up and display it only as needed to provide BizOne, support you and meet legal requirements.",
          "You are responsible for the accuracy of your data, for having the right to enter the personal details of your customers, suppliers and employees, and for following the laws that apply to your business, including GST and labour laws.",
          "How we handle personal information is explained in our Privacy Policy, which forms part of these Terms.",
        ],
      },
      {
        heading: "WhatsApp alerts and messages",
        body: [
          "If you switch them on, BizOne sends WhatsApp alerts and reports to the numbers you set up, and payment reminders to your customers on your behalf. You are responsible for having your customers' permission to message them and for the content you choose to send.",
          "WhatsApp messages are delivered through third-party messaging services under Meta's terms. Delivery can be delayed or fail for reasons outside our control, so do not rely on WhatsApp alerts alone for critical deadlines.",
        ],
      },
      {
        heading: "BizOne AI features",
        body: [
          "BizOne AI gives answers, suggestions, forecasts and automatic entries based on your business data. These are generated automatically and may not always be accurate or complete.",
          "AI output is a guide, not professional advice. Check important figures and actions before relying on them, and consult your accountant or adviser for tax, legal and financial decisions. Entries made by voice or text commands are shown for your confirmation before they are saved.",
        ],
      },
      {
        heading: "GST, tax and compliance",
        body: [
          "BizOne helps you prepare GST invoices, returns data and reports. You and your accountant remain responsible for the correctness of your tax filings, payments and records, and for filing them on time with the authorities.",
        ],
      },
      {
        heading: "Acceptable use",
        body: [
          "You agree not to use BizOne for anything unlawful or fraudulent; not to send spam or messages people have not agreed to receive; not to upload harmful code or try to break, overload or gain unauthorised access to BizOne; not to copy, resell or reverse-engineer BizOne; and not to share logins between people.",
          "We may suspend an account that breaks these rules or puts other customers or our systems at risk. Where possible, we will tell you first and give you a chance to fix the problem.",
        ],
      },
      {
        heading: "Service availability and support",
        body: [
          "We work to keep BizOne available and secure, and we keep regular backups. Like any online service, BizOne may sometimes be unavailable because of maintenance, updates, internet or provider issues, or events outside our control. We try to schedule planned maintenance at quiet times.",
          "Support is available by phone, WhatsApp and email during our business hours. We may improve, change or add features over time; we will not remove a core feature you are paying for during your current billing period without telling you.",
        ],
      },
      {
        heading: "Intellectual property",
        body: [
          `BizOne, its software, design, logos and content belong to ${CO}. Your subscription gives you a limited, non-transferable right to use BizOne for your own business during your plan. It does not transfer ownership of BizOne to you.`,
          "If you send us suggestions or feedback, we may use them to improve BizOne without any obligation to you.",
        ],
      },
      {
        heading: "Confidentiality",
        body: [
          "We treat your business data and information as confidential and use it only to provide BizOne to you. You agree to keep confidential any non-public information about BizOne that we share with you, such as pricing quotations made only for you.",
        ],
      },
      {
        heading: "Limitation of liability",
        body: [
          "BizOne is provided with reasonable care and skill, but we do not promise that it will be free of every error or interruption. To the extent the law allows, we are not responsible for indirect or consequential losses, such as loss of profit, business or goodwill, or for losses caused by incorrect data entered by you, decisions based on AI suggestions, or events outside our reasonable control.",
          "To the extent the law allows, our total liability for any claim relating to BizOne is limited to the fees you paid us for BizOne in the 12 months before the claim arose.",
        ],
      },
      {
        heading: "Termination and data export",
        body: [
          "You can stop using BizOne by cancelling as described above. We can end or suspend your account if you seriously or repeatedly break these Terms or do not pay fees after reasonable notice.",
          "When your subscription ends, you can ask us to export your business data in a standard format within 30 days. After that, we may delete your data from our systems, except records we must keep by law, as explained in our Privacy Policy.",
        ],
      },
      {
        heading: "Changes to these terms",
        body: [
          "We may update these Terms as BizOne grows or the law changes. The latest version is always on this page with the date it was last updated. If we make an important change, we will tell customers by email or inside BizOne before it takes effect. Continuing to use BizOne after that means you accept the updated Terms.",
        ],
      },
      {
        heading: "Governing law and disputes",
        body: [
          "These Terms are governed by the laws of India. We will first try to resolve any dispute by talking with you. If it cannot be resolved, the courts at Coimbatore, Tamil Nadu will have exclusive jurisdiction.",
        ],
      },
      {
        heading: "Contact us",
        body: [
          `${CO} · Email: ${EMAIL} · Phone: +91 97915 97993 · WhatsApp: +91 82203 81302 · Websites: thebizone.com and thereciprocalsolutions.com.`,
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    path: "privacy-policy",
    updated: "18 December 2026",
    intro: `This Privacy Policy explains how ${CO} ("we", "us", "our"), the company behind BizOne, collects, uses, stores and protects information when you visit thebizone.com, contact us, or use the BizOne business management platform on the web or mobile. In short: your business data belongs to you, we use it only to run BizOne for you, and we never sell it.`,
    sections: [
      {
        heading: "Who we are",
        body: [
          `BizOne is a business management platform for small and medium businesses, offered by ${CO}, India. It brings billing, GST accounting, finance, inventory, purchase, vendors, CRM, credit, HR, attendance, payroll and documents into one system.`,
          `For any privacy question, write to ${EMAIL} or call +91 97915 97993.`,
        ],
      },
      {
        heading: "Who this policy covers",
        body: [
          "Visitors and enquiries: people who visit our website, book a call or demo, or respond to our advertisements on Facebook, Instagram or WhatsApp.",
          "Customers and users: businesses that subscribe to BizOne, and the owners, staff and accountants they give a login to.",
          "People in our customers' records: customers, suppliers and employees whose details a BizOne customer enters into BizOne. For this data, the BizOne customer decides what is stored and why; we process it on their behalf and on their instructions.",
        ],
      },
      {
        heading: "Information we collect from visitors and enquiries",
        body: [
          "When you book a call or send an enquiry, through our website or a Facebook / Instagram lead form, we collect the details you give us: your name, mobile or WhatsApp number, business name, email address, city, the software or method you use today, your type of business, your preferred time to call and any message you write.",
          "We also record basic technical details that come with the enquiry: the date and time, the page or advertisement you came from, and campaign tags in the web address (for example utm_source). We do not collect payment details, passwords or government ID numbers through enquiry forms.",
        ],
      },
      {
        heading: "Information we collect from BizOne customers and users",
        body: [
          "Account and subscription details: business name, GSTIN, billing address, contact person, phone number, email address, the plan you choose and your payment and invoice history.",
          "User details: the name, phone number, email address, role and access rights of each person who uses your BizOne account.",
          "Usage and device information: log-in times, the features used, device and browser type, IP address and error logs. We use this to keep the service secure, fix problems and improve BizOne.",
        ],
      },
      {
        heading: "Your business data in BizOne",
        body: [
          "This is the information you and your team enter or import into BizOne, or that we migrate for you: invoices, ledgers and vouchers, GST data, stock and godowns, purchase orders and bills, customer and supplier details, credit and payment records, leads and follow-ups, employee records, attendance, salaries and payslips, and uploaded documents.",
          "Your business data belongs to you. We use it only to provide BizOne to you: to store it, show it in your reports and dashboards, send the alerts you switch on, run the AI features you use, provide support and keep backups. We do not sell it, rent it or use it to advertise to your customers, suppliers or staff.",
          "You are responsible for having the right to enter the personal details of your customers, suppliers and employees into BizOne, and for telling them how you use their information where the law requires it.",
        ],
      },
      {
        heading: "Data migration, onboarding and support",
        body: [
          "When you ask us to move your data from Tally, Excel, paper records or other software, our team receives copies of those files and records. We use them only to clean, set up and import your data into BizOne, and to check the balances with you.",
          "Our support team may view your account only when needed to set it up, train your staff, answer a support request or fix a problem. Access is limited to the staff working on your account.",
        ],
      },
      {
        heading: "WhatsApp alerts, reminders and messages",
        body: [
          "If you switch them on, BizOne sends WhatsApp messages such as daily sales and collection reports, payment-received alerts, low-stock alerts, attendance summaries, due-date reminders and monthly PDF reports. These are sent to the numbers you set up.",
          "If you use payment reminders, BizOne sends messages to your customers on your behalf, using the contact details you have entered. You decide who receives them and can switch them off at any time. Messages are delivered through WhatsApp Business messaging services, under Meta's terms.",
        ],
      },
      {
        heading: "BizOne AI features",
        body: [
          "BizOne AI works on your own business data to answer your questions, suggest follow-ups, forecast cash flow, help plan stock, read scanned bills and flag unusual activity. It uses only the data in your account to give answers to your account.",
          "AI suggestions are generated automatically and may not always be correct. Please check important figures and actions before relying on them. Voice and text commands are shown to you for confirmation before anything is saved.",
        ],
      },
      {
        heading: "Payments",
        body: [
          "Subscription payments are handled by banks or payment service providers. We receive confirmation of the payment and the details needed for your invoice; we do not store full card numbers or banking passwords.",
        ],
      },
      {
        heading: "How we use information",
        body: [
          "To provide, maintain and secure BizOne; to set up your account, migrate your data and train your staff; to send service messages such as invoices, renewal reminders, security notices and updates; to answer enquiries and support requests; to improve BizOne using usage information; and to meet our legal, tax and accounting obligations.",
          "We contact leads and customers about BizOne by phone, WhatsApp or email. You can ask us to stop marketing messages at any time by replying STOP on WhatsApp or writing to " + EMAIL + ". Service messages about your account will still be sent while you are a customer.",
        ],
      },
      {
        heading: "Sharing with service providers",
        body: [
          "We use trusted service providers to run BizOne and our communication, such as cloud hosting and storage, email, WhatsApp Business messaging, payment processing, and Google and Meta for enquiries and advertising. They process information only on our behalf and under confidentiality and security obligations.",
          "We do not sell personal or business data. We share information with others only when you ask us to, when the law, a court or a government authority requires it, or to protect the rights and safety of our customers, our users or ourselves. If our business is merged or transferred, this policy continues to apply to your information.",
        ],
      },
      {
        heading: "Where data is stored",
        body: [
          "BizOne data is stored on secure cloud servers. Some of our service providers may process data outside India; where this happens, we take steps to make sure it is protected as required by Indian law.",
        ],
      },
      {
        heading: "Security",
        body: [
          "We protect information with secure (HTTPS) connections, password-protected accounts, role-based access so each user sees only what you allow, limited staff access and regular backups.",
          "No system is completely secure. If we become aware of a personal data breach that affects you, we will inform you and the authorities as required by law and take steps to limit the harm. Please keep your BizOne passwords private and remove access for staff who leave.",
        ],
      },
      {
        heading: "How long we keep information",
        body: [
          "Enquiry details: as long as needed to respond and follow up, and for up to 24 months afterwards, unless you become a customer or ask us to delete them sooner.",
          "Customer accounts and business data: for as long as your subscription is active. If you cancel, you can ask us to export your data. We then delete or anonymise your business data within a reasonable period, except records we must keep by law, such as our own invoices and tax records.",
          "Backups are kept for a limited period and are deleted on a regular cycle.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          `Under India's Digital Personal Data Protection Act, 2023, you can ask us to access, correct, update or delete your personal information, withdraw consent you have given us, and nominate another person to exercise your rights. Write to ${EMAIL} and we will respond within a reasonable time.`,
          "If you are a customer, supplier or employee of a BizOne customer, please contact that business first, since they control the records about you. We will help them respond to your request.",
        ],
      },
      {
        heading: "Cookies and analytics",
        body: [
          "Our website does not use advertising or tracking cookies. It loads fonts from Google Fonts, which may receive your device's IP address. The BizOne application uses essential cookies and similar storage to keep you logged in and to remember your settings. If you reach us through a Facebook or Instagram advertisement, Meta's own privacy policy applies to your use of those platforms.",
        ],
      },
      {
        heading: "Children",
        body: ["BizOne is a service for businesses. We do not knowingly collect personal information from children under 18 except as employee or customer records that a business enters into BizOne."],
      },
      {
        heading: "Changes to this policy",
        body: ["We may update this policy as BizOne grows or the law changes. The latest version is always on this page, with the date it was last updated. If we make an important change, we will tell customers by email or inside BizOne."],
      },
      {
        heading: "Contact and grievance officer",
        body: [
          `Grievance Officer, ${CO} · Email: ${EMAIL} · Phone: +91 97915 97993 · Website: thereciprocalsolutions.com.`,
          "If you have a question or complaint about how we handle your information, write to us and we will address it promptly. If you are not satisfied with our response, you may approach the Data Protection Board of India.",
        ],
      },
    ],
  },
};
