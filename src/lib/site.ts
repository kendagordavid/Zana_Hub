/**
 * Business details shared by the header, footer, Contact and About pages.
 * Placeholder values: replace them with the real ones before launch.
 */
export const siteContact = {
  phone: "+254 712 345 678",
  phoneHref: "tel:+254712345678",
  whatsappHref: "https://wa.me/254712345678",
  email: "hello@zanahub.co.ke",
  emailHref: "mailto:hello@zanahub.co.ke",
  addressLines: ["Zana House, Enterprise Road", "Industrial Area, Nairobi, Kenya"],
  mapQuery: "Enterprise Road, Industrial Area, Nairobi",
  hours: [
    { days: "Monday – Friday", time: "8:00 am – 5:30 pm" },
    { days: "Saturday", time: "9:00 am – 1:00 pm" },
    { days: "Sunday and public holidays", time: "Emergency call-outs only" },
  ],
} as const;

/** Shown to learners who choose bank transfer. Replace before launch. */
export const bankTransferDetails = {
  bank: "Your bank name",
  accountName: "Zana Hub Ltd",
  accountNumber: "Account number to be added",
  branch: "Branch to be added",
} as const;

/** "Company" links shown in the header dropdown and footer. */
export const companyLinks = [
  { href: "/about", label: "About us", description: "Our story, mission, and team" },
  { href: "/faq", label: "FAQ", description: "Answers to common questions" },
  { href: "/contact", label: "Contact", description: "Talk to our Nairobi office" },
] as const;
