import type { LanguageCode } from '../types';

export interface LegalContent {
  title: string;
  lastUpdated: string;
  sections: { heading: string; body: string }[];
}

export type LegalContentType = 'privacyPolicy' | 'termsOfService' | 'aboutUs' | 'disclaimer';

const enPrivacyPolicy: LegalContent = {
  title: 'Privacy Policy',
  lastUpdated: 'November 18, 2026',
  sections: [
    {
      heading: 'Introduction',
      body: 'At CalculatorPro, we take your privacy seriously. This policy explains how we collect, use, and protect your information when you use our website. By using this site, you agree to the practices described in this policy.',
    },
    {
      heading: 'Information We Collect',
      body: 'We collect two types of information: information you provide voluntarily, such as your name and email when filling out the contact form, and information collected automatically, such as your IP address, browser type, operating system, the pages you visit, and the duration of your visit. We do not collect sensitive information such as credit card numbers or ID numbers.',
    },
    {
      heading: 'How We Use Your Information',
      body: 'We use the collected information to improve the user experience on our website, to respond to your inquiries and messages via the contact form, to analyze site usage and improve content and services, and to ensure site security and prevent fraud and unauthorized use.',
    },
    {
      heading: 'Cookies',
      body: 'Our website uses cookies to enhance your browsing experience. Cookies are small text files stored on your device to remember your preferences, such as your selected language and display mode. You can disable cookies in your browser settings, but this may affect some functionality of the site.',
    },
    {
      heading: 'Google AdSense and the DoubleClick DART Cookie',
      body: 'This site displays advertisements served by Google AdSense, a third-party advertising vendor. Google AdSense uses the DoubleClick DART cookie to serve ads to users based on their previous visits to this site and other sites on the internet. The DART cookie enables Google to serve personalized ads based on your interests and browsing history. Users may opt out of personalized advertising by visiting Google Ads Settings at ads.google.com/settings/ads or by visiting www.aboutads.info/choices to manage opt-outs across multiple advertising networks. For more information about how Google uses data, visit policies.google.com/technologies/partner-sites.',
    },
    {
      heading: 'Disclosure of Data to Third Parties',
      body: 'We do not sell or rent your personal information to third parties. We may share aggregated, non-identifiable information with analytics partners to improve our services. We may disclose your information if required by law or if we believe in good faith that disclosure is necessary to protect our rights or the safety of our users.',
    },
    {
      heading: 'Data Security',
      body: 'We take reasonable security measures to protect your information from unauthorized access, modification, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, so we cannot guarantee absolute security.',
    },
    {
      heading: 'Your Rights',
      body: 'You have the right to access, correct, or delete your personal information stored with us. To exercise these rights, contact us via the contact form on our site. We will respond to your request within 30 days.',
    },
    {
      heading: 'Changes to This Policy',
      body: 'We may update this privacy policy from time to time. We will post any changes on this page with an updated "Last updated" date above. We recommend you review this page periodically to stay informed of any changes.',
    },
    {
      heading: 'Contact Us',
      body: 'If you have any questions about this privacy policy, you can contact us via the Contact Us page on our site. We strive to respond to all inquiries as soon as possible.',
    },
  ],
};

