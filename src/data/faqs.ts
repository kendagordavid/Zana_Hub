export type Faq = { question: string; answer: string };

export type FaqGroup = { id: string; title: string; faqs: Faq[] };

/** Placeholder answers that fit the business; review them before launch. */
export const faqGroups: FaqGroup[] = [
  {
    id: "courses",
    title: "Online courses",
    faqs: [
      {
        question: "Do I need experience to start a course?",
        answer:
          "No. Electrical Safety for Installers is built for beginners, and so is the Gate Automation course. Each course page lists its requirements, and the intermediate courses tell you which course to take first.",
      },
      {
        question: "How long do I have access to a course?",
        answer:
          "You keep access for 12 months from enrolment, including any lesson updates our tutors publish in that time. Most learners finish a course in 4 to 10 weeks, studying between jobs.",
      },
      {
        question: "Can I study on my phone?",
        answer:
          "Yes. Lessons are short videos with quick knowledge checks, designed to work on a smartphone over mobile data. Your progress, XP, and streak are saved as you go.",
      },
      {
        question: "Will I get a certificate?",
        answer:
          "Yes. When you complete every module and pass the knowledge checks, you can download a Zana Hub certificate of completion that lists the skills covered.",
      },
    ],
  },
  {
    id: "training",
    title: "Hands-on training",
    faqs: [
      {
        question: "Where do the workshops take place?",
        answer:
          "Workshops run at our training yard in Industrial Area, Nairobi, with live door and access-control rigs. Some programs include a supervised site visit.",
      },
      {
        question: "What should I bring?",
        answer:
          "Bring safety boots and a notebook. We provide overalls, tools, test equipment, and all the hardware you will install during the program.",
      },
      {
        question: "Can my company book a private cohort?",
        answer:
          "Yes. We run private cohorts for installation companies, facilities teams, and technical colleges from six participants upward. Contact us with your preferred dates.",
      },
    ],
  },
  {
    id: "payments",
    title: "Payments and enrolment",
    faqs: [
      {
        question: "How can I pay?",
        answer:
          "Online courses are paid with M-Pesa (you get a prompt on your phone) or bank transfer, and your lessons unlock as soon as payment is confirmed. Companies can request an invoice with KRA PIN details for staff training.",
      },
      {
        question: "Can I pay in instalments?",
        answer:
          "Workshops can be paid in two instalments: 50% to reserve your seat and the balance one week before the start date.",
      },
      {
        question: "What is your refund policy?",
        answer:
          "Online courses can be refunded within 7 days if you have completed less than 20% of the lessons. Workshop fees are refundable up to 14 days before the start date, or transferable to a later intake.",
      },
    ],
  },
  {
    id: "services",
    title: "Products and installation",
    faqs: [
      {
        question: "Which areas do you install in?",
        answer:
          "Our own teams cover Nairobi, Kiambu, Machakos, and Kajiado. For Mombasa, Nakuru, Kisumu, and Eldoret we work with certified installers trained at Zana Hub.",
      },
      {
        question: "How does a quote work?",
        answer:
          "Request a quote online or call us. An engineer visits for a free site survey within the Nairobi area, then we send a written proposal with equipment, labour, and timelines.",
      },
      {
        question: "Do products come with a warranty?",
        answer:
          "Door operators carry a 24-month manufacturer warranty, readers and locks 12 months, and our installations include a 12-month workmanship guarantee. Maintenance contracts extend cover further.",
      },
      {
        question: "Do you deliver products outside Nairobi?",
        answer:
          "Yes. We deliver countrywide through trusted couriers, usually within 1 to 3 working days. Delivery within Nairobi is free on orders above Ksh 20,000.",
      },
    ],
  },
];

/** A short selection for the home page teaser. */
export const featuredFaqs = [
  faqGroups[0].faqs[0],
  faqGroups[2].faqs[0],
  faqGroups[3].faqs[1],
];
