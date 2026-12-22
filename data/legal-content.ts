import { site } from "@/lib/site";

/**
 * Bundled Terms and Privacy Policy (English, the binding version).
 * Used when the admin dashboard's disclaimer for that type is empty or too short
 * to be a real policy. Have counsel review before relying on it.
 */
export const LEGAL_EFFECTIVE_DATE = "2026-12-22";

const company = site.legalName;
const email = `<a href="mailto:${site.email}">${site.email}</a>`;

const table = (head: string[], rows: string[][]) =>
  `<div class="legal-table"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
    .join("")}</tbody></table></div>`;

export const termsHtml = `
<p>These Terms govern your use of the KeyBank mobile app, the website at keybankmena.com and related services (the "Service"), operated by ${company} ("KeyBank", "we", "us"). By creating an account or using the Service, you agree to these Terms. If you do not agree, do not use the Service.</p>

<h2>The Service</h2>
<p>KeyBank lets property hosts hand over keys without meeting guests. A host books a compartment in a smart locker, places a key in it, and sends the guest a QR code or alphanumeric code. The guest uses the code at the locker to collect the key. The Service includes booking, code delivery by email or SMS, notifications and an activity history.</p>
<p>The lockers are operated by our hardware partner. Locker availability, sizes and locations depend on that partner and may change.</p>

<h2>Who may use KeyBank</h2>
<ul>
<li>You must be at least 18 years old and able to enter a binding contract.</li>
<li>You must use the Service for lawful key handover for properties you own or are authorised to manage.</li>
<li>If you use KeyBank on behalf of a business, you confirm you are authorised to bind that business to these Terms.</li>
</ul>

<h2>Your account</h2>
<ul>
<li>Give accurate information when you register and keep it up to date.</li>
<li>You must verify your email address with the one-time code we send.</li>
<li>Keep your password confidential. You are responsible for all activity under your account.</li>
<li>Tell us immediately at ${email} if you suspect unauthorised access.</li>
</ul>

<h2>Bookings and access codes</h2>
<ul>
<li>A booking reserves a specific locker compartment for the period you choose, plus any buffer time shown at checkout.</li>
<li>Codes are personal to the guest you assign. Share them only with that guest, through the channels in the app.</li>
<li>You are responsible for the guest details you enter (name, email, phone) and for having the guest's permission to share them with us so we can send the code.</li>
<li>Anyone who presents a valid code can open the compartment. We are not responsible for access by a person who obtains a code from you or your guest.</li>
<li>When a booking ends, the compartment must be empty. Items left after the end date and buffer time may be removed under the hardware partner's procedures, and you may be charged for the extra time.</li>
</ul>

<h2>Prices, payment and plans</h2>
<ul>
<li>Prices for bookings and duration packages (for example daily, weekly or yearly) are shown in the app before you pay. Prices include or exclude taxes as stated at checkout.</li>
<li>Payments are processed by Stripe. We do not store your full card details.</li>
<li>Recurring plans renew automatically at the end of each period until you cancel. Cancelling stops the next renewal; the current period remains active until it ends.</li>
<li>We may change prices. Changes apply from your next booking or renewal, and we will tell you in advance for recurring plans.</li>
</ul>

<h2>Cancellations and refunds</h2>
<ul>
<li>You can cancel a booking in the app before it starts. Whether a refund is due, and how much, is shown in the app at the time you cancel.</li>
<li>If a locker fault on our side prevents you or your guest from using a paid booking, we will refund the affected booking or offer a replacement.</li>
<li>Approved refunds are returned to the original payment method. Your bank or card issuer decides how long the refund takes to appear.</li>
<li>Nothing in this section limits refund rights you have under consumer law in your country.</li>
</ul>

<h2>Acceptable use</h2>
<p>You must not:</p>
<ul>
<li>Store illegal items, weapons, drugs, hazardous or perishable goods, cash, or anything other than keys, key cards and small access items in a locker.</li>
<li>Use the Service to give access to a property you are not authorised to let.</li>
<li>Damage, tamper with or try to force open any locker.</li>
<li>Copy, reverse-engineer or interfere with the app, website or API, or access them by automated means without permission.</li>
<li>Use the Service to send spam or to harass anyone.</li>
</ul>

<h2>Your content and data</h2>
<p>You keep ownership of the information you put into the Service, such as property names and guest details. You allow us to use it to run the Service. How we handle personal data is described in our <a href="/privacy">Privacy Policy</a>.</p>

<h2>Availability and changes</h2>
<p>We work to keep the Service available but do not promise it will be uninterrupted or error-free. We may perform maintenance, and we may change or discontinue features. If we discontinue a paid feature, we will refund the unused part of any prepaid period.</p>

<h2>Liability</h2>
<ul>
<li>The Service and lockers are provided "as is". To the extent the law allows, we exclude implied warranties.</li>
<li>We are not liable for loss or theft of a key or property caused by a code being shared, lost or misused, for losses at the rented property, or for indirect or consequential losses such as lost bookings or revenue.</li>
<li>Our total liability to you for any claim is limited to the fees you paid us in the 12 months before the claim.</li>
<li>Nothing in these Terms limits liability that cannot be limited by law, including for fraud, or death or personal injury caused by negligence.</li>
</ul>

<h2>Indemnity</h2>
<p>You will compensate us for claims and costs arising from your breach of these Terms, your misuse of the Service, or disputes between you and your guests.</p>

<h2>Suspension and termination</h2>
<ul>
<li>You may close your account at any time. See <a href="/account-deletion">how to delete your account</a>. Closing your account does not cancel amounts already due.</li>
<li>We may suspend or close your account if you breach these Terms, if payment fails, or if required by law. Where possible, we will tell you first and give you a chance to fix the problem.</li>
</ul>

<h2>Changes to these Terms</h2>
<p>We may update these Terms. We will post the new version in the app and on the website and update the effective date. For material changes, we will notify you by email or in the app at least 14 days before they take effect. Continuing to use the Service after that means you accept the new Terms.</p>

<h2>Governing law and disputes</h2>
<p>These Terms are governed by the laws of the country in which ${company} is registered. Disputes will be resolved by the competent courts of that country, unless consumer law in your country gives you the right to bring a claim locally.</p>

<h2>Language</h2>
<p>These Terms may be provided in English, Arabic and French. If versions conflict, the English version applies, unless local law requires otherwise.</p>

<h2>Contact</h2>
<p>${company}. Email: ${email}.</p>
`;