const enTermsOfService: LegalContent = {
  title: 'Terms of Service',
  lastUpdated: 'November 18, 2026',
  sections: [
    {
      heading: 'Introduction',
      body: 'Welcome to CalculatorPro. By using our website, you agree to abide by the following terms and conditions. If you do not agree with any of these terms, please do not use the site.',
    },
    {
      heading: 'Service Description',
      body: 'CalculatorPro offers free online calculation tools including Age Calculator, GPA Calculator, BMI Calculator, Mortgage Calculator, Compound Interest Calculator, Loan Calculator, Calories Calculator, and Geometry Calculator. All tools are available free of charge for personal, non-commercial use.',
    },
    {
      heading: 'Use of the Site',
      body: 'You agree to use the site for legitimate purposes only and not in a way that may harm or disrupt the site. Use of the site tools for commercial purposes without prior permission is not permitted. Unauthorized access to site systems or databases is not permitted.',
    },
    {
      heading: 'Intellectual Property',
      body: 'All content on this site, including text, designs, logos, and code, is the property of CalculatorPro and is protected by intellectual property laws. Copying or redistributing site content without prior written permission is not permitted.',
    },
    {
      heading: 'Disclaimer',
      body: 'Calculator results are provided for informational purposes only and are not financial, medical, or legal advice. The results are mathematically accurate but do not take your personal circumstances into account. For financial advice, consult a licensed financial advisor. For medical advice, consult a qualified physician. We assume no responsibility for decisions you make based on our calculator results.',
    },
    {
      heading: 'Advertisements',
      body: 'The site displays advertisements from third parties such as Google AdSense to cover operational costs. We do not control the content of displayed ads and do not guarantee the accuracy of advertised products or services. Clicking on ads may take you to external sites that we do not control.',
    },
    {
      heading: 'External Links',
      body: 'The site may contain links to external websites. We do not control the content or practices of these sites and are not responsible for their privacy policies or content. A link does not imply our endorsement of the linked site.',
    },
    {
      heading: 'Limitation of Liability',
      body: 'The site and services are provided "as is" without any express or implied warranties. We are not liable for any direct, indirect, incidental, or consequential damages arising from your use of or inability to use the site.',
    },
    {
      heading: 'Changes to Terms',
      body: 'We reserve the right to modify these terms at any time. Changes take effect immediately upon posting on this page. Your continued use of the site after changes means you agree to the modified terms.',
    },
    {
      heading: 'Governing Law',
      body: 'These terms are governed by the laws applicable in the country where the site is operated. Any dispute arising from the use of the site is resolved in accordance with these laws.',
    },
    {
      heading: 'Contact Us',
      body: 'For any questions about the terms of service, contact us via the Contact Us page on our site.',
    },
  ],
};

const enAboutUs: LegalContent = {
  title: 'About Us',
  lastUpdated: 'November 18, 2026',
  sections: [
    {
      heading: 'Our Vision',
      body: 'At CalculatorPro, we believe that accurate calculation tools should be accessible to everyone, for free and in every language. Our vision is to become the go-to reference for users worldwide who need fast, accurate, and reliable calculation tools, without the need to install apps or pay subscriptions. We strive to make financial, health, and academic mathematics understandable and accessible to everyone, regardless of their background or language.',
    },
    {
      heading: 'Our Mission',
      body: 'Our mission is to simplify the everyday calculations that everyone needs. Whether you are a student calculating your GPA, a family planning to buy a home, or a person tracking their health and weight, we provide accurate, easy-to-use tools that save time and give you confidence in your decisions. Each of our calculators is carefully designed to be intuitive, fast, and works in your native language.',
    },
    {
      heading: 'What We Offer',
      body: 'We offer eight specialized calculators covering the widest range of everyday needs: Age & Date Calculator with Hijri-Gregorian converter, GPA Calculator for students, BMI & Ideal Weight Calculator, Mortgage Calculator with full amortization schedule, Compound Interest Calculator for long-term investing, general Loan Calculator, Calories & Macro Calculator, and Geometry Calculator. All tools support five languages: Arabic, English, Spanish, French, and German.',
    },
    {
      heading: 'Why CalculatorPro?',
      body: 'There are many calculators on the internet, but what sets us apart is attention to detail. Each of our calculators does not just give you the final number — it explains the mathematical formula, provides practical examples, and shares expert tips. We add rich educational content under each calculator to help you understand what you are calculating and why. We fully support the Arabic language with right-to-left layout, making the experience natural for Arabic users. Our site is fast, responsive, and works on all devices.',
    },
    {
      heading: 'Our Commitment to Quality',
      body: 'We are committed to providing accurate and up-to-date content. All mathematical formulas and equations used in our calculators are reviewed to ensure accuracy. We regularly update the educational content and blog with new articles covering financial, health, and mathematical topics. We welcome your feedback and suggestions for improving the site, which you can send via the contact page.',
    },
    {
      heading: 'Reach Us',
      body: 'We are happy to hear from you for any reason: a question, suggestion, bug report, or just a word of thanks. Use the contact form on the Contact Us page and we will get back to you as soon as possible. Our team reads every message and takes every piece of feedback into consideration to improve your experience.',
    },
  ],
};

