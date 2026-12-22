import { getCopy, type Locale } from "@/lib/i18n";

export type SupportTopicIcon = "code" | "locker" | "billing" | "account";

type SupportCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  description: string;
  emailAction: string;
  replyTime: string;
  topicsEyebrow: string;
  topicsTitle: string;
  topics: { icon: SupportTopicIcon; title: string; tips: string[]; link?: { label: string; href: string } }[];
  contactEyebrow: string;
  contactTitle: string;
  contactBody: string;
  includeTitle: string;
  include: string[];
  urgentTitle: string;
  urgentBody: string;
  faqEyebrow: string;
  faqTitle: string;
  mailSubject: string;
};

const support: { en: SupportCopy; ar: SupportCopy; fr: SupportCopy } = {
  en: {
    metaTitle: "Support center",
    metaDescription:
      "Get help with KeyBank access codes, smart lockers, bookings, billing and your account. Contact the KeyBank support team by email.",
    eyebrow: "Support",
    title: "How can we help?",
    description:
      "Help with access codes, smart lockers, bookings, billing and your account. Find a quick answer below or write to our team.",
    emailAction: "Email support",
    replyTime: "We aim to reply within one business day.",
    topicsEyebrow: "Help topics",
    topicsTitle: "Quick fixes for common issues",
    topics: [
      {
        icon: "code",
        title: "Access codes",
        tips: [
          "Guest lost the code? Open the booking in the app and resend it, or issue a new single-use code.",
          "The activity log shows whether a code has already been used.",
          "Codes work only during the booking period you set.",
        ],
      },
      {
        icon: "locker",
        title: "Smart lockers",
        tips: [
          "For a QR code, raise screen brightness and hold the phone 10 to 20 cm from the scanner.",
          "For a typed code, check the characters and try again slowly.",
          "Still closed? Email us with the locker number and the time it happened.",
        ],
      },
      {
        icon: "billing",
        title: "Bookings & billing",
        tips: [
          "Payments are processed securely by Stripe. KeyBank never stores your full card details.",
          "Cancel a booking before it starts from the app; any refund is shown when you cancel.",
          "Recurring plans renew automatically until you cancel them.",
        ],
        link: { label: "Read the Terms & Conditions", href: "/terms" },
      },
      {
        icon: "account",
        title: "Account & privacy",
        tips: [
          "Edit your name, phone number and photo from your profile in the app.",
          "Forgot your password? Use \"Forgot password\" on the sign-in screen.",
          "You can ask us to delete your account and data at any time.",
        ],
        link: { label: "How to delete your account", href: "/account-deletion" },
      },
    ],
    contactEyebrow: "Contact",
    contactTitle: "Talk to the KeyBank team",
    contactBody:
      "Email us from the address on your KeyBank account so we can find it quickly. We answer in English, Arabic and French.",
    includeTitle: "Include in your message",
    include: [
      "The email address on your KeyBank account",
      "The booking ID or locker number, if it is about a booking",
      "What happened, and when",
      "Screenshots of any error message",
    ],
    urgentTitle: "Guest waiting at a locker?",
    urgentBody:
      "Resend the code from the booking in the app first. If the locker still does not open, email us with \"URGENT\" and the locker number in the subject line.",
    faqEyebrow: "FAQ",
    faqTitle: "Frequently asked questions",
    mailSubject: "Support request",
  },
  ar: {
    metaTitle: "مركز الدعم",
    metaDescription:
      "احصل على مساعدة في رموز الوصول والخزائن الذكية والحجوزات والفوترة وحسابك في KeyBank. تواصل مع فريق الدعم عبر البريد الإلكتروني.",
    eyebrow: "الدعم",
    title: "كيف يمكننا مساعدتك؟",
    description:
      "مساعدة في رموز الوصول والخزائن الذكية والحجوزات والفوترة وحسابك. ابحث عن إجابة سريعة أدناه أو راسل فريقنا.",
    emailAction: "راسل الدعم",
    replyTime: "نسعى للرد خلال يوم عمل واحد.",
    topicsEyebrow: "مواضيع المساعدة",
    topicsTitle: "حلول سريعة للمشكلات الشائعة",
    topics: [
      {
        icon: "code",
        title: "رموز الوصول",
        tips: [
          "فقد الضيف الرمز؟ افتح الحجز في التطبيق وأعد إرساله، أو أصدر رمزاً جديداً لمرة واحدة.",
          "يُظهر سجل النشاط إن كان الرمز قد استُخدم.",
          "تعمل الرموز فقط خلال فترة الحجز التي حددتها.",
        ],
      },
      {
        icon: "locker",
        title: "الخزائن الذكية",
        tips: [
          "لرمز QR، ارفع سطوع الشاشة وأمسك الهاتف على بعد 10 إلى 20 سم من الماسح.",
          "للرمز المكتوب، تحقق من الأحرف وأعد المحاولة ببطء.",
          "ما زالت مغلقة؟ راسلنا برقم الخزانة ووقت حدوث المشكلة.",
        ],
      },
      {
        icon: "billing",
        title: "الحجوزات والفوترة",
        tips: [
          "تتم معالجة المدفوعات بأمان عبر Stripe، ولا يخزّن KeyBank بيانات بطاقتك كاملة.",
          "ألغِ الحجز قبل بدايته من التطبيق، ويظهر أي مبلغ مسترد عند الإلغاء.",
          "تتجدد الباقات المتكررة تلقائياً حتى تلغيها.",
        ],
        link: { label: "اقرأ الشروط والأحكام", href: "/terms" },
      },
      {
        icon: "account",
        title: "الحساب والخصوصية",
        tips: [
          "عدّل اسمك ورقم هاتفك وصورتك من ملفك الشخصي في التطبيق.",
          "نسيت كلمة المرور؟ استخدم \"نسيت كلمة المرور\" في شاشة تسجيل الدخول.",
          "يمكنك أن تطلب منا حذف حسابك وبياناتك في أي وقت.",
        ],
        link: { label: "كيفية حذف حسابك", href: "/account-deletion" },
      },
    ],
    contactEyebrow: "تواصل معنا",
    contactTitle: "تحدث إلى فريق KeyBank",
    contactBody:
      "راسلنا من البريد المسجّل في حسابك في KeyBank لنجده بسرعة. نرد بالعربية والإنجليزية والفرنسية.",
    includeTitle: "أرفق في رسالتك",
    include: [
      "البريد الإلكتروني لحسابك في KeyBank",
      "رقم الحجز أو رقم الخزانة إذا كان الأمر يتعلق بحجز",
      "ما الذي حدث ومتى",
      "لقطات شاشة لأي رسالة خطأ",
    ],
    urgentTitle: "ضيف ينتظر عند الخزانة؟",
    urgentBody:
      "أعد إرسال الرمز من الحجز في التطبيق أولاً. إذا لم تُفتح الخزانة، راسلنا مع كتابة \"URGENT\" ورقم الخزانة في عنوان الرسالة.",
    faqEyebrow: "الأسئلة الشائعة",
    faqTitle: "الأسئلة المتكررة",
    mailSubject: "Support request",
  },
  fr: {
    metaTitle: "Centre d'assistance",
    metaDescription:
      "Obtenez de l'aide sur les codes d'accès, les casiers connectés, les réservations, la facturation et votre compte KeyBank. Contactez l'équipe par e-mail.",
    eyebrow: "Assistance",
    title: "Comment pouvons-nous vous aider ?",
    description:
      "Aide sur les codes d'accès, les casiers connectés, les réservations, la facturation et votre compte. Trouvez une réponse rapide ci-dessous ou écrivez-nous.",
    emailAction: "Écrire à l'assistance",
    replyTime: "Nous visons une réponse sous un jour ouvré.",
    topicsEyebrow: "Rubriques d'aide",
    topicsTitle: "Solutions rapides aux problèmes courants",
    topics: [
      {
        icon: "code",
        title: "Codes d'accès",
        tips: [
          "Le voyageur a perdu son code ? Ouvrez la réservation dans l'application et renvoyez-le, ou émettez un nouveau code à usage unique.",
          "Le journal d'activité indique si un code a déjà été utilisé.",
          "Les codes ne fonctionnent que pendant la période de réservation définie.",
        ],
      },
      {
        icon: "locker",
        title: "Casiers connectés",
        tips: [
          "Pour un QR code, augmentez la luminosité et tenez le téléphone à 10–20 cm du lecteur.",
          "Pour un code saisi, vérifiez les caractères et réessayez lentement.",
          "Toujours fermé ? Écrivez-nous avec le numéro du casier et l'heure du problème.",
        ],
      },
      {
        icon: "billing",
        title: "Réservations et facturation",
        tips: [
          "Les paiements sont traités en toute sécurité par Stripe. KeyBank ne conserve jamais vos données de carte complètes.",
          "Annulez une réservation avant son début dans l'application ; le remboursement éventuel s'affiche à l'annulation.",
          "Les forfaits récurrents se renouvellent automatiquement jusqu'à leur résiliation.",
        ],
        link: { label: "Lire les Conditions générales", href: "/terms" },
      },
      {
        icon: "account",
        title: "Compte et confidentialité",
        tips: [
          "Modifiez votre nom, téléphone et photo depuis votre profil dans l'application.",
          "Mot de passe oublié ? Utilisez « Mot de passe oublié » sur l'écran de connexion.",
          "Vous pouvez demander la suppression de votre compte et de vos données à tout moment.",
        ],
        link: { label: "Supprimer votre compte", href: "/account-deletion" },
      },
    ],
    contactEyebrow: "Contact",
    contactTitle: "Parlez à l'équipe KeyBank",
    contactBody:
      "Écrivez-nous depuis l'adresse de votre compte KeyBank pour que nous le retrouvions vite. Nous répondons en français, anglais et arabe.",
    includeTitle: "À indiquer dans votre message",
    include: [
      "L'adresse e-mail de votre compte KeyBank",
      "Le numéro de réservation ou de casier, s'il s'agit d'une réservation",
      "Ce qui s'est passé, et quand",
      "Des captures d'écran du message d'erreur",
    ],
    urgentTitle: "Un voyageur attend devant un casier ?",
    urgentBody:
      "Renvoyez d'abord le code depuis la réservation dans l'application. Si le casier ne s'ouvre toujours pas, écrivez-nous avec « URGENT » et le numéro du casier dans l'objet.",
    faqEyebrow: "FAQ",
    faqTitle: "Questions fréquentes",
    mailSubject: "Support request",
  },
};

export function getSupport(locale: Locale) {
  return getCopy(support, locale);
}