export const privacyHtml = `
<p>This policy explains what personal data ${company} ("KeyBank", "we") collects when you use the KeyBank app, website and services, why we use it, who we share it with, and your rights. We are the controller of host account data. For guest details that a host enters, the host decides why they are collected and we process them to deliver the access code.</p>

<h2>Data we collect</h2>
${table(
  ["Category", "Examples", "Source"],
  [
    ["Account data", "Name, email address, phone number, profile photo, password (stored hashed, never in plain text)", "You, when you register or edit your profile"],
    ["Booking data", "Locker and compartment, property name, booking dates, buffer time, plan, access PIN, booking status, cancellation and refund reasons", "You, when you book; our locker partner"],
    ["Guest data", "Guest name, email address, phone number, access code, key collection time", "The host who assigns the guest"],
    ["Payment data", "Amount, currency, status, payment reference. Card details are handled by Stripe and not stored by us", "Stripe"],
    ["Communications", "Support messages, reports you submit, email verification codes", "You"],
    ["Technical data", "IP address, device and browser type, app version, language, request and error logs", "Your device, automatically"],
  ],
)}
<p>We do not collect special-category data (such as health or religion), and we do not use your data for automated decisions that have legal effects on you.</p>

<h2>How we use your data</h2>
${table(
  ["Purpose", "Legal basis"],
  [
    ["Create and secure your account, verify your email", "Performance of our contract with you"],
    ["Reserve lockers, generate and send access codes, notify you when a key is collected", "Performance of contract"],
    ["Take payments, issue refunds, keep financial records", "Contract; legal obligation (tax and accounting)"],
    ["Answer support requests and reports", "Contract; legitimate interest"],
    ["Keep the Service secure, prevent fraud and misuse, fix errors", "Legitimate interest"],
    ["Send service messages (bookings, renewals, changes to terms)", "Contract; legal obligation"],
    ["Send marketing or newsletters", "Your consent, which you can withdraw at any time"],
  ],
)}

<h2>Who we share data with</h2>
<p>We do not sell personal data. We share it only with service providers who help us run KeyBank, under contracts that require them to protect it:</p>
<ul>
<li><strong>Smart-locker partner (Linqubox)</strong> — booking and compartment details needed to open the right locker for the right code.</li>
<li><strong>Stripe</strong> — payment processing.</li>
<li><strong>Amazon Web Services</strong> — hosting, file storage, messaging and logs.</li>
<li><strong>MongoDB Atlas</strong> — database hosting.</li>
<li><strong>Email and SMS providers</strong> — delivering verification codes, access codes and notifications.</li>
<li><strong>Your guests</strong> — when you assign a guest, we send them the access code and the details needed to collect the key.</li>
</ul>
<p>We may also disclose data when required by law, to protect our rights or users' safety, or as part of a merger or sale of the business, with notice to you.</p>

<h2>International transfers</h2>
<p>Our servers are hosted by AWS in Mumbai, India, and some providers process data in other countries, including the United States and the European Union. Where data leaves your country, we use the safeguards required by applicable law, such as standard contractual clauses.</p>

<h2>How long we keep data</h2>
${table(
  ["Data", "Retention"],
  [
    ["Account data", "While your account is open; deleted or anonymised within 30 days after you close it"],
    ["Booking and guest data", "For the booking and 12 months after it ends, for support and disputes"],
    ["Payment and invoice records", "As long as tax and accounting law requires (typically 5 to 10 years)"],
    ["Email verification codes", "Minutes; they expire after use"],
    ["Technical logs", "Up to 14 days"],
  ],
)}

<h2>Security</h2>
<p>Data is encrypted in transit (HTTPS) and at rest. Servers run in a private network, access is limited to staff who need it, and passwords are stored with one-way hashing. No system is completely secure; if a breach affects your data, we will notify you and the authorities as the law requires.</p>

<h2>Your rights</h2>
<p>Depending on where you live (for example under the UAE PDPL, the Saudi PDPL or the EU/UK GDPR), you can:</p>
<ul>
<li>Access the personal data we hold about you and get a copy.</li>
<li>Correct inaccurate data. You can edit most profile data in the app.</li>
<li>Delete your data or close your account — see <a href="/account-deletion">how to delete your account</a>.</li>
<li>Object to or restrict certain processing, including marketing.</li>
<li>Receive your data in a portable format.</li>
<li>Withdraw consent at any time, without affecting earlier processing.</li>
<li>Complain to your local data protection authority.</li>
</ul>
<p>Guests who want to exercise these rights can contact the host who booked for them, or us directly. To make a request, email ${email}. We reply within 30 days and may ask you to confirm your identity.</p>

<h2>Cookies and similar technologies</h2>
<p>The website uses only cookies needed to run it, such as remembering your language. We do not use advertising cookies. If we add analytics, we will update this policy and ask for consent where required.</p>

<h2>Children</h2>
<p>KeyBank is not intended for anyone under 18. We do not knowingly collect data from children. If you believe a child has given us data, contact us and we will delete it.</p>

<h2>Changes to this policy</h2>
<p>We may update this policy. We will post the new version in the app and on the website and update the effective date. For material changes, we will notify you by email or in the app before they take effect.</p>

<h2>Contact</h2>
<p>${company}. Privacy questions: ${email}.</p>
`;