const arPrivacyPolicy: LegalContent = {
  title: 'سياسة الخصوصية',
  lastUpdated: '18 نوفمبر 2026',
  sections: [
    {
      heading: 'مقدمة',
      body: 'نحن في CalculatorPro نولي أهمية قصوى لخصوصية مستخدمينا. توضح هذه السياسة كيف نجمع المعلومات ونستخدمها ونحميها عند استخدامك لموقعنا. باستخدامك للموقع، فإنك توافق على الممارسات الموضحة في هذه السياسة.',
    },
    {
      heading: 'المعلومات التي نجمعها',
      body: 'نجمع نوعين من المعلومات: المعلومات التي تقدمها طوعاً مثل اسمك وبريدك الإلكتروني عند ملء نموذج الاتصال، والمعلومات المجمعة تلقائياً مثل عنوان IP ونوع المتصفح ونظام التشغيل وصفحاتك التي تزورها ومدة زيارتك. لا نجمع أي معلومات حساسة مثل أرقام بطاقات الائتمان أو أرقام الهوية.',
    },
    {
      heading: 'كيف نستخدم معلوماتك',
      body: 'نستخدم المعلومات المجمعة لتحسين تجربة المستخدم في موقعنا، وللرد على استفساراتك ورسائلك عبر نموذج الاتصال، ولتحليل استخدام الموقع وتحسين محتواه وخدماته، ولضمان أمن الموقع ومنع الاحتيال والاستخدام غير المصرح به.',
    },
    {
      heading: 'ملفات تعريف الارتباط (Cookies)',
      body: 'يستخدم موقعنا ملفات تعريف الارتباط لتحسين تجربة التصفح. ملفات تعريف الارتباط هي ملفات نصية صغيرة تُخزن على جهازك لتذكر تفضيلاتك مثل اللغة المختارة ووضع العرض. يمكنك تعطيل ملفات تعريف الارتباط في إعدادات متصفحك، لكن ذلك قد يؤثر على بعض وظائف الموقع.',
    },
    {
      heading: 'Google AdSense وملف تعريف الارتباط DoubleClick DART',
      body: 'يعرض هذا الموقع إعلانات تقدمها Google AdSense، وهي شركة إعلانية تابعة لطرف ثالث. تستخدم Google AdSense ملف تعريف الارتباط DoubleClick DART لعرض الإعلانات للمستخدمين بناءً على زياراتهم السابقة لهذا الموقع ومواقع أخرى على الإنترنت. يتيح ملف تعريف الارتباط DART لـ Google عرض إعلانات مخصصة بناءً على اهتماماتك وسجل التصفح. يمكن للمستخدمين إلغاء الاشتراك في الإعلانات المخصصة من خلال زيارة إعدادات إعلانات Google على ads.google.com/settings/ads أو من خلال زيارة www.aboutads.info/choices لإدارة عمليات إلغاء الاشتراك عبر شبكات إعلانية متعددة. لمزيد من المعلومات حول كيفية استخدام Google للبيانات، تفضل بزيارة policies.google.com/technologies/partner-sites.',
    },
    {
      heading: 'الإفصاح عن البيانات للأطراف الثالثة',
      body: 'لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلومات مجمعة وغير محددة الهوية مع شركاء تحليليين لتحسين خدماتنا. قد نكشف عن معلوماتك إذا طلب منا ذلك قانونياً أو إذا اعتقدنا بحسن نية أن الكشف ضروري لحماية حقوقنا أو سلامة مستخدمينا.',
    },
    {
      heading: 'أمن البيانات',
      body: 'نتخذ تدابير أمنية معقولة لحماية معلوماتك من الوصول غير المصرح به أو التعديل أو الإفصاح أو الإتلاف. ومع ذلك، لا يمكن ضمان أمن أي طريقة نقل عبر الإنترنت أو تخزين إلكتروني بنسبة 100%، لذلك لا يمكننا ضمان الأمن المطلق.',
    },
    {
      heading: 'حقوقك',
      body: 'لديك الحق في الوصول إلى معلوماتك الشخصية المخزنة لدينا وتصحيحها أو حذفها. لطلب ممارسة هذه الحقوق، اتصل بنا عبر نموذج الاتصال في موقعنا. سنستجيب لطلبك خلال 30 يوماً.',
    },
    {
      heading: 'التغييرات على هذه السياسة',
      body: 'قد نُحدّث سياسة الخصوصية من وقت لآخر. سننشر أي تغييرات على هذه الصفحة مع تحديث تاريخ "آخر تحديث" أعلاه. ننصحك بمراجعة هذه الصفحة دورياً للبقاء على اطلاع بأي تغييرات.',
    },
    {
      heading: 'الاتصال بنا',
      body: 'إذا كان لديك أي أسئلة حول سياسة الخصوصية، يمكنك الاتصال بنا عبر صفحة "اتصل بنا" في موقعنا. نسعى للرد على جميع الاستفسارات في أقرب وقت ممكن.',
    },
  ],
};

