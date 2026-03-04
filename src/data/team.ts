export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export const team: TeamMember[] = [];

export const testimonials = [
  {
    name: "Murat Özkan",
    company: "TechCorp",
    role: "CIO",
    text: "testimonial1",
    quote_tr:
      "Sirdaryo ekibi, dijital dönüşüm projemizde mükemmel bir iş ortağı oldu. Profesyonel yaklaşımları ve teknik uzmanlıkları sayesinde projemizi zamanında ve bütçe dahilinde tamamladık.",
    quote_en:
      "The Sirdaryo team was an excellent business partner in our digital transformation project. Thanks to their professional approach and technical expertise, we completed our project on time and within budget.",
    quote_uz:
      "Sirdaryo jamoasi raqamli transformatsiya loyihamizda ajoyib biznes hamkor bo'ldi. Professional yondashuvlari va texnik tajribalari tufayli loyihamizni o'z vaqtida va byudjet doirasida yakunladik.",
    quote_ru:
      "Команда Sirdaryo стала отличным деловым партнёром в нашем проекте цифровой трансформации. Благодаря профессиональному подходу и техническому опыту мы завершили проект в срок и в рамках бюджета.",
  },
  {
    name: "Zeynep Arslan",
    company: "InnoSoft",
    role: "COO",
    text: "testimonial2",
    quote_tr:
      "ERP entegrasyonu konusunda Sirdaryo'nun desteği paha biçilemez oldu. Karmaşık iş süreçlerimizi başarıyla dijitalleştirdik ve operasyonel verimliliğimizi %35 artırdık.",
    quote_en:
      "Sirdaryo's support in ERP integration was invaluable. We successfully digitized our complex business processes and increased our operational efficiency by 35%.",
    quote_uz:
      "ERP integratsiyasi bo'yicha Sirdaryo ning qo'llab-quvvatlashi bebahodir. Biz murakkab biznes jarayonlarimizni muvaffaqiyatli raqamlashtirdik va operatsion samaradorligimizni 35% ga oshirdik.",
    quote_ru:
      "Поддержка Sirdaryo в интеграции ERP была бесценной. Мы успешно оцифровали наши сложные бизнес-процессы и повысили операционную эффективность на 35%.",
  },
  {
    name: "Ali Koç",
    company: "SecureNet",
    role: "CISO",
    text: "testimonial3",
    quote_tr:
      "Siber güvenlik alanındaki uzmanlıkları ve proaktif yaklaşımları ile şirketimizin güvenlik seviyesini önemli ölçüde yükselttik. 7/24 izleme hizmetleri sayesinde gönül rahatlığıyla çalışıyoruz.",
    quote_en:
      "With their expertise and proactive approach in cybersecurity, we significantly elevated our company's security level. Thanks to their 24/7 monitoring services, we work with peace of mind.",
    quote_uz:
      "Kiberxavfsizlik sohasidagi tajribalari va proaktiv yondashuvlari bilan kompaniyamizning xavfsizlik darajasini sezilarli darajada oshirdik. 7/24 monitoring xizmatlari tufayli xotirjam ishlaymiz.",
    quote_ru:
      "Благодаря их экспертизе и проактивному подходу в кибербезопасности мы значительно повысили уровень безопасности нашей компании. Благодаря круглосуточному мониторингу мы работаем со спокойной душой.",
  },
];
