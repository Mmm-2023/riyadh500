import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { pageMetaForPath } from '../content/seo'

// Arabic privacy notice at /privacy/ar. Same section order as /privacy.
// The Arabic draft still has bracketed blanks, so every section shows placeholder text for now.
// The full Arabic draft is kept off the public repo until Michael supplies the missing values.

function Placeholder({ children }: { children: string }) {
  return (
    <p className="mt-3 border-r-4 border-g-600 bg-g-50 px-4 py-3 text-[17px] leading-8">
      <b>نص مؤقت. </b>
      {children}
    </p>
  )
}

const sections: { title: string; text: string }[] = [
  { title: '1. من نحن', text: 'سيوضع هنا اسم جهة التحكم وعنوانها وبيانات التواصل بشأن الخصوصية بعد تأكيدها.' },
  { title: '2. ما البيانات التي نجمعها ولماذا', text: 'سيوضع هنا ما نحتفظ به لتسجيل دخول المصوتين والترشيحات والنشرة وملفات القادة والبيانات التقنية، مع الغرض والأساس النظامي لكل منها.' },
  { title: '3. تصحيح ملف قائد أو حذفه', text: 'سيوضع هنا شرح استخدام رابط تصحيح ملفي أو حذفه، ومدة الرد.' },
  { title: '4. مع من نشارك البيانات', text: 'ستوضع هنا قائمة مقدمي الخدمات الذين يعالجون البيانات لتشغيل الموقع.' },
  { title: '5. نقل البيانات خارج المملكة', text: 'سيوضع هنا مكان تخزين البيانات وضمانات النقل بعد المراجعة القانونية.' },
  { title: '6. مدة الاحتفاظ بالبيانات', text: 'ستوضع هنا مدد الاحتفاظ بحسابات المصوتين والترشيحات وبيانات النشرة والملفات المحذوفة بعد تأكيدها.' },
  { title: '7. حقوقك', text: 'ستوضع هنا حقوقك بموجب نظام حماية البيانات الشخصية، وكيفية ممارستها، وطريقة تقديم الشكوى.' },
  { title: '8. إلغاء الاشتراك', text: 'سيوضع هنا شرح إلغاء الاشتراك بنقرة واحدة.' },
  { title: '9. العمر', text: 'سيوضع هنا الحد الأدنى للعمر لاستخدام الموقع.' },
  { title: '10. الأمن وتسرّب البيانات', text: 'سيوضع هنا شرح كيفية حماية البيانات والتعامل مع تسرّبها.' },
  { title: '11. التغييرات على هذا الإشعار', text: 'سيوضع هنا شرح كيفية الإعلان عن التغييرات على هذا الإشعار.' },
]

export function PrivacyArabicPage() {
  return (
    <>
      <Seo meta={pageMetaForPath('/privacy/ar')} />
      <div lang="ar" dir="rtl" className="font-arabic mx-auto max-w-3xl px-5 py-12 text-right">
        <nav aria-label="اللغة" className="flex gap-4 text-[16px]">
          <Link to="/privacy" lang="en" dir="ltr" hrefLang="en" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            English
          </Link>
          <span aria-current="page" className="inline-flex min-h-11 items-center font-bold">
            العربية
          </span>
        </nav>
        <p className="mt-4 text-[16px] leading-6 font-bold text-g-600">الخصوصية</p>
        <h1 className="mt-2 text-[44px] leading-[60px] font-bold lg:text-[60px] lg:leading-[80px]">إشعار الخصوصية</h1>
        <p className="mt-3 text-[16px] leading-6 text-n-600">آخر تحديث: نص مؤقت</p>
        <p className="mt-4 border-[1.5px] border-ink px-4 py-3 text-[17px] leading-8 font-semibold" role="note">
          نص مؤقت. هذا الإشعار ليس نهائيا. كل قسم أدناه نص مؤقت حتى اعتماد إشعار الخصوصية.
        </p>
        <p className="mt-4 text-[17px] leading-8">
          سيوضّح هذا الإشعار كيف تجمع رياض 500 البيانات الشخصية وتستخدمها عند استخدامك لهذا الموقع. الأصوات مرتبطة بتسجيل دخولك ولا تُعرض مع اسمك أبدا. الترشيحات ليست علنية. الملفات النموذجية في هذا الموقع ليست لأشخاص حقيقيين.
        </p>
        {sections.map((section) => (
          <section key={section.title} className="mt-8 border-t border-ink pt-4">
            <h2 className="text-[28px] leading-10 font-bold">{section.title}</h2>
            <Placeholder>{section.text}</Placeholder>
          </section>
        ))}
        <p className="mt-8 text-[17px]">
          <Link to="/" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            العودة إلى القائمة
          </Link>
        </p>
      </div>
    </>
  )
}