const arTermsOfService: LegalContent = {
  title: 'شروط الاستخدام',
  lastUpdated: '18 نوفمبر 2026',
  sections: [
    {
      heading: 'مقدمة',
      body: 'مرحباً بك في CalculatorPro. باستخدامك لموقعنا، فإنك توافق على الالتزام بالشروط والأحكام التالية. إذا كنت لا توافق على أي من هذه الشروط، فيرجى عدم استخدام الموقع.',
    },
    {
      heading: 'وصف الخدمة',
      body: 'يقدم CalculatorPro أدوات حساب مجانية عبر الإنترنت تشمل حاسبة العمر، حاسبة المعدل التراكمي، حاسبة مؤشر كتلة الجسم، حاسبة الرهن العقاري، حاسبة الفائدة المركبة، حاسبة القروض، حاسبة السعرات الحرارية، وحاسبة الأشكال الهندسية. جميع الأدوات متاحة مجاناً للاستخدام الشخصي وغير التجاري.',
    },
    {
      heading: 'استخدام الموقع',
      body: 'تتعهد باستخدام الموقع لأغراض مشروعة فقط وعدم استخدامه بطريقة قد تضر بالموقع أو تعطله. لا يُسمح باستخدام أدوات الموقع لأغراض تجارية دون إذن مسبق. لا يُسمح بمحاولة الوصول غير المصرح به إلى أنظمة الموقع أو قواعد بياناته.',
    },
    {
      heading: 'الملكية الفكرية',
      body: 'جميع المحتويات في الموقع بما في ذلك النصوص والتصاميم والشعارات والأكواد البرمجية هي ملك CalculatorPro ومحمية بموجب قوانين الملكية الفكرية. لا يُسمح بنسخ أو إعادة توزيع محتوى الموقع دون إذن كتابي مسبق.',
    },
    {
      heading: 'إخلاء المسؤولية',
      body: 'تُقدم نتائج الحواسب لأغراض معلوماتية فقط وليست نصيحة مالية أو طبية أو قانونية. النتائج دقيقة رياضياً لكنها لا تأخذ في الاعتبار ظروفك الشخصية. للحصول على نصيحة مالية، استشر مستشاراً مالياً مرخصاً. للحصول على نصيحة طبية، استشر طبيباً مختصاً. لا نتحمل أي مسؤولية عن قرارات تتخذها بناءً على نتائج حواسبنا.',
    },
    {
      heading: 'الإعلانات',
      body: 'يعرض الموقع إعلانات من أطراف ثالثة مثل Google AdSense لتغطية تكاليف التشغيل. لا نتحكم في محتوى الإعلانات المعروضة ولا نضمن دقة المنتجات أو الخدمات المعلن عنها. النقر على الإعلانات قد ينقلك إلى مواقع خارجية لا نتحكم فيها.',
    },
    {
      heading: 'الروابط الخارجية',
      body: 'قد يحتوي الموقع على روابط إلى مواقع خارجية. لا نتحكم في محتوى أو ممارسات هذه المواقع ولا نتحمل مسؤولية سياسات الخصوصية أو المحتوى الخاص بها. وجود رابط لا يعني تأييدنا للموقع المرتبط.',
    },
    {
      heading: 'حدود المسؤولية',
      body: 'يُقدم الموقع والخدمات "كما هو" دون أي ضمانات صريحة أو ضمنية. لا نتحمل مسؤولية أي أضرار مباشرة أو غير مباشرة أو عرضية أو تبعية تنشأ عن استخدامك للموقع أو عدم قدرتك على استخدامه.',
    },
    {
      heading: 'التعديلات على الشروط',
      body: 'نحتفظ بالحق في تعديل هذه الشروط في أي وقت. تسري التعديلات فور نشرها على هذه الصفحة. استمرارك في استخدام الموقع بعد التعديلات يعني موافقتك على الشروط المعدلة.',
    },
    {
      heading: 'القانون المطبق',
      body: 'تخضع هذه الشروط للقوانين المطبقة في بلد تشغيل الموقع. أي نزاع ينشأ عن استخدام الموقع يُحل وفقاً لهذه القوانين.',
    },
    {
      heading: 'الاتصال بنا',
      body: 'لأي أسئلة حول شروط الاستخدام، اتصل بنا عبر صفحة "اتصل بنا" في موقعنا.',
    },
  ],
};

