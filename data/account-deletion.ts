import { getCopy, type Locale } from "@/lib/i18n";

type Step = { title: string; body: string };
type Kept = { item: string; period: string };

type AccountDeletionCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  description: string;
  requestAction: string;
  emailLabel: string;
  stepsEyebrow: string;
  stepsTitle: string;
  steps: Step[];
  deletedTitle: string;
  deleted: string[];
  keptTitle: string;
  kept: Kept[];
  beforeTitle: string;
  before: string[];
  partialTitle: string;
  partialBody: string;
  mailSubject: string;
  mailBody: string;
};

const accountDeletion: { en: AccountDeletionCopy; ar: AccountDeletionCopy; fr: AccountDeletionCopy } = {
  en: {
    metaTitle: "Delete your KeyBank account",
    metaDescription:
      "How to request deletion of your KeyBank account and personal data, what we delete, and what we keep and for how long.",
    eyebrow: "Account & privacy",
    title: "Delete your KeyBank account",
    description:
      "You can ask us to delete your KeyBank account and the personal data linked to it at any time. Here is how it works, what we delete, and what the law requires us to keep.",
    requestAction: "Request account deletion",
    emailLabel: "Or write to",
    stepsEyebrow: "How it works",
    stepsTitle: "Four steps to delete your account",
    steps: [
      {
        title: "Email us from your account address",
        body: "Send an email from the address you use to sign in to KeyBank, with the subject \"Account deletion request\". The button above opens a pre-filled email.",
      },
      {
        title: "Tell us which account",
        body: "Include the full name and email address on the account. Never send your password — we will not ask for it.",
      },
      {
        title: "Confirm it is you",
        body: "We reply to confirm the request comes from the account owner. Answer that email within 14 days to continue.",
      },
      {
        title: "We delete and confirm",
        body: "We delete your account and personal data within 30 days of your confirmation, and email you when it is done.",
      },
    ],
    deletedTitle: "What we delete",
    deleted: [
      "Your profile: name, email address, phone number and photo",
      "Your sign-in details and password",
      "Your bookings, property names and the guest details you entered",
      "Notification history and preferences",
      "Support conversations, once any open request is closed",
    ],
    keptTitle: "What we keep, and for how long",
    kept: [
      { item: "Payment and invoice records", period: "As long as tax and accounting law requires, typically 5 to 10 years" },
      { item: "Records of an open refund, dispute or fraud check", period: "Until it is resolved, at most 12 months" },
      { item: "Technical logs", period: "Up to 14 days, then deleted automatically" },
      { item: "Anonymised statistics that cannot identify you", period: "No time limit" },
    ],
    beforeTitle: "Before you delete",
    before: [
      "Collect any keys still stored in a KeyBank locker.",
      "Active and upcoming bookings are cancelled, and guest access codes stop working.",
      "Your plan stops renewing. Refunds follow our Terms & Conditions.",
      "Deletion is permanent. A deleted account and its history cannot be restored.",
    ],
    partialTitle: "Want to delete only some data?",
    partialBody:
      "You can edit your profile in the app at any time. To delete specific data — for example old bookings or guest details — without closing your account, email us and tell us what to remove.",
    mailSubject: "Account deletion request",
    mailBody:
      "Hello KeyBank team,\n\nPlease delete my KeyBank account and the personal data linked to it.\n\nFull name:\nAccount email:\n\nThank you.",
  },
  ar: {
    metaTitle: "حذف حسابك في KeyBank",
    metaDescription: "كيفية طلب حذف حسابك وبياناتك الشخصية في KeyBank، وما نحذفه، وما نحتفظ به ولأي مدة.",
    eyebrow: "الحساب والخصوصية",
    title: "حذف حسابك في KeyBank",
    description:
      "يمكنك أن تطلب منا حذف حسابك في KeyBank والبيانات الشخصية المرتبطة به في أي وقت. إليك كيف يتم ذلك، وما نحذفه، وما يلزمنا القانون بالاحتفاظ به.",
    requestAction: "طلب حذف الحساب",
    emailLabel: "أو راسلنا على",
    stepsEyebrow: "كيف يعمل",
    stepsTitle: "أربع خطوات لحذف حسابك",
    steps: [
      {
        title: "راسلنا من بريد حسابك",
        body: "أرسل رسالة من البريد الذي تستخدمه لتسجيل الدخول إلى KeyBank بعنوان \"طلب حذف الحساب\". يفتح الزر أعلاه رسالة جاهزة.",
      },
      {
        title: "أخبرنا بالحساب المقصود",
        body: "اذكر الاسم الكامل والبريد الإلكتروني المسجّلين في الحساب. لا ترسل كلمة المرور أبداً، فلن نطلبها منك.",
      },
      {
        title: "أكّد هويتك",
        body: "نرد عليك للتأكد من أن الطلب صادر عن صاحب الحساب. أجب على تلك الرسالة خلال 14 يوماً للمتابعة.",
      },
      {
        title: "نحذف ونؤكّد",
        body: "نحذف حسابك وبياناتك الشخصية خلال 30 يوماً من تأكيدك، ونرسل لك رسالة عند الانتهاء.",
      },
    ],
    deletedTitle: "ما نحذفه",
    deleted: [
      "ملفك الشخصي: الاسم والبريد الإلكتروني ورقم الهاتف والصورة",
      "بيانات تسجيل الدخول وكلمة المرور",
      "حجوزاتك وأسماء العقارات وبيانات الضيوف التي أدخلتها",
      "سجل الإشعارات وتفضيلاتها",
      "محادثات الدعم بعد إغلاق أي طلب مفتوح",
    ],
    keptTitle: "ما نحتفظ به ولأي مدة",
    kept: [
      { item: "سجلات الدفع والفواتير", period: "طوال المدة التي يفرضها قانون الضرائب والمحاسبة، عادةً من 5 إلى 10 سنوات" },
      { item: "سجلات استرداد أو نزاع أو تحقق من احتيال قيد المعالجة", period: "حتى تتم تسويتها، بحد أقصى 12 شهراً" },
      { item: "السجلات التقنية", period: "حتى 14 يوماً ثم تُحذف تلقائياً" },
      { item: "إحصاءات مجهولة الهوية لا تكشف هويتك", period: "دون حد زمني" },
    ],
    beforeTitle: "قبل الحذف",
    before: [
      "استلم أي مفاتيح لا تزال محفوظة في خزانة KeyBank.",
      "تُلغى الحجوزات النشطة والقادمة، وتتوقف رموز وصول الضيوف عن العمل.",
      "تتوقف باقتك عن التجديد. تخضع المبالغ المستردة للشروط والأحكام.",
      "الحذف نهائي، ولا يمكن استعادة الحساب المحذوف أو سجله.",
    ],
    partialTitle: "تريد حذف بعض البيانات فقط؟",
    partialBody:
      "يمكنك تعديل ملفك الشخصي في التطبيق في أي وقت. لحذف بيانات محددة — مثل الحجوزات القديمة أو بيانات الضيوف — دون إغلاق حسابك، راسلنا وأخبرنا بما تريد حذفه.",
    mailSubject: "Account deletion request",
    mailBody:
      "مرحباً فريق KeyBank،\n\nأرجو حذف حسابي في KeyBank والبيانات الشخصية المرتبطة به.\n\nالاسم الكامل:\nبريد الحساب:\n\nشكراً لكم.",
  },
  fr: {
    metaTitle: "Supprimer votre compte KeyBank",
    metaDescription:
      "Comment demander la suppression de votre compte KeyBank et de vos données personnelles, ce que nous supprimons et ce que nous conservons.",
    eyebrow: "Compte et confidentialité",
    title: "Supprimer votre compte KeyBank",
    description:
      "Vous pouvez nous demander à tout moment de supprimer votre compte KeyBank et les données personnelles associées. Voici comment procéder, ce que nous supprimons et ce que la loi nous oblige à conserver.",
    requestAction: "Demander la suppression",
    emailLabel: "Ou écrivez à",
    stepsEyebrow: "Fonctionnement",
    stepsTitle: "Quatre étapes pour supprimer votre compte",
    steps: [
      {
        title: "Écrivez-nous depuis l'adresse du compte",
        body: "Envoyez un e-mail depuis l'adresse utilisée pour vous connecter à KeyBank, avec l'objet « Account deletion request ». Le bouton ci-dessus ouvre un e-mail prérempli.",
      },
      {
        title: "Indiquez le compte concerné",
        body: "Précisez le nom complet et l'adresse e-mail du compte. N'envoyez jamais votre mot de passe : nous ne le demanderons pas.",
      },
      {
        title: "Confirmez votre identité",
        body: "Nous vous répondons pour vérifier que la demande vient du titulaire du compte. Répondez sous 14 jours pour continuer.",
      },
      {
        title: "Suppression et confirmation",
        body: "Nous supprimons votre compte et vos données personnelles dans les 30 jours suivant votre confirmation, puis vous prévenons par e-mail.",
      },
    ],
    deletedTitle: "Ce que nous supprimons",
    deleted: [
      "Votre profil : nom, adresse e-mail, numéro de téléphone et photo",
      "Vos identifiants de connexion et votre mot de passe",
      "Vos réservations, noms de logements et les coordonnées des voyageurs saisies",
      "L'historique et les préférences de notifications",
      "Les échanges avec l'assistance, une fois toute demande en cours clôturée",
    ],
    keptTitle: "Ce que nous conservons, et combien de temps",
    kept: [
      { item: "Paiements et factures", period: "La durée imposée par le droit fiscal et comptable, en général 5 à 10 ans" },
      { item: "Dossiers de remboursement, litige ou contrôle anti-fraude en cours", period: "Jusqu'à leur résolution, 12 mois maximum" },
      { item: "Journaux techniques", period: "Jusqu'à 14 jours, puis suppression automatique" },
      { item: "Statistiques anonymisées ne permettant pas de vous identifier", period: "Sans limite de durée" },
    ],
    beforeTitle: "Avant de supprimer",
    before: [
      "Récupérez les clés encore déposées dans un casier KeyBank.",
      "Les réservations en cours et à venir sont annulées, et les codes des voyageurs cessent de fonctionner.",
      "Votre forfait n'est plus renouvelé. Les remboursements suivent nos Conditions générales.",
      "La suppression est définitive : le compte et son historique ne peuvent pas être restaurés.",
    ],
    partialTitle: "Supprimer seulement certaines données ?",
    partialBody:
      "Vous pouvez modifier votre profil dans l'application à tout moment. Pour supprimer des données précises — anciennes réservations ou coordonnées de voyageurs, par exemple — sans fermer votre compte, écrivez-nous en précisant quoi supprimer.",
    mailSubject: "Account deletion request",
    mailBody:
      "Bonjour l'équipe KeyBank,\n\nMerci de supprimer mon compte KeyBank et les données personnelles associées.\n\nNom complet :\nE-mail du compte :\n\nMerci.",
  },
};

export function getAccountDeletion(locale: Locale) {
  return getCopy(accountDeletion, locale);
}
