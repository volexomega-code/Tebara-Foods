export const sectors = [
  {
    "id": "horeca",
    "channel": "horeca_supply",
    "img": "/images/tebara/w01-wide.webp",
    "ar": [
      "المطاعم والفنادق",
      "كام كيلو بطاطس محتاج ليلة الخميس؟",
      "لو الشيف بيطلع ٨٠ طبق برجر في الليلة، فرق ٢٠ جرام في الحصة يغيّر طلبه ١٫٦ كيلو. احسبها بوزن البطاطس المجمّدة قبل القلي.",
      "عدد الحصص في الأسبوع",
      "وزن الحصة بالجرام قبل القلي",
      "احسب احتياج المطبخ",
      "كجم في الأسبوع"
    ],
    "en": [
      "Restaurants & hotels",
      "How many kilos for the Friday rush?",
      "At 80 burger orders, an extra 20 g per portion adds 1.6 kg to one service. Start with frozen weight before frying.",
      "Weekly portions",
      "Frozen grams per portion",
      "Plan kitchen supply",
      "kg per week"
    ]
  },
  {
    "id": "retail",
    "channel": "retail_supply",
    "img": "/images/tebara/w02-wide.webp",
    "ar": [
      "التجزئة والسوبرماركت",
      "على رف الفريزر، إيه اللي يفرق بين كيسين؟",
      "اللي بيشتري لساندوتشات المدرسة بيدوّر على حاجة غير اللي بيحضّر عزومة. ابدأ بتقطيعتين لاستخدامين مختلفين وحدّد كام كيس من كل صنف لكل فرع.",
      "عدد الفروع",
      "أكياس من الصنف لكل فرع",
      "جهّز طلب إدراج الصنف",
      "كيس في أول توريد"
    ],
    "en": [
      "Retail & supermarkets",
      "What separates two packs on the freezer shelf?",
      "A lunchbox shopper and a family hosting dinner make different choices. Start with two uses, then size the opening order for each cut.",
      "Store count",
      "Bags of this cut per store",
      "Plan a retail listing",
      "bags in the opening order"
    ]
  },
  {
    "id": "distribution",
    "channel": "distribution",
    "img": "/images/tebara/factory-aerial.webp",
    "ar": [
      "التوزيع",
      "عربيتك هتعدّي على كام نقطة؟",
      "مطعم بيطلب كل يومين ومحل بيستلم كل أسبوع. افصل كل خط حسب نوع العميل، وحدّد حمولة الزيارة قبل ما تجمع طلبات الشهر.",
      "مدن التغطية ونوع العملاء",
      "عدد الزيارات في الشهر",
      "ناقش خط التوزيع",
      "كجم لكل زيارة"
    ],
    "en": [
      "Distribution",
      "How many stops on your route?",
      "A restaurant may restock twice a week while a shop takes one weekly drop. Group the stops by channel and estimate one load at a time.",
      "Towns and customer types",
      "Monthly drops",
      "Discuss this route",
      "kg per drop"
    ]
  },
  {
    "id": "export",
    "channel": "export_inquiry",
    "img": "/images/tebara/fries-production-line.webp",
    "ar": [
      "الاستيراد",
      "أول سؤال قبل الشحن، البضاعة رايحة فين؟",
      "بلد الوصول بيغيّر متطلبات الملصق والمستندات. حدّد الميناء واللغة والمستندات المطلوبة علشان نراجع إمكانية التوريد للوجهة.",
      "ميناء الوصول ولغة الملصق",
      "المستندات المطلوبة",
      "اطلب مراجعة الشحنة",
      "كجم للشحنة"
    ],
    "en": [
      "Import enquiries",
      "Which port will receive the first shipment?",
      "Destination requirements shape the label and paperwork. Share the port, label language and document list for the team to review.",
      "Arrival port and label language",
      "Requested documents",
      "Request shipment review",
      "kg per shipment"
    ]
  }
] as const;