const arAboutUs: LegalContent = {
  title: 'من نحن',
  lastUpdated: '18 نوفمبر 2026',
  sections: [
    {
      heading: 'رؤيتنا',
      body: 'في CalculatorPro، نؤمن بأن الأدوات الحسابية الدقيقة يجب أن تكون في متناول الجميع، مجاناً وبكل لغة. رؤيتنا هي أن نصبح المرجع الأول للمستخدمين حول العالم الذين يحتاجون إلى أدوات حساب سريعة ودقيقة وموثوقة، دون الحاجة لتثبيت تطبيقات أو دفع اشتراكات. نسعى لجعل الرياضيات المالية والصحية والأكاديمية مفهومة ومتاحة لكل شخص، بصرف النظر عن خلفيته أو لغته.',
    },
    {
      heading: 'رسالتنا',
      body: 'رسالتنا هي تبسيط الحسابات اليومية التي يحتاجها كل شخص. سواء كنت طالباً يحسب معدله التراكمي، أو أسرة تخطط لشراء منزل، أو شخصاً يتابع صحته ووزنه، نقدم لك أدوات دقيقة وسهلة الاستخدام تختصر الوقت وتمنحك الثقة في قراراتك. كل حاسبة لدينا مصممة بعناية لتكون بديهية وسريعة وتعمل بلغتك الأم.',
    },
    {
      heading: 'ما نقدمه',
      body: 'نقدم ثماني حواسب متخصصة تغطي أوسع نطاق من الاحتياجات اليومية: حاسبة العمر والتاريخ مع محول هجري-ميلادي، حاسبة المعدل التراكمي للطلاب، حاسبة مؤشر كتلة الجسم والوزن المثالي، حاسبة الرهن العقاري مع جدول إطفاء كامل، حاسبة الفائدة المركبة للاستثمار طويل الأجل، حاسبة القروض العامة، حاسبة السعرات الحرارية والعناصر الغذائية، وحاسبة الأشكال الهندسية. جميع الأدوات تدعم خمس لغات: العربية والإنجليزية والإسبانية والفرنسية والألمانية.',
    },
    {
      heading: 'لماذا CalculatorPro؟',
      body: 'هناك الكثير من الحواسب على الإنترنت، لكن ما يميزنا هو الاهتمام بالتفاصيل. كل حاسبة لدينا لا تعطيك الرقم النهائي فقط، بل تشرح لك الصيغة الرياضية وتقدم أمثلة عملية ونصائح خبراء. نضيف محتوى تعليمياً غنياً تحت كل حاسبة لمساعدتك على فهم ما تحسبه ولماذا. ندعم اللغة العربية بشكل كامل مع تخطيط من اليمين إلى اليسار، مما يجعل التجربة طبيعية للمستخدم العربي. موقعنا سريع ومتجاوب ويعمل على جميع الأجهزة.',
    },
    {
      heading: 'التزامنا بالجودة',
      body: 'نلتزم بتقديم محتوى دقيق ومحدث. تُراجع جميع الصيغ الرياضية والمعادلات المستخدمة في حواسبنا للتأكد من دقتها. نُحدّث المحتوى التعليمي والمدونة بانتظام بمقالات جديدة تغطي مواضيع مالية وصحية ورياضية. نرحب بملاحظاتك واقتراحاتك لتحسين الموقع، ويمكنك إرسالها عبر صفحة الاتصال.',
    },
    {
      heading: 'الوصول إلينا',
      body: 'يسعدنا تواصلك معنا لأي سبب: سؤال، اقتراح، تقرير خطأ، أو مجرد كلمة شكر. استخدم نموذج الاتصال في صفحة "اتصل بنا" وسنرد عليك في أقرب وقت ممكن. فريقنا يقرأ كل رسالة ويأخذ كل ملاحظة بعين الاعتبار لتحسين تجربتك.',
    },
  ],
};

const enDisclaimer: LegalContent = {
  title: 'Disclaimer',
  lastUpdated: 'November 18, 2026',
  sections: [
    {
      heading: 'General Information Only',
      body: 'All calculators and content on CalculatorPro are provided for general informational and educational purposes only. They do not constitute professional advice of any kind. While our results are mathematically accurate based on the inputs you provide, they are estimates that do not account for your personal circumstances, and they should never be treated as a substitute for advice from a qualified professional.',
    },
    {
      heading: 'Not Medical or Health Advice',
      body: 'The BMI Calculator, Calorie & Macro Calculator, and all health-related content are provided for informational purposes only. They are not medical advice and are not a substitute for consultation with a qualified physician, registered dietitian, or other licensed healthcare provider. BMI in particular is a screening tool with known limitations: it does not distinguish muscle from fat and may misclassify athletes, older adults, and pregnant women. Always consult a healthcare professional before starting a diet, exercise program, or weight-loss plan, or before making decisions based on any health metric produced by this site.',
    },
    {
      heading: 'Not Financial Advice',
      body: 'The Mortgage Calculator, Loan Calculator, Compound Interest Calculator, and all finance-related content are provided for educational purposes only. They are not financial, investment, tax, or legal advice, and using them does not create an advisor-client relationship of any kind. Calculated payments, interest totals, and investment projections are estimates based on the figures you enter and assumptions such as a fixed interest rate; actual results will vary due to fees, taxes, market fluctuations, and lender terms. Before making any borrowing, investing, or home-purchase decision, consult a licensed financial advisor, accountant, or other qualified professional who can evaluate your complete situation.',
    },
    {
      heading: 'No Liability for Decisions Based on Results',
      body: 'CalculatorPro assumes no responsibility or liability for any loss, damage, or inconvenience arising from decisions made, or actions taken, based on the results or content of this site. Your use of the calculators is entirely at your own risk. If you rely on a result, you do so at your own discretion and should verify it independently before acting on it.',
    },
    {
      heading: 'Accuracy and Availability',
      body: 'We review our formulas carefully and update content regularly, but we do not warrant that any calculation, article, or tool is complete, accurate, or free of errors, nor that the site will always be available or uninterrupted. Content may change without notice.',
    },
    {
      heading: 'Questions',
      body: 'If you are unsure whether a result applies to your situation, ask us via the Contact Us page — or, better, consult an appropriately licensed professional in the relevant field.',
    },
  ],
};

const arDisclaimer: LegalContent = {
  title: 'إخلاء مسؤولية',
  lastUpdated: '18 نوفمبر 2026',
  sections: [
    {
      heading: 'معلومات عامة فقط',
      body: 'جميع الحواسب والمحتوى في CalculatorPro مقدم لأغراض المعلومات والتعليم العام فقط، ولا يشكل بأي حال استشارة مهنية. ورغم أن نتائجنا دقيقة رياضياً بناءً على البيانات التي تدخلها، فهي تقديرات لا تأخذ ظروفك الشخصية في الاعتبار، ولا ينبغي أبداً اعتبارها بديلاً عن استشارة مختص مؤهل.',
    },
    {
      heading: 'ليست نصيحة طبية أو صحية',
      body: 'حاسبة مؤشر كتلة الجسم وحاسبة السعرات والعناصر الغذائية وكل المحتوى الصحي تُقدم لأغراض معلوماتية فقط. وهي ليست نصيحة طبية ولا بديلاً عن استشارة طبيب مؤهل أو أخصائي تغذية مسجل أو أي مقدم رعاية صحية مرخص. مؤشر كتلة الجسم تحديداً أداة فرز لها حدود معروفة: فهو لا يميز بين العضلات والدهون وقد يصنف الرياضيين وكبار السن والحوامل بشكل خاطئ. استشر دائماً مختصاً في الرعاية الصحية قبل بدء أي نظام غذائي أو برنامج تمارين أو خطة لإنقاص الوزن، أو قبل اتخاذ أي قرار بناءً على أي مؤشر صحي ينتج عن هذا الموقع.',
    },
    {
      heading: 'ليست نصيحة مالية',
      body: 'حاسبة الرهن العقاري وحاسبة القروض وحاسبة الفائدة المركبة وكل المحتوى المالي تُقدم لأغراض تعليمية فقط. وهي ليست استشارة مالية أو استثمارية أو ضريبية أو قانونية، ولا ينشأ عن استخدامها أي علاقة مع مستشار مالي. الدفعات المحسوبة وإجماليات الفائدة وتوقعات الاستثمار تقديرات مبنية على الأرقام التي تدخلها وافتراضات مثل سعر الفائدة الثابت؛ وستختلف النتائج الفعلية بسبب الرسوم والضرائب وتقلبات السوق وشروط المُقرض. قبل اتخاذ أي قرار بشأن الاقتراض أو الاستثمار أو شراء منزل، استشر مستشاراً مالياً مرخصاً أو محاسباً أو أي مختص مؤهل يمكنه تقييم وضعك الكامل.',
    },
    {
      heading: 'لا مسؤولية عن القرارات المبنية على النتائج',
      body: 'لا يتحمل CalculatorPro أي مسؤولية عن أي خسارة أو ضرر أو إزعاج ينشأ عن قرارات تُتخذ أو إجراءات تُت بناءً على نتائج أو محتوى هذا الموقع. استخدامك للحسابات يقع على مسؤوليتك الخاصة بالكامل. إذا اعتمدت على نتيجة ما، فذلك بتقديرك الخاص وعليك التحقق منها بشكل مستقل قبل التصرف بناءً عليها.',
    },
    {
      heading: 'الدقة والتوفر',
      body: 'نراجع صيغنا بعناية ونحدث المحتوى بانتظام، لكننا لا نضمن أن أي حساب أو مقال أو أداة كاملة أو خالية من الأخطاء، ولا أن الموقع سيكون متاحاً دائماً دون انقطاع. قد يتغير المحتوى دون إشعار مسبق.',
    },
    {
      heading: 'استفسارات',
      body: 'إذا لم تكن متأكداً من مدى ملاءمة أي نتيجة لوضعك، اسألنا عبر صفحة الاتصال بنا — أو الأفضل من ذلك، استشر مختصاً مرخصاً في المجال المعني.',
    },
  ],
};

const legalByLang: Record<LanguageCode, Record<LegalContentType, LegalContent>> = {
  en: { privacyPolicy: enPrivacyPolicy, termsOfService: enTermsOfService, aboutUs: enAboutUs, disclaimer: enDisclaimer },
  ar: { privacyPolicy: arPrivacyPolicy, termsOfService: arTermsOfService, aboutUs: arAboutUs, disclaimer: arDisclaimer },
  es: { privacyPolicy: enPrivacyPolicy, termsOfService: enTermsOfService, aboutUs: enAboutUs, disclaimer: enDisclaimer },
  fr: { privacyPolicy: enPrivacyPolicy, termsOfService: enTermsOfService, aboutUs: enAboutUs, disclaimer: enDisclaimer },
  de: { privacyPolicy: enPrivacyPolicy, termsOfService: enTermsOfService, aboutUs: enAboutUs, disclaimer: enDisclaimer },
};

export function getLegalContent(type: LegalContentType, lang: LanguageCode): LegalContent {
  return legalByLang[lang][type];
}

export const privacyPolicy = enPrivacyPolicy;
export const termsOfService = enTermsOfService;
export const aboutUs = enAboutUs;
export const disclaimer = enDisclaimer;
