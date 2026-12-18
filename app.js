'use strict';

/* Trade Book Analysis v4.0.5 — API-only standalone browser application.
   The read-only API key is held only in memory. No key or trade data is written to storage. */

const BUILD_VERSION = '4.0.5';
const CURRENCY = 'INR';
const LANGUAGES = {
  ml: { name: 'Malayalam', locale: 'ml-IN', dir: 'ltr' },
  en: { name: 'English', locale: 'en-IN', dir: 'ltr' },
  hi: { name: 'Hindi', locale: 'hi-IN', dir: 'ltr' },
  es: { name: 'Spanish', locale: 'es-ES', dir: 'ltr' },
  fr: { name: 'French', locale: 'fr-FR', dir: 'ltr' },
  ar: { name: 'Arabic', locale: 'ar', dir: 'rtl' },
  zh: { name: 'Chinese (Simplified)', locale: 'zh-CN', dir: 'ltr' },
  bn: { name: 'Bengali', locale: 'bn-BD', dir: 'ltr' },
  pt: { name: 'Portuguese', locale: 'pt-PT', dir: 'ltr' },
  ru: { name: 'Russian', locale: 'ru-RU', dir: 'ltr' }
};

const I18N = {
  en: {
    tagline: 'Trading Performance Analyzer', workspace: 'ANALYSIS WORKSPACE', startTitle: 'Prepare your report',
    apiKeyLabel: 'TradeBook Read-only API Key', apiHelp: 'Paste the read-only key created in TradeBook. It is used only to read your synced records and is not saved by this website.',
       
    
    languageLabel: 'Language (PDF Report)', analysisButton: 'Analysis',
    privacyNote: 'TradeBook records are fetched from your Cloud API and analysed in this browser. The read-only key is used only for this request and is not saved by this site.',
    workingLabel: 'PLEASE WAIT', loadingTitle: 'Analyzing Your Trading Data',
    loadingDescription: 'We are calculating your performance and preparing your professional reports.',
    stepData: 'Processing Data', stepTrades: 'Analyzing Trades', stepReports: 'Creating Reports', stepPdf: 'Preparing PDF',
    completeLabel: 'ANALYSIS COMPLETED', resultsTitle: 'Analysis Report Ready',
    resultsDescription: 'Your trading analysis reports are ready to download.',
    intradayTitle: 'Intraday Trading Analysis', intradayDesc: 'Day-trading performance, costs, risk and improvement plan.',
    swingTitle: 'Swing Trading Analysis', swingDesc: 'Holding-period performance, risk and consistency.',
    longTitle: 'Long-Term Trading Analysis', longDesc: 'Position performance, investment growth and portfolio insights.',
    combinedTitle: 'Combined Trading Analysis', combinedDesc: 'A comparison of Intraday, Swing and Long-Term trading.',
    downloadPdf: 'Download PDF', okButton: 'OK', okHelp: 'OK returns to the first page and clears this session.',
    trades: 'trades', fetchedFromCloud: 'fetched from TradeBook Cloud API', unclassified: 'unclassified', available: 'available', noData: 'No trades for this category',
    
    
    errorApi: 'Enter your TradeBook read-only API key.', 
    
    errorPdf: 'The PDF generator did not load. Check your internet connection and reload this page.',
    working: 'Analysis is running…', downloadDone: 'PDF downloaded: {name}', resetConfirm: 'Return to the first page? Any reports not downloaded will be cleared.',
    dataOnly: 'Some metrics are unavailable because the TradeBook Cloud API records does not contain the required fields.',
    apiErrorPrefix: 'TradeBook API request failed: ',
    noReport: 'The report content is not ready. Run Analysis again.',
    securityWarning: 'Security note: this static website sends your key directly from your browser to TradeBook Cloud API. Use a private device. For a public service, use a secure backend proxy.',
    parsedSummary: '{count} records found · {classified} classified',
    unknown: 'Not available', currency: 'INR'
  },
  ml: {
    tagline: 'ട്രേഡിംഗ് പ്രകടന വിശകലനം', workspace: 'വിശകലന പ്രവർത്തന മേഖല', startTitle: 'റിപ്പോർട്ട് തയ്യാറാക്കുക',
    apiKeyLabel: 'TradeBook Read-only API Key', apiHelp: 'TradeBook-ൽ സൃഷ്ടിച്ച Read-only API Key നൽകുക. Synced records വായിക്കാൻ മാത്രം ഉപയോഗിക്കും; ഈ വെബ്സൈറ്റിൽ സേവ് ചെയ്യില്ല.',
       
    
    languageLabel: 'ഭാഷ (PDF റിപ്പോർട്ട്)', analysisButton: 'Analysis',
    privacyNote: 'TradeBook Cloud API-യിൽ നിന്ന് റെക്കോർഡുകൾ നേരിട്ട് എടുത്ത് ഈ ബ്രൗസറിൽ വിശകലനം ചെയ്യും. Read-only Key ഈ അഭ്യർത്ഥനയ്ക്കായി മാത്രം ഉപയോഗിക്കും; സേവ് ചെയ്യില്ല.',
    workingLabel: 'ദയവായി കാത്തിരിക്കുക', loadingTitle: 'ട്രേഡിംഗ് ഡാറ്റ വിശകലനം ചെയ്യുന്നു',
    loadingDescription: 'നിങ്ങളുടെ പ്രകടനം കണക്കാക്കി പ്രൊഫഷണൽ റിപ്പോർട്ടുകൾ തയ്യാറാക്കുന്നു.',
    stepData: 'ഡാറ്റ പരിശോധിക്കുന്നു', stepTrades: 'ട്രേഡുകൾ വിശകലനം ചെയ്യുന്നു', stepReports: 'റിപ്പോർട്ടുകൾ തയ്യാറാക്കുന്നു', stepPdf: 'PDF തയ്യാറാക്കുന്നു',
    completeLabel: 'വിശകലനം പൂർത്തിയായി', resultsTitle: 'വിശകലന റിപ്പോർട്ട് തയ്യാറായി',
    resultsDescription: 'നിങ്ങളുടെ ട്രേഡിംഗ് വിശകലന റിപ്പോർട്ടുകൾ Download ചെയ്യാം.',
    intradayTitle: 'Intraday Trading Analysis', intradayDesc: 'ദിവസ ട്രേഡിംഗ് പ്രകടനം, ചെലവുകൾ, റിസ്ക്, മെച്ചപ്പെടുത്തൽ പദ്ധതി.',
    swingTitle: 'Swing Trading Analysis', swingDesc: 'Holding Period പ്രകടനം, റിസ്ക്, സ്ഥിരത.',
    longTitle: 'Long-Term Trading Analysis', longDesc: 'നിക്ഷേപ പ്രകടനം, വളർച്ച, Portfolio വിവരങ്ങൾ.',
    combinedTitle: 'Combined Trading Analysis', combinedDesc: 'Intraday, Swing, Long-Term എന്നിവയുടെ താരതമ്യം.',
    downloadPdf: 'Download PDF', okButton: 'OK', okHelp: 'OK അമർത്തിയാൽ ആദ്യ പേജിലേക്ക് മടങ്ങി ഈ Session Reset ചെയ്യും.',
    trades: 'ട്രേഡുകൾ', fetchedFromCloud: 'TradeBook Cloud API-യിൽ നിന്ന് ലഭിച്ചു', unclassified: 'തിരിച്ചറിയാത്തവ', available: 'ലഭ്യമാണ്', noData: 'ഈ വിഭാഗത്തിൽ ട്രേഡുകൾ ലഭ്യമല്ല',
    
    
    errorApi: 'TradeBook Read-only API Key നൽകുക.', 
    
    errorPdf: 'PDF Generator ലോഡ് ചെയ്തില്ല. Internet പരിശോധിച്ച് പേജ് Reload ചെയ്യുക.',
    working: 'വിശകലനം നടക്കുന്നു…', downloadDone: 'PDF Download ചെയ്തു: {name}', resetConfirm: 'ആദ്യ പേജിലേക്ക് മടങ്ങണോ? Download ചെയ്യാത്ത റിപ്പോർട്ടുകൾ ഈ Session-ൽ നിന്ന് നീങ്ങും.',
    dataOnly: 'TradeBook Cloud API റെക്കോർഡുകളിൽ ആവശ്യമായ ഫീൽഡുകൾ ഇല്ലാത്തതിനാൽ ചില കണക്കുകൾ ലഭ്യമല്ല.',
    apiErrorPrefix: 'TradeBook API Request പരാജയപ്പെട്ടു: ', noReport: 'റിപ്പോർട്ട് തയ്യാറായിട്ടില്ല. Analysis വീണ്ടും നടത്തുക.',
    securityWarning: 'സുരക്ഷാ കുറിപ്പ്: ഈ Static Website നിങ്ങളുടെ Key ബ്രൗസറിൽ നിന്ന് TradeBook Cloud API-യിലേക്ക് നേരിട്ട് അയക്കും. സ്വന്തം ഉപകരണത്തിൽ മാത്രം ഉപയോഗിക്കുക. Public Website-ന് Secure Backend ആവശ്യമാണ്.',
    parsedSummary: '{count} റെക്കോർഡുകൾ · {classified} തിരിച്ചറിഞ്ഞു', unknown: 'ലഭ്യമല്ല', currency: 'INR'
  },
  hi: {
    tagline: 'ट्रेडिंग प्रदर्शन विश्लेषक', workspace: 'विश्लेषण कार्यक्षेत्र', startTitle: 'अपनी रिपोर्ट तैयार करें',
    apiKeyLabel: 'TradeBook Read-only API Key', apiHelp: 'केवल इस विश्लेषण के लिए उपयोग होगी। वेबसाइट में सेव नहीं होगी।',
       
     languageLabel: 'भाषा (PDF रिपोर्ट)', analysisButton: 'Analysis',
    privacyNote: 'TradeBook Cloud API से रिकॉर्ड सीधे लेकर इसी ब्राउज़र में विश्लेषण किया जाता है। Read-only Key केवल इस अनुरोध के लिए उपयोग होती है और वेबसाइट में सेव नहीं होती।',
    workingLabel: 'कृपया प्रतीक्षा करें', loadingTitle: 'आपके ट्रेडिंग डेटा का विश्लेषण हो रहा है', loadingDescription: 'हम प्रदर्शन की गणना करके पेशेवर रिपोर्ट तैयार कर रहे हैं।',
    stepData: 'डेटा संसाधित करना', stepTrades: 'ट्रेड का विश्लेषण', stepReports: 'रिपोर्ट बनाना', stepPdf: 'PDF तैयार करना',
    completeLabel: 'विश्लेषण पूरा हुआ', resultsTitle: 'विश्लेषण रिपोर्ट तैयार है', resultsDescription: 'आपकी ट्रेडिंग विश्लेषण रिपोर्ट डाउनलोड के लिए तैयार हैं।',
    intradayTitle: 'Intraday Trading Analysis', intradayDesc: 'डे-ट्रेडिंग प्रदर्शन, लागत, जोखिम और सुधार योजना।',
    swingTitle: 'Swing Trading Analysis', swingDesc: 'होल्डिंग अवधि, जोखिम और निरंतरता।', longTitle: 'Long-Term Trading Analysis', longDesc: 'निवेश प्रदर्शन, वृद्धि और पोर्टफोलियो जानकारी।',
    combinedTitle: 'Combined Trading Analysis', combinedDesc: 'Intraday, Swing और Long-Term ट्रेडिंग की तुलना।',
    downloadPdf: 'Download PDF', okButton: 'OK', okHelp: 'OK दबाने से पहला पेज खुलेगा और यह Session साफ होगा।', trades: 'ट्रेड', fetchedFromCloud: 'TradeBook Cloud API से प्राप्त', unclassified: 'अवर्गीकृत', available: 'उपलब्ध', noData: 'इस श्रेणी में कोई ट्रेड नहीं',
     
    errorApi: 'अपनी TradeBook Read-only API Key दर्ज करें।',  
    errorPdf: 'PDF जनरेटर लोड नहीं हुआ। इंटरनेट जाँचकर पेज रीलोड करें।', working: 'विश्लेषण चल रहा है…', downloadDone: 'PDF डाउनलोड हुई: {name}', resetConfirm: 'पहले पेज पर लौटें? डाउनलोड न की गई रिपोर्टें साफ हो जाएँगी।',
    dataOnly: 'आवश्यक फ़ील्ड न होने के कारण कुछ मेट्रिक्स उपलब्ध नहीं हैं।', apiErrorPrefix: 'TradeBook API अनुरोध विफल: ', noReport: 'रिपोर्ट तैयार नहीं है। Analysis फिर से चलाएँ।',
    securityWarning: 'सुरक्षा: यह Static Website आपकी Key को ब्राउज़र से सीधे TradeBook Cloud API को भेजती है। निजी डिवाइस पर उपयोग करें; Public Website के लिए Secure Backend चाहिए।',
    parsedSummary: '{count} रिकॉर्ड · {classified} पहचाने गए', unknown: 'उपलब्ध नहीं', currency: 'INR'
  },
  es: {
    tagline: 'Analizador del rendimiento de trading', workspace: 'ESPACIO DE ANÁLISIS', startTitle: 'Prepare su informe',
    apiKeyLabel: 'Clave API de solo lectura de TradeBook', apiHelp: 'Se usa solo para este análisis. No se guarda en este sitio.', 
       
    languageLabel: 'Idioma (informe PDF)', analysisButton: 'Analysis', privacyNote: 'Los registros se obtienen directamente de TradeBook Cloud API y se analizan en este navegador. La clave de solo lectura se usa únicamente para esta solicitud y este sitio no la guarda.',
    workingLabel: 'ESPERE', loadingTitle: 'Analizando sus datos de trading', loadingDescription: 'Calculamos su rendimiento y preparamos informes profesionales.',
    stepData: 'Procesando datos', stepTrades: 'Analizando operaciones', stepReports: 'Creando informes', stepPdf: 'Preparando PDF',
    completeLabel: 'ANÁLISIS COMPLETADO', resultsTitle: 'Informe de análisis listo', resultsDescription: 'Sus informes están listos para descargar.',
    intradayTitle: 'Intraday Trading Analysis', intradayDesc: 'Rendimiento diario, costes, riesgo y plan de mejora.', swingTitle: 'Swing Trading Analysis', swingDesc: 'Periodo de tenencia, riesgo y consistencia.',
    longTitle: 'Long-Term Trading Analysis', longDesc: 'Rendimiento de posiciones, crecimiento y cartera.', combinedTitle: 'Combined Trading Analysis', combinedDesc: 'Comparación de Intraday, Swing y Long-Term.',
    downloadPdf: 'Download PDF', okButton: 'OK', okHelp: 'OK vuelve a la primera página y borra esta sesión.', trades: 'operaciones', fetchedFromCloud: 'obtenidas de TradeBook Cloud API', unclassified: 'sin clasificar', available: 'disponibles', noData: 'No hay operaciones en esta categoría',
     
    errorApi: 'Introduzca su clave API de TradeBook Cloud API.',  
    errorPdf: 'No se cargó el generador PDF. Compruebe Internet y recargue la página.', working: 'El análisis está en curso…', downloadDone: 'PDF descargado: {name}',
    resetConfirm: '¿Volver a la primera página? Se borrarán los informes no descargados.', dataOnly: 'Algunas métricas no están disponibles porque faltan campos.',
    apiErrorPrefix: 'Falló la solicitud de TradeBook API: ', noReport: 'El informe no está listo. Ejecute Analysis otra vez.', securityWarning: 'Seguridad: este sitio envía la clave desde el navegador directamente a TradeBook Cloud API. Use un dispositivo privado; un sitio público requiere un backend seguro.',
    parsedSummary: '{count} registros · {classified} clasificados', unknown: 'No disponible', currency: 'INR'
  },
  fr: {
    tagline: 'Analyseur de performance de trading', workspace: 'ESPACE D’ANALYSE', startTitle: 'Préparer votre rapport',
    apiKeyLabel: 'Clé API en lecture seule TradeBook', apiHelp: 'Utilisée uniquement pour cette analyse. Elle n’est pas enregistrée sur ce site.', 
       
    languageLabel: 'Langue (rapport PDF)', analysisButton: 'Analysis', privacyNote: 'Les enregistrements sont récupérés directement depuis TradeBook Cloud API et analysés dans ce navigateur. La clé en lecture seule sert uniquement à cette requête et n’est pas enregistrée par ce site.',
    workingLabel: 'VEUILLEZ PATIENTER', loadingTitle: 'Analyse de vos données de trading', loadingDescription: 'Nous calculons vos performances et préparons des rapports professionnels.',
    stepData: 'Traitement des données', stepTrades: 'Analyse des transactions', stepReports: 'Création des rapports', stepPdf: 'Préparation du PDF',
    completeLabel: 'ANALYSE TERMINÉE', resultsTitle: 'Rapport prêt', resultsDescription: 'Vos rapports sont prêts à être téléchargés.',
    intradayTitle: 'Intraday Trading Analysis', intradayDesc: 'Performance journalière, coûts, risque et plan d’amélioration.', swingTitle: 'Swing Trading Analysis', swingDesc: 'Durée de détention, risque et régularité.',
    longTitle: 'Long-Term Trading Analysis', longDesc: 'Performance des positions, croissance et portefeuille.', combinedTitle: 'Combined Trading Analysis', combinedDesc: 'Comparaison Intraday, Swing et Long-Term.',
    downloadPdf: 'Download PDF', okButton: 'OK', okHelp: 'OK revient à la première page et efface cette session.', trades: 'transactions', fetchedFromCloud: 'récupérées depuis TradeBook Cloud API', unclassified: 'non classées', available: 'disponibles', noData: 'Aucune transaction dans cette catégorie',
     
    errorApi: 'Saisissez votre clé API TradeBook Cloud API.',  
    errorPdf: 'Le générateur PDF ne s’est pas chargé. Vérifiez Internet et rechargez la page.', working: 'Analyse en cours…', downloadDone: 'PDF téléchargé : {name}',
    resetConfirm: 'Revenir à la première page ? Les rapports non téléchargés seront effacés.', dataOnly: 'Certaines mesures sont indisponibles car des champs sont absents.',
    apiErrorPrefix: 'Échec de la requête TradeBook API : ', noReport: 'Le rapport n’est pas prêt. Relancez Analysis.', securityWarning: 'Sécurité : ce site envoie directement votre clé du navigateur à TradeBook Cloud API. Utilisez un appareil privé ; un site public nécessite un serveur sécurisé.',
    parsedSummary: '{count} enregistrements · {classified} classés', unknown: 'Indisponible', currency: 'INR'
  },
  ar: {
    tagline: 'محلل أداء التداول', workspace: 'مساحة التحليل', startTitle: 'إعداد التقرير', apiKeyLabel: 'مفتاح API للقراءة فقط من TradeBook',
    apiHelp: 'يُستخدم لهذا التحليل فقط ولا يتم حفظه في الموقع.',    
     languageLabel: 'لغة تقرير PDF', analysisButton: 'Analysis',
    privacyNote: 'تُجلب السجلات مباشرة من TradeBook Cloud API وتُحلل في هذا المتصفح. يُستخدم مفتاح القراءة فقط لهذا الطلب ولا يحفظه هذا الموقع.', workingLabel: 'يرجى الانتظار',
    loadingTitle: 'جارٍ تحليل بيانات التداول', loadingDescription: 'نحسب الأداء ونُعد التقارير الاحترافية.', stepData: 'معالجة البيانات', stepTrades: 'تحليل الصفقات', stepReports: 'إنشاء التقارير', stepPdf: 'إعداد PDF',
    completeLabel: 'اكتمل التحليل', resultsTitle: 'تقرير التحليل جاهز', resultsDescription: 'تقارير التداول جاهزة للتنزيل.', intradayTitle: 'Intraday Trading Analysis', intradayDesc: 'أداء التداول اليومي والتكاليف والمخاطر وخطة التحسين.',
    swingTitle: 'Swing Trading Analysis', swingDesc: 'مدة الاحتفاظ والمخاطر والاتساق.', longTitle: 'Long-Term Trading Analysis', longDesc: 'أداء المراكز والنمو ونظرة المحفظة.',
    combinedTitle: 'Combined Trading Analysis', combinedDesc: 'مقارنة Intraday وSwing وLong-Term.', downloadPdf: 'Download PDF', okButton: 'OK', okHelp: 'يعيدك OK إلى الصفحة الأولى ويمسح هذه الجلسة.',
    trades: 'صفقات', fetchedFromCloud: 'تم جلبها من TradeBook Cloud API', unclassified: 'غير مصنفة', available: 'متاحة', noData: 'لا توجد صفقات في هذه الفئة', 
     errorApi: 'أدخل مفتاح TradeBook Read-only API.', 
     errorPdf: 'تعذر تحميل منشئ PDF. تحقق من الإنترنت وأعد تحميل الصفحة.',
    working: 'التحليل جارٍ…', downloadDone: 'تم تنزيل PDF: {name}', resetConfirm: 'العودة إلى الصفحة الأولى؟ ستُمسح التقارير التي لم تُنزّل.',
    dataOnly: 'بعض المقاييس غير متاحة لغياب الحقول المطلوبة.', apiErrorPrefix: 'فشل طلب TradeBook API: ', noReport: 'التقرير غير جاهز. أعد تشغيل Analysis.',
    securityWarning: 'ملاحظة أمنية: يرسل هذا الموقع الثابت المفتاح من المتصفح مباشرة إلى TradeBook Cloud API. استخدم جهازاً خاصاً؛ الموقع العام يحتاج إلى خادم آمن.',
    parsedSummary: '{count} سجل · {classified} مصنّف', unknown: 'غير متاح', currency: 'INR'
  },
  zh: {
    tagline: '交易表现分析器', workspace: '分析工作区', startTitle: '准备报告', apiKeyLabel: 'TradeBook Read-only API 密钥',
    apiHelp: '仅用于本次分析，不会保存在本网站中。',    
     languageLabel: '语言（PDF 报告）', analysisButton: 'Analysis',
    privacyNote: '交易记录直接从 TradeBook Cloud API 获取，并在此浏览器中分析。只读密钥仅用于本次请求，本网站不会保存该密钥。', workingLabel: '请稍候', loadingTitle: '正在分析您的交易数据', loadingDescription: '正在计算表现并准备专业报告。',
    stepData: '处理数据', stepTrades: '分析交易', stepReports: '创建报告', stepPdf: '准备 PDF', completeLabel: '分析完成', resultsTitle: '分析报告已就绪',
    resultsDescription: '您的交易分析报告已准备好下载。', intradayTitle: 'Intraday Trading Analysis', intradayDesc: '日内交易表现、成本、风险与改进计划。',
    swingTitle: 'Swing Trading Analysis', swingDesc: '持仓周期表现、风险与稳定性。', longTitle: 'Long-Term Trading Analysis', longDesc: '持仓表现、投资增长与组合洞察。',
    combinedTitle: 'Combined Trading Analysis', combinedDesc: '比较 Intraday、Swing 和 Long-Term 交易。', downloadPdf: 'Download PDF', okButton: 'OK', okHelp: '点击 OK 返回首页并清除此会话。',
    trades: '笔交易', fetchedFromCloud: '已从 TradeBook Cloud API 获取', unclassified: '未分类', available: '可用', noData: '此类别没有交易数据', 
     errorApi: '请输入 TradeBook Read-only API 密钥。', 
     errorPdf: 'PDF 生成器未加载。请检查网络并重新加载页面。', working: '正在分析…', downloadDone: 'PDF 已下载：{name}',
    resetConfirm: '返回首页？尚未下载的报告将被清除。', dataOnly: '由于缺少必要字段，部分指标不可用。', apiErrorPrefix: 'TradeBook API 请求失败：', noReport: '报告尚未准备好。请重新运行 Analysis。',
    securityWarning: '安全提示：此静态网站会将密钥从浏览器直接发送到 TradeBook Cloud API。请仅在私人设备上使用；公开服务需要安全后端。', parsedSummary: '{count} 条记录 · {classified} 条已分类', unknown: '不可用', currency: 'INR'
  },
  bn: {
    tagline: 'ট্রেডিং পারফরম্যান্স বিশ্লেষক', workspace: 'বিশ্লেষণ কর্মক্ষেত্র', startTitle: 'রিপোর্ট প্রস্তুত করুন', apiKeyLabel: 'TradeBook Read-only API Key',
    apiHelp: 'শুধু এই বিশ্লেষণের জন্য ব্যবহৃত হবে। ওয়েবসাইটে সংরক্ষণ করা হবে না।',    
     languageLabel: 'ভাষা (PDF রিপোর্ট)', analysisButton: 'Analysis',
    privacyNote: 'TradeBook Cloud API থেকে সরাসরি রেকর্ড এনে এই ব্রাউজারেই বিশ্লেষণ করা হয়। Read-only Key শুধু এই অনুরোধে ব্যবহৃত হয়; ওয়েবসাইটে সংরক্ষণ করা হয় না।', workingLabel: 'অনুগ্রহ করে অপেক্ষা করুন', loadingTitle: 'আপনার ট্রেডিং ডেটা বিশ্লেষণ হচ্ছে',
    loadingDescription: 'পারফরম্যান্স গণনা করে পেশাদার রিপোর্ট তৈরি করা হচ্ছে।', stepData: 'ডেটা প্রক্রিয়াকরণ', stepTrades: 'ট্রেড বিশ্লেষণ', stepReports: 'রিপোর্ট তৈরি', stepPdf: 'PDF প্রস্তুত',
    completeLabel: 'বিশ্লেষণ সম্পূর্ণ', resultsTitle: 'বিশ্লেষণ রিপোর্ট প্রস্তুত', resultsDescription: 'আপনার ট্রেডিং বিশ্লেষণ রিপোর্ট ডাউনলোডের জন্য প্রস্তুত।',
    intradayTitle: 'Intraday Trading Analysis', intradayDesc: 'ডে-ট্রেডিং পারফরম্যান্স, খরচ, ঝুঁকি ও উন্নয়ন পরিকল্পনা।', swingTitle: 'Swing Trading Analysis', swingDesc: 'হোল্ডিং সময়, ঝুঁকি ও ধারাবাহিকতা।',
    longTitle: 'Long-Term Trading Analysis', longDesc: 'পজিশন পারফরম্যান্স, বিনিয়োগ বৃদ্ধি ও পোর্টফোলিও।', combinedTitle: 'Combined Trading Analysis', combinedDesc: 'Intraday, Swing ও Long-Term তুলনা।',
    downloadPdf: 'Download PDF', okButton: 'OK', okHelp: 'OK চাপলে প্রথম পৃষ্ঠায় ফিরে এই Session মুছে যাবে।', trades: 'ট্রেড', fetchedFromCloud: 'TradeBook Cloud API থেকে সংগ্রহ করা হয়েছে', unclassified: 'শ্রেণিবিহীন', available: 'উপলব্ধ', noData: 'এই বিভাগে কোনো ট্রেড নেই',
     
    errorApi: 'TradeBook Read-only API Key লিখুন।',  
    errorPdf: 'PDF জেনারেটর লোড হয়নি। ইন্টারনেট পরীক্ষা করে পৃষ্ঠা Reload করুন।', working: 'বিশ্লেষণ চলছে…', downloadDone: 'PDF ডাউনলোড হয়েছে: {name}',
    resetConfirm: 'প্রথম পৃষ্ঠায় ফিরবেন? ডাউনলোড না করা রিপোর্ট মুছে যাবে।', dataOnly: 'প্রয়োজনীয় ক্ষেত্র না থাকায় কিছু মেট্রিক পাওয়া যায়নি।', apiErrorPrefix: 'TradeBook API অনুরোধ ব্যর্থ: ', noReport: 'রিপোর্ট প্রস্তুত নয়। আবার Analysis চালান।',
    securityWarning: 'নিরাপত্তা: এই Static Website ব্রাউজার থেকে সরাসরি TradeBook Cloud API-তে Key পাঠায়। ব্যক্তিগত ডিভাইসে ব্যবহার করুন; Public Website-এর জন্য Secure Backend দরকার।', parsedSummary: '{count} রেকর্ড · {classified} শ্রেণিবদ্ধ', unknown: 'উপলভ্য নয়', currency: 'INR'
  },
  pt: {
    tagline: 'Analisador de desempenho de trading', workspace: 'ÁREA DE ANÁLISE', startTitle: 'Preparar o relatório', apiKeyLabel: 'Chave API TradeBook Cloud API',
    apiHelp: 'Usada apenas nesta análise. Não fica guardada neste site.',    
     languageLabel: 'Idioma (relatório PDF)', analysisButton: 'Analysis',
    privacyNote: 'Os registos são obtidos diretamente da TradeBook Cloud API e analisados neste navegador. A chave só de leitura é usada apenas neste pedido e não é guardada pelo site.', workingLabel: 'AGUARDE', loadingTitle: 'A analisar os seus dados de trading', loadingDescription: 'Estamos a calcular o desempenho e a preparar relatórios profissionais.',
    stepData: 'A processar dados', stepTrades: 'A analisar operações', stepReports: 'A criar relatórios', stepPdf: 'A preparar PDF', completeLabel: 'ANÁLISE CONCLUÍDA',
    resultsTitle: 'Relatório pronto', resultsDescription: 'Os seus relatórios estão prontos para descarregar.', intradayTitle: 'Intraday Trading Analysis', intradayDesc: 'Desempenho diário, custos, risco e plano de melhoria.',
    swingTitle: 'Swing Trading Analysis', swingDesc: 'Período de detenção, risco e consistência.', longTitle: 'Long-Term Trading Analysis', longDesc: 'Desempenho das posições, crescimento e carteira.',
    combinedTitle: 'Combined Trading Analysis', combinedDesc: 'Comparação de Intraday, Swing e Long-Term.', downloadPdf: 'Download PDF', okButton: 'OK', okHelp: 'OK regressa à primeira página e limpa esta sessão.',
    trades: 'operações', fetchedFromCloud: 'obtidas da TradeBook Cloud API', unclassified: 'não classificadas', available: 'disponíveis', noData: 'Não há operações nesta categoria', 
     errorApi: 'Introduza a sua chave API TradeBook Cloud API.', 
     errorPdf: 'O gerador PDF não carregou. Verifique a Internet e recarregue a página.',
    working: 'A análise está em curso…', downloadDone: 'PDF descarregado: {name}', resetConfirm: 'Voltar à primeira página? Os relatórios não descarregados serão apagados.',
    dataOnly: 'Algumas métricas não estão disponíveis porque faltam campos necessários.', apiErrorPrefix: 'Falha no pedido da TradeBook API: ', noReport: 'O relatório não está pronto. Execute Analysis novamente.',
    securityWarning: 'Segurança: este site estático envia a chave do navegador diretamente para a TradeBook Cloud API. Use um dispositivo privado; um site público precisa de um backend seguro.',
    parsedSummary: '{count} registos · {classified} classificados', unknown: 'Indisponível', currency: 'INR'
  },
  ru: {
    tagline: 'Анализатор торговых результатов', workspace: 'РАБОЧАЯ ОБЛАСТЬ АНАЛИЗА', startTitle: 'Подготовьте отчёт', apiKeyLabel: 'Ключ TradeBook Read-only API',
    apiHelp: 'Используется только для этого анализа. На сайте не сохраняется.',    
     languageLabel: 'Язык (PDF-отчёт)', analysisButton: 'Analysis',
    privacyNote: 'Записи загружаются напрямую из TradeBook Cloud API и анализируются в этом браузере. Ключ только для чтения используется лишь для этого запроса и не сохраняется сайтом.', workingLabel: 'ПОЖАЛУЙСТА, ПОДОЖДИТЕ',
    loadingTitle: 'Анализ торговых данных', loadingDescription: 'Мы рассчитываем результаты и готовим профессиональные отчёты.', stepData: 'Обработка данных', stepTrades: 'Анализ сделок', stepReports: 'Создание отчётов', stepPdf: 'Подготовка PDF',
    completeLabel: 'АНАЛИЗ ЗАВЕРШЁН', resultsTitle: 'Отчёт готов', resultsDescription: 'Ваши отчёты готовы к скачиванию.', intradayTitle: 'Intraday Trading Analysis', intradayDesc: 'Дневная торговля, расходы, риск и план улучшения.',
    swingTitle: 'Swing Trading Analysis', swingDesc: 'Срок удержания, риск и стабильность.', longTitle: 'Long-Term Trading Analysis', longDesc: 'Результаты позиций, рост инвестиций и портфель.',
    combinedTitle: 'Combined Trading Analysis', combinedDesc: 'Сравнение Intraday, Swing и Long-Term.', downloadPdf: 'Download PDF', okButton: 'OK', okHelp: 'Кнопка OK возвращает на первую страницу и очищает сеанс.',
    trades: 'сделок', fetchedFromCloud: 'получено из TradeBook Cloud API', unclassified: 'без категории', available: 'доступно', noData: 'В этой категории нет сделок', 
     errorApi: 'Введите ключ TradeBook Read-only API.', 
     errorPdf: 'Генератор PDF не загрузился. Проверьте интернет и перезагрузите страницу.',
    working: 'Выполняется анализ…', downloadDone: 'PDF скачан: {name}', resetConfirm: 'Вернуться на первую страницу? Нескачанные отчёты будут удалены.',
    dataOnly: 'Некоторые показатели недоступны из-за отсутствия нужных полей.', apiErrorPrefix: 'Ошибка запроса TradeBook API: ', noReport: 'Отчёт не готов. Запустите Analysis ещё раз.',
    securityWarning: 'Безопасность: этот статический сайт отправляет ключ прямо из браузера в TradeBook Cloud API. Используйте личное устройство; публичному сайту нужен защищённый сервер.',
    parsedSummary: '{count} записей · {classified} классифицировано', unknown: 'Нет данных', currency: 'INR'
  }
};

const PDF_LABELS = {
  en: { report: 'TRADING PERFORMANCE REPORT', date: 'Prepared on', period: 'Data period', overview: 'Executive Summary', metrics: 'Key Performance Metrics', comparison: 'Trading Style Comparison', findings: 'Key Findings', strengths: 'Positive Patterns', risks: 'Risks and Mistakes to Review', action: 'Practical Improvement Plan', quality: 'Data Quality and Method', limitation: 'Important Limitations', trades: 'Trades', gross: 'Gross Profit / Loss', net: 'Net Profit / Loss', costs: 'Charges / Costs', winRate: 'Manual Win Rate', pf: 'Profit Factor', drawdown: 'Maximum Drawdown', avgTrade: 'Average Net per Trade', avgWin: 'Average Winning Trade', avgLoss: 'Average Losing Trade', largestWin: 'Largest Net Win', largestLoss: 'Largest Net Loss', costRatio: 'Costs / Gross Profit', broker: 'Broker Cost Comparison', month: 'Monthly Net P&L', style: 'Trading Style', notProvided: 'Not provided in source data', noData: 'No records for this trading style were identified in the TradeBook Cloud API records.', method: 'Calculated from the fields available in the TradeBook Cloud API records. Missing fields are marked as unavailable; no missing values have been invented.', disclaimer: 'Educational performance analysis only. This is not investment advice or a recommendation to buy or sell any security.', generated: 'Generated by Trade Book Analysis', outcome: 'Manual trade result', incomplete: 'Incomplete records', noWinRate: 'Manual Win/Loss field not present', costDerived: 'Costs are derived from Gross P&L minus Net P&L', drawdownNote: 'Calculated from the chronological cumulative net P&L series', confidence: 'Interpretation confidence', noBasis: 'Not enough supporting data' },
  ml: { report: 'ട്രേഡിംഗ് പ്രകടന റിപ്പോർട്ട്', date: 'തയ്യാറാക്കിയ തീയതി', period: 'ഡാറ്റാ കാലയളവ്', overview: 'എക്സിക്യൂട്ടീവ് സംഗ്രഹം', metrics: 'പ്രധാന പ്രകടന കണക്കുകൾ', comparison: 'ട്രേഡിംഗ് ശൈലികളുടെ താരതമ്യം', findings: 'പ്രധാന കണ്ടെത്തലുകൾ', strengths: 'നല്ല പ്രവണതകൾ', risks: 'റിസ്കുകളും പരിശോധിക്കേണ്ട പിഴവുകളും', action: 'പ്രായോഗിക മെച്ചപ്പെടുത്തൽ പദ്ധതി', quality: 'ഡാറ്റയുടെ ഗുണനിലവാരവും കണക്കാക്കൽ രീതിയും', limitation: 'പ്രധാന പരിമിതികൾ', trades: 'ട്രേഡുകളുടെ എണ്ണം', gross: 'Gross Profit / Loss', net: 'Net Profit / Loss', costs: 'Charges / Costs', winRate: 'Manual Win Rate', pf: 'Profit Factor', drawdown: 'Maximum Drawdown', avgTrade: 'ഓരോ ട്രേഡിലെയും ശരാശരി Net P&L', avgWin: 'ശരാശരി വിജയിച്ച ട്രേഡ്', avgLoss: 'ശരാശരി നഷ്ടമുള്ള ട്രേഡ്', largestWin: 'ഏറ്റവും വലിയ Net Win', largestLoss: 'ഏറ്റവും വലിയ Net Loss', costRatio: 'Gross Profit-നോടുള്ള ചെലവ് അനുപാതം', broker: 'Broker ചെലവ് താരതമ്യം', month: 'മാസംവാരമുള്ള Net P&L', style: 'ട്രേഡിംഗ് വിഭാഗം', notProvided: 'സോഴ്‌സ് ഡാറ്റയിൽ നൽകിയിട്ടില്ല', noData: 'TradeBook Cloud API-യിൽ നിന്ന് ലഭിച്ച ഡാറ്റയിൽ ഈ വിഭാഗത്തിലെ ട്രേഡുകൾ കണ്ടെത്തിയില്ല.', method: 'TradeBook Cloud API-യിൽ നിന്ന് ലഭ്യമായ വിവരങ്ങളെ അടിസ്ഥാനമാക്കിയാണ് കണക്കുകൾ. ഇല്ലാത്ത ഫീൽഡുകൾ ലഭ്യമല്ലെന്ന് കാണിക്കും; ഊഹിച്ച് ചേർക്കില്ല.', disclaimer: 'പഠനത്തിനും പ്രകടന വിലയിരുത്തലിനുമുള്ള റിപ്പോർട്ട് മാത്രം. നിക്ഷേപ ഉപദേശമോ ഓഹരി വാങ്ങാനോ വിൽക്കാനോ ഉള്ള നിർദ്ദേശമോ അല്ല.', generated: 'Trade Book Analysis ഉപയോഗിച്ച് തയ്യാറാക്കിയത്', outcome: 'മാനുവൽ Trade Result', incomplete: 'അപൂർണ്ണ റെക്കോർഡുകൾ', noWinRate: 'Manual Win/Loss ഫീൽഡ് ലഭ്യമല്ല', costDerived: 'Gross P&L-ൽ നിന്ന് Net P&L കുറച്ചാണ് ചെലവ് കണക്കാക്കിയത്', drawdownNote: 'തീയതി ക്രമത്തിലുള്ള സഞ്ചിത Net P&L ഉപയോഗിച്ചാണ് കണക്കാക്കിയത്', confidence: 'വിശകലനത്തിന്റെ ഉറപ്പ്', noBasis: 'ആവശ്യമായ പിന്തുണാ ഡാറ്റ ലഭ്യമല്ല' },
  hi: { report: 'ट्रेडिंग प्रदर्शन रिपोर्ट', date: 'तैयार करने की तारीख', period: 'डेटा अवधि', overview: 'कार्यकारी सारांश', metrics: 'मुख्य प्रदर्शन मेट्रिक्स', comparison: 'ट्रेडिंग शैली की तुलना', findings: 'मुख्य निष्कर्ष', strengths: 'सकारात्मक पैटर्न', risks: 'जोखिम और जाँचने योग्य गलतियाँ', action: 'व्यावहारिक सुधार योजना', quality: 'डेटा गुणवत्ता और तरीका', limitation: 'महत्वपूर्ण सीमाएँ', trades: 'ट्रेड', gross: 'Gross Profit / Loss', net: 'Net Profit / Loss', costs: 'Charges / Costs', winRate: 'Manual Win Rate', pf: 'Profit Factor', drawdown: 'Maximum Drawdown', avgTrade: 'औसत Net प्रति ट्रेड', avgWin: 'औसत जीत वाला ट्रेड', avgLoss: 'औसत नुकसान वाला ट्रेड', largestWin: 'सबसे बड़ा Net लाभ', largestLoss: 'सबसे बड़ा Net नुकसान', costRatio: 'Gross Profit के मुकाबले लागत', broker: 'Broker लागत तुलना', month: 'मासिक Net P&L', style: 'ट्रेडिंग शैली', notProvided: 'स्रोत डेटा में उपलब्ध नहीं', noData: 'TradeBook Cloud API से मिले डेटा में इस शैली का रिकॉर्ड नहीं मिला।', method: 'उपलब्ध आयातित फ़ील्ड से गणना की गई। अनुपलब्ध मान नहीं गढ़े गए हैं।', disclaimer: 'यह केवल शैक्षिक प्रदर्शन विश्लेषण है, निवेश सलाह नहीं।', generated: 'Trade Book Analysis द्वारा तैयार', outcome: 'Manual trade result', incomplete: 'अधूरे रिकॉर्ड', noWinRate: 'Manual Win/Loss फ़ील्ड उपलब्ध नहीं', costDerived: 'लागत Gross P&L और Net P&L के अंतर से निकाली गई', drawdownNote: 'समय-क्रम में संचयी Net P&L से गणना', confidence: 'व्याख्या का भरोसा', noBasis: 'पर्याप्त सहायक डेटा नहीं' },
  es: { report: 'INFORME DE RENDIMIENTO DE TRADING', date: 'Preparado el', period: 'Periodo de datos', overview: 'Resumen ejecutivo', metrics: 'Indicadores clave', comparison: 'Comparación de estilos', findings: 'Hallazgos principales', strengths: 'Patrones positivos', risks: 'Riesgos y errores que revisar', action: 'Plan práctico de mejora', quality: 'Calidad y método de los datos', limitation: 'Limitaciones importantes', trades: 'Operaciones', gross: 'Gross Profit / Loss', net: 'Net Profit / Loss', costs: 'Cargos / Costes', winRate: 'Manual Win Rate', pf: 'Profit Factor', drawdown: 'Maximum Drawdown', avgTrade: 'Net medio por operación', avgWin: 'Ganancia media', avgLoss: 'Pérdida media', largestWin: 'Mayor ganancia neta', largestLoss: 'Mayor pérdida neta', costRatio: 'Costes / Gross Profit', broker: 'Comparación de costes por broker', month: 'P&L neto mensual', style: 'Estilo', notProvided: 'No indicado en los datos', noData: 'No se identificaron operaciones de este estilo.', method: 'Calculado con los campos disponibles. No se inventan valores ausentes.', disclaimer: 'Análisis educativo del rendimiento; no es asesoramiento de inversión.', generated: 'Generado por Trade Book Analysis', outcome: 'Resultado manual', incomplete: 'Registros incompletos', noWinRate: 'No existe el campo Manual Win/Loss', costDerived: 'Costes derivados de Gross P&L menos Net P&L', drawdownNote: 'Calculado con la serie cronológica acumulada de Net P&L', confidence: 'Confianza de interpretación', noBasis: 'Datos insuficientes' },
  fr: { report: 'RAPPORT DE PERFORMANCE DE TRADING', date: 'Préparé le', period: 'Période des données', overview: 'Synthèse exécutive', metrics: 'Indicateurs clés', comparison: 'Comparaison des styles', findings: 'Constats principaux', strengths: 'Tendances positives', risks: 'Risques et erreurs à examiner', action: 'Plan d’amélioration pratique', quality: 'Qualité et méthode des données', limitation: 'Limites importantes', trades: 'Transactions', gross: 'Gross Profit / Loss', net: 'Net Profit / Loss', costs: 'Frais / Coûts', winRate: 'Manual Win Rate', pf: 'Profit Factor', drawdown: 'Maximum Drawdown', avgTrade: 'Net moyen par transaction', avgWin: 'Gain moyen', avgLoss: 'Perte moyenne', largestWin: 'Plus grand gain net', largestLoss: 'Plus grande perte nette', costRatio: 'Coûts / Gross Profit', broker: 'Comparaison des frais du broker', month: 'P&L net mensuel', style: 'Style de trading', notProvided: 'Non fourni dans les données', noData: 'Aucune transaction de ce style dans les données de TradeBook Cloud API.', method: 'Calculé à partir des champs disponibles. Aucune valeur manquante n’est inventée.', disclaimer: 'Analyse pédagogique des performances, sans conseil en investissement.', generated: 'Généré par Trade Book Analysis', outcome: 'Résultat manuel', incomplete: 'Enregistrements incomplets', noWinRate: 'Champ Manual Win/Loss absent', costDerived: 'Frais déduits de Gross P&L moins Net P&L', drawdownNote: 'Calculé sur la série chronologique du Net P&L cumulé', confidence: 'Confiance de l’interprétation', noBasis: 'Données insuffisantes' },
  ar: { report: 'تقرير أداء التداول', date: 'تاريخ الإعداد', period: 'الفترة الزمنية', overview: 'الملخص التنفيذي', metrics: 'مؤشرات الأداء الرئيسية', comparison: 'مقارنة أنماط التداول', findings: 'النتائج الرئيسية', strengths: 'الأنماط الإيجابية', risks: 'المخاطر والأخطاء للمراجعة', action: 'خطة تحسين عملية', quality: 'جودة البيانات والمنهجية', limitation: 'قيود مهمة', trades: 'الصفقات', gross: 'Gross Profit / Loss', net: 'Net Profit / Loss', costs: 'الرسوم والتكاليف', winRate: 'Manual Win Rate', pf: 'Profit Factor', drawdown: 'Maximum Drawdown', avgTrade: 'متوسط صافي الربح لكل صفقة', avgWin: 'متوسط الصفقة الرابحة', avgLoss: 'متوسط الصفقة الخاسرة', largestWin: 'أكبر ربح صافٍ', largestLoss: 'أكبر خسارة صافية', costRatio: 'التكاليف / Gross Profit', broker: 'مقارنة تكاليف الوسيط', month: 'صافي P&L الشهري', style: 'نمط التداول', notProvided: 'غير موجود في بيانات المصدر', noData: 'لم يتم العثور على صفقات لهذا النمط في بيانات TradeBook Cloud API.', method: 'محسوب من الحقول المتاحة فقط، ولا يتم اختلاق القيم المفقودة.', disclaimer: 'تحليل تعليمي للأداء فقط وليس نصيحة استثمارية.', generated: 'تم إنشاؤه بواسطة Trade Book Analysis', outcome: 'نتيجة الصفقة اليدوية', incomplete: 'سجلات غير مكتملة', noWinRate: 'حقل Manual Win/Loss غير موجود', costDerived: 'تم اشتقاق التكاليف من Gross P&L ناقص Net P&L', drawdownNote: 'محسوب من سلسلة Net P&L التراكمية زمنياً', confidence: 'درجة الثقة', noBasis: 'لا توجد بيانات داعمة كافية' },
  zh: { report: '交易表现报告', date: '生成日期', period: '数据期间', overview: '执行摘要', metrics: '关键绩效指标', comparison: '交易风格对比', findings: '主要发现', strengths: '积极表现', risks: '需要复核的风险与错误', action: '可执行的改进计划', quality: '数据质量与计算方法', limitation: '重要限制', trades: '交易笔数', gross: 'Gross Profit / Loss', net: 'Net Profit / Loss', costs: '费用与成本', winRate: 'Manual Win Rate', pf: 'Profit Factor', drawdown: 'Maximum Drawdown', avgTrade: '每笔交易平均净盈亏', avgWin: '平均盈利交易', avgLoss: '平均亏损交易', largestWin: '最大净盈利', largestLoss: '最大净亏损', costRatio: '成本 / Gross Profit', broker: '券商费用比较', month: '月度净盈亏', style: '交易风格', notProvided: '源数据未提供', noData: 'TradeBook Cloud API 数据中未识别到此风格的交易。', method: '仅根据可用字段计算；不会编造缺失数值。', disclaimer: '仅用于教育和绩效分析，不构成投资建议。', generated: '由 Trade Book Analysis 生成', outcome: '手动交易结果', incomplete: '不完整记录', noWinRate: '缺少 Manual Win/Loss 字段', costDerived: '成本由 Gross P&L 减去 Net P&L 得出', drawdownNote: '根据按时间排序的累计 Net P&L 计算', confidence: '解读置信度', noBasis: '缺少足够的支持数据' },
  bn: { report: 'ট্রেডিং পারফরম্যান্স রিপোর্ট', date: 'প্রস্তুতের তারিখ', period: 'ডেটার সময়কাল', overview: 'নির্বাহী সারাংশ', metrics: 'মূল পারফরম্যান্স সূচক', comparison: 'ট্রেডিং স্টাইল তুলনা', findings: 'মূল পর্যবেক্ষণ', strengths: 'ইতিবাচক ধারা', risks: 'ঝুঁকি ও পর্যালোচনার ভুল', action: 'বাস্তব উন্নয়ন পরিকল্পনা', quality: 'ডেটার মান ও পদ্ধতি', limitation: 'গুরুত্বপূর্ণ সীমাবদ্ধতা', trades: 'ট্রেডের সংখ্যা', gross: 'Gross Profit / Loss', net: 'Net Profit / Loss', costs: 'চার্জ / খরচ', winRate: 'Manual Win Rate', pf: 'Profit Factor', drawdown: 'Maximum Drawdown', avgTrade: 'প্রতি ট্রেডে গড় Net P&L', avgWin: 'গড় লাভজনক ট্রেড', avgLoss: 'গড় লোকসান ট্রেড', largestWin: 'সর্বোচ্চ Net লাভ', largestLoss: 'সর্বোচ্চ Net ক্ষতি', costRatio: 'খরচ / Gross Profit', broker: 'ব্রোকার খরচ তুলনা', month: 'মাসিক Net P&L', style: 'ট্রেডিং স্টাইল', notProvided: 'উৎস ডেটায় নেই', noData: 'TradeBook Cloud API ডেটায় এই স্টাইলের ট্রেড পাওয়া যায়নি।', method: 'শুধুমাত্র উপলভ্য ক্ষেত্র থেকে গণনা করা হয়েছে; অনুপস্থিত মান বানানো হয়নি।', disclaimer: 'শুধুমাত্র শিক্ষামূলক পারফরম্যান্স বিশ্লেষণ; বিনিয়োগ পরামর্শ নয়।', generated: 'Trade Book Analysis দ্বারা তৈরি', outcome: 'ম্যানুয়াল ট্রেড ফলাফল', incomplete: 'অসম্পূর্ণ রেকর্ড', noWinRate: 'Manual Win/Loss ক্ষেত্র নেই', costDerived: 'Gross P&L থেকে Net P&L বাদ দিয়ে খরচ নির্ণয়', drawdownNote: 'সময় অনুযায়ী সাজানো cumulative Net P&L থেকে গণনা', confidence: 'বিশ্লেষণের নির্ভরযোগ্যতা', noBasis: 'পর্যাপ্ত সহায়ক ডেটা নেই' },
  pt: { report: 'RELATÓRIO DE DESEMPENHO DE TRADING', date: 'Preparado em', period: 'Período dos dados', overview: 'Resumo executivo', metrics: 'Indicadores principais', comparison: 'Comparação dos estilos', findings: 'Principais conclusões', strengths: 'Padrões positivos', risks: 'Riscos e erros a rever', action: 'Plano prático de melhoria', quality: 'Qualidade e método dos dados', limitation: 'Limitações importantes', trades: 'Operações', gross: 'Gross Profit / Loss', net: 'Net Profit / Loss', costs: 'Encargos / Custos', winRate: 'Manual Win Rate', pf: 'Profit Factor', drawdown: 'Maximum Drawdown', avgTrade: 'Net médio por operação', avgWin: 'Ganho médio', avgLoss: 'Perda média', largestWin: 'Maior ganho líquido', largestLoss: 'Maior perda líquida', costRatio: 'Custos / Gross Profit', broker: 'Comparação de custos por broker', month: 'P&L líquido mensal', style: 'Estilo de trading', notProvided: 'Não indicado nos dados', noData: 'Não foram identificadas operações deste estilo.', method: 'Calculado apenas com os campos disponíveis. Não são inventados valores em falta.', disclaimer: 'Análise educativa de desempenho; não constitui aconselhamento de investimento.', generated: 'Gerado por Trade Book Analysis', outcome: 'Resultado manual', incomplete: 'Registos incompletos', noWinRate: 'Campo Manual Win/Loss ausente', costDerived: 'Custos calculados por Gross P&L menos Net P&L', drawdownNote: 'Calculado pela série cronológica acumulada de Net P&L', confidence: 'Confiança da interpretação', noBasis: 'Dados de suporte insuficientes' },
  ru: { report: 'ОТЧЁТ О РЕЗУЛЬТАТАХ ТОРГОВЛИ', date: 'Дата подготовки', period: 'Период данных', overview: 'Краткое резюме', metrics: 'Ключевые показатели', comparison: 'Сравнение стилей торговли', findings: 'Основные выводы', strengths: 'Положительные закономерности', risks: 'Риски и ошибки для проверки', action: 'Практический план улучшения', quality: 'Качество данных и метод', limitation: 'Важные ограничения', trades: 'Сделки', gross: 'Gross Profit / Loss', net: 'Net Profit / Loss', costs: 'Комиссии и расходы', winRate: 'Manual Win Rate', pf: 'Profit Factor', drawdown: 'Maximum Drawdown', avgTrade: 'Средний Net P&L на сделку', avgWin: 'Средняя прибыльная сделка', avgLoss: 'Средняя убыточная сделка', largestWin: 'Наибольшая чистая прибыль', largestLoss: 'Наибольший чистый убыток', costRatio: 'Расходы / Gross Profit', broker: 'Сравнение расходов брокеров', month: 'Месячный Net P&L', style: 'Стиль торговли', notProvided: 'Не указано в исходных данных', noData: 'В записях TradeBook Cloud API не найдены сделки этого стиля.', method: 'Рассчитано только по доступным полям; отсутствующие значения не выдумываются.', disclaimer: 'Образовательный анализ результатов, не инвестиционная рекомендация.', generated: 'Создано Trade Book Analysis', outcome: 'Ручной результат сделки', incomplete: 'Неполные записи', noWinRate: 'Поле Manual Win/Loss отсутствует', costDerived: 'Расходы выведены как Gross P&L минус Net P&L', drawdownNote: 'Рассчитано по хронологическому накопленному Net P&L', confidence: 'Уверенность интерпретации', noBasis: 'Недостаточно подтверждающих данных' }
};

const state = {
  trades: [], selectedLanguage: 'en', rawRecordCount: 0,
  reports: null, metrics: null, analysisNarratives: null, currentScreen: 'setup',
  downloaded: new Set(), syncInfo: null, cloudData: null
};

const $ = (selector) => document.querySelector(selector);
const screens = { setup: $('#setupScreen'), loading: $('#loadingScreen'), results: $('#resultsScreen') };

function t(key, vars = {}) {
  const dictionary = I18N[state.selectedLanguage] || I18N.en;
  let value = dictionary[key] ?? I18N.en[key] ?? key;
  for (const [name, replacement] of Object.entries(vars)) value = value.replaceAll(`{${name}}`, String(replacement));
  return value;
}
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
function showScreen(name) {
  Object.entries(screens).forEach(([key, element]) => {
    element.classList.toggle('active', key === name);
  });
  state.currentScreen = name;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function updateLanguage() {
  state.selectedLanguage = $('#languageSelect').value;
  const language = LANGUAGES[state.selectedLanguage] || LANGUAGES.en;
  document.documentElement.lang = state.selectedLanguage;
  document.documentElement.dir = language.dir;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.getAttribute('data-i18n');
    const dictionary = I18N[state.selectedLanguage] || I18N.en;
    if (dictionary[key] || I18N.en[key]) element.textContent = t(key);
  });
  if (state.syncInfo) renderSyncStatus();
  if (state.reports) renderResultsMeta();
}
function showError(message) {
  const box = $('#errorBox');
  box.textContent = message;
  box.hidden = false;
}
function clearError() { $('#errorBox').hidden = true; $('#errorBox').textContent = ''; }
function parseNumber(value) {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value === 'boolean') return value ? 1 : 0;
  let text = String(value).trim();
  if (!text || /^(?:n\/a|na|null|undefined|--|-)$/i.test(text)) return null;
  const negative = /^\(.*\)$/.test(text);
  text = text.replace(/[₹$€£,\s]/g, '').replace(/[()]/g, '').replace(/%$/, '');
  const number = Number(text);
  return Number.isFinite(number) ? (negative ? -Math.abs(number) : number) : null;
}
function normalizeKey(key) { return String(key).toLowerCase().replace(/[^a-z0-9]/g, ''); }
function firstKey(row, candidates) {
  const keys = Object.keys(row || {});
  const index = new Map(keys.map((key) => [normalizeKey(key), key]));
  for (const candidate of candidates) {
    const found = index.get(normalizeKey(candidate));
    if (found !== undefined && row[found] !== '' && row[found] !== null && row[found] !== undefined) return { key: found, value: row[found] };
  }
  return null;
}
function dateValue(value) {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value === 'number' && value > 1e9 && value < 1e13) {
    const date = new Date(value < 1e11 ? value * 1000 : value);
    return Number.isNaN(date.valueOf()) ? null : date;
  }
  const raw = String(value).trim();
  const dmy = raw.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})$/);
  if (dmy) {
    const day = Number(dmy[1]), month = Number(dmy[2]), year = Number(dmy[3]);
    if (day >= 1 && day <= 31 && month >= 1 && month <= 12) {
      const local = new Date(year, month - 1, day);
      if (local.getFullYear() === year && local.getMonth() === month - 1 && local.getDate() === day) return local;
    }
    return null;
  }
  const date = new Date(raw);
  return Number.isNaN(date.valueOf()) ? null : date;
}
function normalizeStyle(value, parentPath = '') {
  const text = `${value ?? ''} ${parentPath}`.toLowerCase().replace(/[^a-z]/g, '');
  if (/intraday|daytrading|daytrade|mis|scalp/.test(text)) return 'intraday';
  if (/swing|positional|shortterm/.test(text)) return 'swing';
  if (/longterm|delivery|investment|investing/.test(text)) return 'longTerm';
  return 'unknown';
}
function normalizeManualResult(value) {
  const text = String(value ?? '').trim().toLowerCase();
  if (/^(win|won|profit|profitable|success|true|1|yes)$/.test(text)) return 'win';
  if (/^(loss|lost|loser|negative|fail|false|0|no)$/.test(text)) return 'loss';
  return null;
}
const KEYS = {
  date: ['tradeDate', 'date', 'entryDate', 'buyDate', 'openDate', 'createdAt', 'timestamp'],
  closeDate: ['exitDate', 'sellDate', 'closeDate', 'closedAt'],
  symbol: ['symbol', 'ticker', 'stockName', 'stock', 'instrument', 'scrip', 'company', 'asset'],
  style: ['tradingStyle', 'tradeStyle', 'tradingType', 'tradeType', 'mode', 'tradingMode', 'marketType', 'segment', 'category', 'holdingType'],
  gross: ['grossPnl', 'grossPL', 'grossProfitLoss', 'grossProfit', 'grossLoss', 'realizedGrossPnl', 'profitBeforeCharges', 'realizedGross'],
  net: ['netPnl', 'netPL', 'netProfitLoss', 'netProfit', 'netLoss', 'realizedPnl', 'realisedPnl', 'finalPnl', 'finalPL', 'profitAfterCharges', 'pnlAfterCharges', 'totalPnl', 'pnl'],
  fees: ['totalCharges', 'charges', 'totalFees', 'fees', 'brokerageAndCharges', 'totalCost', 'transactionCost'],
  result: ['tradeResult', 'manualResult', 'winLoss', 'result', 'outcome'],
  broker: ['broker', 'brokerName', 'brokeragePlatform', 'brokerageProvider'],
  side: ['side', 'positionSide', 'transactionType', 'tradeSide'],
  qty: ['quantity', 'qty', 'buyQty', 'sellQty', 'units', 'lotSize'],
  entry: ['entryPrice', 'buyPrice', 'averageBuyPrice', 'avgBuyPrice', 'buyAvg', 'entry'],
  exit: ['exitPrice', 'sellPrice', 'averageSellPrice', 'avgSellPrice', 'sellAvg', 'exit'],
  sl: ['stopLoss', 'sl', 'stopPrice'],
  target: ['target', 'targetPrice', 'takeProfit'],
  strategy: ['strategy', 'setup', 'tradeSetup'],
  notes: ['notes', 'remarks', 'reason', 'tradeNotes', 'comment']
};

function collectTradeArrays(root) {
  const found = [];
  const seen = new WeakSet();
  function walk(node, path, depth) {
    if (!node || typeof node !== 'object' || depth > 12 || seen.has(node)) return;
    seen.add(node);
    if (Array.isArray(node)) {
      const rows = node.filter((item) => item && typeof item === 'object' && !Array.isArray(item));
      if (rows.length) {
        const keys = Object.keys(rows[0]);
        const score = keys.reduce((total, key) => total + (/(date|pnl|profit|loss|symbol|ticker|qty|quantity|trade|entry|exit|result|broker)/i.test(key) ? 1 : 0), 0);
        if (score >= 2) found.push({ rows, path, score, sourceArray: node });
      }
      node.forEach((item, index) => walk(item, `${path}[${index}]`, depth + 1));
      return;
    }
    for (const [key, value] of Object.entries(node)) walk(value, path ? `${path}.${key}` : key, depth + 1);
  }
  walk(root, '', 0);
  return found.sort((a, b) => (b.score * Math.min(b.rows.length, 500)) - (a.score * Math.min(a.rows.length, 500)));
}
function normalizeRecord(row, parentPath = '') {
  const date = firstKey(row, KEYS.date);
  const closeDate = firstKey(row, KEYS.closeDate);
  const style = firstKey(row, KEYS.style);
  const grossRaw = firstKey(row, KEYS.gross);
  const netRaw = firstKey(row, KEYS.net);
  const feesRaw = firstKey(row, KEYS.fees);
  const feeComponentKeys = ['brokerage', 'stt', 'securitiesTransactionTax', 'exchangeCharges', 'sebiCharges', 'gst', 'stampDuty', 'transactionTax', 'dpCharges', 'otherCharges'];
  const feeComponents = feeComponentKeys.map((key) => firstKey(row, [key])).filter(Boolean).map((entry) => parseNumber(entry.value)).filter((value) => value !== null);
  const resultRaw = firstKey(row, KEYS.result);
  const qtyRaw = firstKey(row, KEYS.qty);
  const entryRaw = firstKey(row, KEYS.entry);
  const exitRaw = firstKey(row, KEYS.exit);
  const sideRaw = firstKey(row, KEYS.side);
  const statusRaw = firstKey(row, ['status', 'tradeStatus', 'positionStatus']);
  if (statusRaw && /open|pending|active|inprogress|in progress/i.test(String(statusRaw.value))) return null;

  let gross = grossRaw ? parseNumber(grossRaw.value) : null;
  const net = netRaw ? parseNumber(netRaw.value) : null;
  const feeNumber = feesRaw ? parseNumber(feesRaw.value) : null;
  const fees = feeNumber !== null ? Math.abs(feeNumber) : (feeComponents.length ? feeComponents.reduce((total, value) => total + Math.abs(value), 0) : null);
  const qty = qtyRaw ? parseNumber(qtyRaw.value) : null;
  const entry = entryRaw ? parseNumber(entryRaw.value) : null;
  const exit = exitRaw ? parseNumber(exitRaw.value) : null;
  if (gross === null && entry !== null && exit !== null && qty !== null) {
    const side = String(sideRaw?.value ?? '').toLowerCase();
    if (/sell|short/.test(side)) gross = (entry - exit) * qty;
    else if (/buy|long/.test(side)) gross = (exit - entry) * qty;
  }
  let finalNet = net;
  let netDerived = false;
  if (finalNet === null && gross !== null && fees !== null) { finalNet = gross - Math.abs(fees); netDerived = true; }
  let finalFees = fees;
  let feesDerived = false;
  if (finalFees === null && gross !== null && finalNet !== null) { finalFees = gross - finalNet; feesDerived = true; }
  const dateObj = date ? dateValue(date.value) : null;
  const closeDateObj = closeDate ? dateValue(closeDate.value) : null;
  const styleValue = style ? style.value : '';
  const normalizedStyle = normalizeStyle(styleValue, parentPath);
  const outcome = resultRaw ? normalizeManualResult(resultRaw.value) : null;
  const symbol = firstKey(row, KEYS.symbol);
  const broker = firstKey(row, KEYS.broker);
  const strategy = firstKey(row, KEYS.strategy);
  const notes = firstKey(row, KEYS.notes);
  const sl = firstKey(row, KEYS.sl);
  const target = firstKey(row, KEYS.target);
  const recognized = [date, grossRaw, netRaw, feesRaw, qtyRaw, entryRaw, exitRaw, symbol, style].filter(Boolean).length;
  if (recognized < 2 || (gross === null && finalNet === null && !(entry !== null && exit !== null))) return null;
  return {
    date: dateObj, closeDate: closeDateObj, dateOriginal: date?.value ?? null,
    symbol: symbol ? String(symbol.value) : '', style: normalizedStyle,
    grossPnl: gross, netPnl: finalNet, charges: finalFees,
    netDerived, feesDerived, manualResult: outcome, manualResultPresent: Boolean(resultRaw),
    broker: broker ? String(broker.value) : '', side: sideRaw ? String(sideRaw.value) : '',
    quantity: qty, entryPrice: entry, exitPrice: exit,
    stopLoss: sl ? parseNumber(sl.value) : null, target: target ? parseNumber(target.value) : null,
    strategy: strategy ? String(strategy.value) : '', notes: notes ? String(notes.value).slice(0, 300) : '',
    raw: row
  };
}
function extractTrades(apiRecords) {
  const root = Array.isArray(apiRecords) ? { trades: apiRecords } : apiRecords;
  let candidateArrays = collectTradeArrays(root);
  if (!candidateArrays.length && Array.isArray(root?.trades)) {
    candidateArrays = [{ rows: root.trades.filter(row => row && typeof row === 'object'), path: 'trades', score: 10 }];
  }
  if (!candidateArrays.length) return [];
  const namedTradeArrays = candidateArrays.filter(item =>
    /trade|journal|position/i.test(item.path) &&
    !/history|activit|corporate|report|attachment/i.test(item.path)
  );
  if (namedTradeArrays.length) candidateArrays = namedTradeArrays;
  else {
    const bestScore = Math.max(...candidateArrays.map(item => item.score));
    candidateArrays = candidateArrays.filter(item =>
      item.score >= Math.max(3, bestScore - 1) &&
      !/history|activit|corporate|report|attachment/i.test(item.path)
    );
  }
  const output = [];
  const rowFingerprints = new Set();
  for (const candidate of candidateArrays) {
    for (const row of candidate.rows) {
      const fingerprint = `${candidate.path}|${Object.keys(row).sort().map(key => `${key}:${String(row[key])}`).join('|')}`;
      if (rowFingerprints.has(fingerprint)) continue;
      rowFingerprints.add(fingerprint);
      const trade = normalizeRecord(row, candidate.path);
      if (trade) output.push(trade);
    }
  }
  return output;
}
function summarizeMetrics(trades) {
  const count = trades.length;
  const grossValues = trades.filter((trade) => trade.grossPnl !== null).map((trade) => trade.grossPnl);
  const netValues = trades.filter((trade) => trade.netPnl !== null).map((trade) => trade.netPnl);
  const feeValues = trades.filter((trade) => trade.charges !== null).map((trade) => trade.charges);
  const manual = trades.filter((trade) => trade.manualResult !== null);
  const wins = manual.filter((trade) => trade.manualResult === 'win');
  const losses = manual.filter((trade) => trade.manualResult === 'loss');
  const positive = netValues.filter((value) => value > 0);
  const negative = netValues.filter((value) => value < 0);
  const sum = (values) => values.reduce((total, value) => total + value, 0);
  const dates = trades.map((trade) => trade.date).filter(Boolean).sort((a, b) => a - b);
  const ordered = trades.filter((trade) => trade.date && trade.netPnl !== null).sort((a, b) => a.date - b.date);
  let cumulative = 0, peak = 0, maxDrawdown = 0;
  for (const trade of ordered) {
    cumulative += trade.netPnl;
    peak = Math.max(peak, cumulative);
    maxDrawdown = Math.max(maxDrawdown, peak - cumulative);
  }
  const monthlyMap = new Map();
  for (const trade of trades) {
    if (!trade.date || trade.netPnl === null) continue;
    const key = `${trade.date.getFullYear()}-${String(trade.date.getMonth() + 1).padStart(2, '0')}`;
    monthlyMap.set(key, (monthlyMap.get(key) || 0) + trade.netPnl);
  }
  const brokerMap = new Map();
  for (const trade of trades) if (trade.broker && trade.charges !== null) {
    const item = brokerMap.get(trade.broker) || { broker: trade.broker, trades: 0, charges: 0, net: 0, netCount: 0 };
    item.trades += 1; item.charges += trade.charges;
    if (trade.netPnl !== null) { item.net += trade.netPnl; item.netCount += 1; }
    brokerMap.set(trade.broker, item);
  }
  const manualWinNet = wins.map((trade) => trade.netPnl).filter((value) => value !== null);
  const manualLossNet = losses.map((trade) => trade.netPnl).filter((value) => value !== null);
  const largestWin = manualWinNet.length ? Math.max(...manualWinNet) : null;
  const largestLoss = manualLossNet.length ? Math.min(...manualLossNet) : null;
  const grossTotal = grossValues.length ? sum(grossValues) : null;
  const netTotal = netValues.length ? sum(netValues) : null;
  const feesTotal = feeValues.length ? sum(feeValues) : null;
  return {
    tradeCount: count, grossCount: grossValues.length, netCount: netValues.length, feeCount: feeValues.length,
    grossTotal, netTotal, feesTotal,
    averageNet: netValues.length ? netTotal / netValues.length : null,
    manualResultCount: manual.length, winCount: wins.length, lossCount: losses.length,
    winRate: manual.length ? wins.length / manual.length * 100 : null,
    profitFactor: count >= 2 ? (negative.length ? sum(positive) / Math.abs(sum(negative)) : (positive.length ? Infinity : null)) : null,
    averageWin: wins.length ? (sum(wins.map((trade) => trade.netPnl).filter((value) => value !== null)) / wins.filter((trade) => trade.netPnl !== null).length || null) : null,
    averageLoss: losses.length ? (sum(losses.map((trade) => trade.netPnl).filter((value) => value !== null)) / losses.filter((trade) => trade.netPnl !== null).length || null) : null,
    largestWin, largestLoss, maxDrawdown: ordered.length > 1 ? maxDrawdown : null,
    costRatio: grossTotal !== null && grossTotal > 0 && feesTotal !== null ? feesTotal / grossTotal * 100 : null,
    dates: dates.length ? { start: dates[0].toISOString().slice(0, 10), end: dates[dates.length - 1].toISOString().slice(0, 10) } : null,
    monthly: [...monthlyMap.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([month, net]) => ({ month, net })),
    brokers: [...brokerMap.values()].sort((a, b) => b.charges - a.charges),
    derivedNetCount: trades.filter((trade) => trade.netDerived).length,
    derivedFeesCount: trades.filter((trade) => trade.feesDerived).length,
    missingNetCount: count - netValues.length,
    missingGrossCount: count - grossValues.length,
    missingFeeCount: count - feeValues.length,
    manualResultMissingCount: count - manual.length
  };
}
function groupMetrics(trades) {
  const groups = {
    intraday: trades.filter((trade) => trade.style === 'intraday'),
    swing: trades.filter((trade) => trade.style === 'swing'),
    longTerm: trades.filter((trade) => trade.style === 'longTerm')
  };
  return {
    intraday: { trades: groups.intraday, metrics: summarizeMetrics(groups.intraday) },
    swing: { trades: groups.swing, metrics: summarizeMetrics(groups.swing) },
    longTerm: { trades: groups.longTerm, metrics: summarizeMetrics(groups.longTerm) },
    combined: { trades: [...groups.intraday, ...groups.swing, ...groups.longTerm], metrics: summarizeMetrics([...groups.intraday, ...groups.swing, ...groups.longTerm]) }
  };
}
function safeMetricObject(metrics) {
  const clean = {};
  for (const [key, value] of Object.entries(metrics)) {
    if (key === 'brokers') clean[key] = value.map((item, index) => ({ broker: `Broker ${index + 1}`, trades: item.trades, charges: round(item.charges), net: round(item.netCount ? item.net : null) }));
    else if (key === 'monthly') clean[key] = value;
    else if (value && typeof value === 'object') clean[key] = value;
    else clean[key] = value === Infinity ? 'Infinity (no net loss)' : (typeof value === 'number' && Number.isFinite(value) ? round(value) : value);
  }
  return clean;
}
function round(value) { return value === null || value === undefined ? null : Math.round(value * 100) / 100; }
const TRADEBOOK_DATA_API_BASE = 'https://tradebook-data-api.tradebook2009.workers.dev';
// The current TradeBook Cloud Data API exposes Trades only.
// Reports and broker comparisons are derived only when the required fields exist in trade records.
const TRADEBOOK_DATASETS = [
  { key: 'trades', path: '/v1/trades', required: true }
];

async function tradeBookApiGet(path, apiKey) {
  let response;
  try {
    response = await fetch(`${TRADEBOOK_DATA_API_BASE}${path}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${apiKey}`, Accept: 'application/json' },
      cache: 'no-store', credentials: 'omit', redirect: 'error'
    });
  } catch (error) {
    throw new Error(`Could not reach TradeBook Cloud API. Check internet, Worker status and the allowed website origin. ${error?.message || ''}`.trim());
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data?.error || `HTTP ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  if (!data || typeof data !== 'object') throw new Error('TradeBook API returned an invalid response.');
  return data;
}

async function fetchTradeBookDataset(dataset, apiKey) {
  const records = [];
  let cursor = '';
  const seenCursors = new Set();
  for (let pageNumber = 0; pageNumber < 100; pageNumber += 1) {
    const params = new URLSearchParams({ limit: '100' });
    if (cursor) params.set('cursor', cursor);
    let page;
    try {
      page = await tradeBookApiGet(`${dataset.path}?${params.toString()}`, apiKey);
    } catch (error) {
      if (!dataset.required && (error.status === 404 || error.status === 403)) return { records, unsupported: true };
      throw error;
    }
    const rows = Array.isArray(page.data) ? page.data : Array.isArray(page.records) ? page.records : null;
    if (!rows) {
      if (dataset.required) throw new Error('TradeBook API response did not include the expected data array for Trades.');
      return { records, unsupported: true };
    }
    records.push(...rows);
    const pagination = page.pagination || {};
    if (!pagination.hasMore) return { records, unsupported: false };
    const nextCursor = String(pagination.nextCursor || '');
    if (!nextCursor || seenCursors.has(nextCursor) || nextCursor === cursor) {
      throw new Error(`TradeBook API pagination stopped unexpectedly while reading ${dataset.key}.`);
    }
    seenCursors.add(nextCursor);
    cursor = nextCursor;
  }
  throw new Error(`TradeBook ${dataset.key} contains more records than the safe 10,000-record read limit.`);
}

async function fetchTradeBookCloudData(apiKey, onProgress = () => {}) {
  const result = { trades: [], reports: [], brokerData: [], fields: [], corporateActions: [], tradeActivities: [], tradeHistory: [], counts: {}, warnings: [] };
  for (let index = 0; index < TRADEBOOK_DATASETS.length; index += 1) {
    const dataset = TRADEBOOK_DATASETS[index];
    onProgress(8 + Math.round((index / TRADEBOOK_DATASETS.length) * 25), 0, dataset.key);
    try {
      const fetched = await fetchTradeBookDataset(dataset, apiKey);
      result[dataset.key] = fetched.records;
      result.counts[dataset.key] = fetched.records.length;
      if (fetched.unsupported && !dataset.required) result.warnings.push(`${dataset.key} endpoint is not enabled for this API deployment or key scope.`);
    } catch (error) {
      if (dataset.required) throw error;
      result.warnings.push(`${dataset.key}: ${error.message}`);
      result.counts[dataset.key] = 0;
    }
  }
  if (!result.trades.length) throw new Error('TradeBook API connected, but no trade records were returned. Confirm that Auto Sync completed and this API key includes Trades read permission.');
  return result;
}

const REPORT_COPY = {
  en: {
    noData: 'No closed trades were available for this trading style, so no performance conclusion can be drawn.',
    summaryUp: 'This review covers {n} classified closed trades. Recorded Net P&L is positive at {net}, after recorded charges of {fees}. Gross P&L is {gross}. This describes the supplied history only and is not a forecast.',
    summaryDown: 'This review covers {n} classified closed trades. Recorded Net P&L is negative at {net}, after recorded charges of {fees}. Gross P&L is {gross}. The result warrants a review of trade selection, risk and execution records; it does not establish a single cause.',
    summaryFlat: 'This review covers {n} classified closed trades. Recorded Net P&L is {net}, Gross P&L is {gross}, and recorded charges are {fees}. The result is close to flat on the available data.',
    netUp: 'Net P&L is positive for the selected records.', netDown: 'Net P&L is negative for the selected records.',
    fees: 'Recorded charges total {fees}. Costs reduce the amount retained after trading.',
    manual: 'Manual Win/Loss is present for {classified} of {n} trades. The win rate is calculated only from those manual labels and is not inferred from P&L.',
    manualMissing: 'Manual Win/Loss labels are missing. A win rate cannot be calculated reliably, and P&L has not been used to invent trade outcomes.',
    pf: 'Profit Factor is {value}. It compares gross positive Net P&L with the absolute value of negative Net P&L.',
    dd: 'Maximum drawdown in the ordered Net P&L series is {value}. This is the largest decline from a previous cumulative peak in the available sequence.',
    monthUp: '{up} of {total} months with recorded Net P&L were positive.', monthDown: '{down} of {total} months with recorded Net P&L were negative.',
    strengthNet: 'The selected trades ended with positive Net P&L after recorded charges.', strengthPf: 'Profit Factor is above 1, meaning positive Net P&L amounts exceeded negative amounts in aggregate.',
    strengthWin: 'The manual win rate is {value}%, based on {count} manually labelled trades.', strengthMonths: 'More months were positive than negative on the recorded monthly Net P&L series.',
    riskNet: 'Net P&L is negative after recorded costs. Review losing trades and risk sizing before drawing conclusions.',
    riskCosts: 'Recorded charges are material relative to Gross P&L. Review the broker cost breakdown and trade frequency.',
    riskMissing: 'Important P&L or cost fields are missing in some records. Complete source data before relying on comparisons.',
    riskManual: 'Manual Win/Loss coverage is incomplete or absent; do not interpret win rate as a complete measure.',
    riskDrawdown: 'A material cumulative drawdown appears in the ordered Net P&L series. Review the sequence of losses and exposure.',
    riskSample: 'The sample is small. Treat ratios and patterns as preliminary rather than stable evidence.',
    actionFields: 'Complete trade date, trading style, Gross P&L, Net P&L, charges and manual Trade Result for each closed trade.',
    actionLosses: 'Review the largest losing trades and compare their planned risk with the recorded outcome.',
    actionCosts: 'Check brokerage, statutory charges and other costs against trade size and frequency.',
    actionReview: 'Compare results over several periods before changing a strategy; avoid decisions based on one short sample.',
    combined: 'The combined report includes only trades that could be classified as Intraday, Swing or Long-Term. Compare the style-level metrics in the table; differences do not by themselves prove that one style will perform better in future.'
  },
  ml: {
    noData: 'ഈ ട്രേഡിംഗ് വിഭാഗത്തിൽ അടച്ച ട്രേഡുകൾ ലഭ്യമല്ല. അതിനാൽ പ്രകടനത്തെക്കുറിച്ച് നിഗമനം ചെയ്യാനാവില്ല.',
    summaryUp: 'ഈ വിലയിരുത്തലിൽ {n} തിരിച്ചറിഞ്ഞ Closed Trades ഉൾപ്പെടുന്നു. രേഖപ്പെടുത്തിയ Charges {fees} കുറച്ചതിന് ശേഷമുള്ള Net P&L {net} ആണ്. Gross P&L {gross} ആണ്. ഇത് ലഭ്യമായ പഴയ രേഖകളുടെ വിലയിരുത്തൽ മാത്രമാണ്; ഭാവി പ്രവചനം അല്ല.',
    summaryDown: 'ഈ വിലയിരുത്തലിൽ {n} തിരിച്ചറിഞ്ഞ Closed Trades ഉൾപ്പെടുന്നു. രേഖപ്പെടുത്തിയ Charges {fees} കുറച്ചതിന് ശേഷമുള്ള Net P&L {net} നഷ്ടത്തിലാണ്. Gross P&L {gross} ആണ്. Trade Selection, Risk, Execution എന്നിവ പരിശോധിക്കണം; എന്നാൽ നഷ്ടത്തിന് ഒരു കാരണമാത്രമാണെന്ന് ഈ കണക്കുകൾ തെളിയിക്കുന്നില്ല.',
    summaryFlat: 'ഈ വിലയിരുത്തലിൽ {n} തിരിച്ചറിഞ്ഞ Closed Trades ഉൾപ്പെടുന്നു. Net P&L {net}, Gross P&L {gross}, രേഖപ്പെടുത്തിയ Charges {fees} ആണ്. ലഭ്യമായ ഡാറ്റയിൽ ഫലം ഏകദേശം സമനിലയിലാണ്.',
    netUp: 'തിരഞ്ഞെടുത്ത ട്രേഡുകളുടെ Net P&L പോസിറ്റീവ് ആണ്.', netDown: 'തിരഞ്ഞെടുത്ത ട്രേഡുകളുടെ Net P&L നെഗറ്റീവ് ആണ്.',
    fees: 'രേഖപ്പെടുത്തിയ ആകെ Charges {fees} ആണ്. ട്രേഡിംഗിന് ശേഷമുള്ള കൈവശം വരുന്ന ലാഭം ചെലവുകൾ കുറയ്ക്കുന്നു.',
    manual: '{n} ട്രേഡുകളിൽ {classified} എണ്ണത്തിന് Manual Win/Loss രേഖപ്പെടുത്തിയിട്ടുണ്ട്. Win Rate ആ മാനുവൽ ലേബലുകൾ ഉപയോഗിച്ചാണ്; P&L നോക്കി ഫലം ഊഹിച്ചിട്ടില്ല.',
    manualMissing: 'Manual Win/Loss ലേബലുകൾ ലഭ്യമല്ല. അതിനാൽ Win Rate വിശ്വസനീയമായി കണക്കാക്കാനാവില്ല. P&L ഉപയോഗിച്ച് Win/Loss കൃത്രിമമായി സൃഷ്ടിച്ചിട്ടില്ല.',
    pf: 'Profit Factor {value} ആണ്. പോസിറ്റീവ് Net P&L-നെ നെഗറ്റീവ് Net P&L-ന്റെ മൊത്തം മൂല്യവുമായി താരതമ്യം ചെയ്യുന്ന അളവാണിത്.',
    dd: 'ക്രമത്തിലുള്ള Net P&L അടിസ്ഥാനമാക്കിയുള്ള Maximum Drawdown {value} ആണ്. മുൻ സഞ്ചിത ഉയർന്ന നിലയിൽ നിന്ന് ഉണ്ടായ ഏറ്റവും വലിയ ഇടിവാണിത്.',
    monthUp: 'Net P&L രേഖപ്പെടുത്തിയ {total} മാസങ്ങളിൽ {up} മാസം പോസിറ്റീവ് ആയിരുന്നു.', monthDown: 'Net P&L രേഖപ്പെടുത്തിയ {total} മാസങ്ങളിൽ {down} മാസം നെഗറ്റീവ് ആയിരുന്നു.',
    strengthNet: 'രേഖപ്പെടുത്തിയ ചെലവുകൾ കുറച്ച ശേഷവും തിരഞ്ഞെടുത്ത ട്രേഡുകളുടെ Net P&L പോസിറ്റീവ് ആണ്.', strengthPf: 'Profit Factor 1-നു മുകളിലാണ്; ആകെ പോസിറ്റീവ് Net P&L, നെഗറ്റീവ് തുകയേക്കാൾ കൂടുതലാണ്.',
    strengthWin: '{count} മാനുവൽ ലേബൽ ചെയ്ത ട്രേഡുകളുടെ Win Rate {value}% ആണ്.', strengthMonths: 'രേഖപ്പെടുത്തിയ മാസങ്ങളിൽ നെഗറ്റീവ് മാസങ്ങളേക്കാൾ പോസിറ്റീവ് മാസങ്ങൾ കൂടുതലാണ്.',
    riskNet: 'ചെലവുകൾ കുറച്ച ശേഷമുള്ള Net P&L നഷ്ടത്തിലാണ്. നിഗമനങ്ങളിൽ എത്തുന്നതിന് മുമ്പ് നഷ്ടമുള്ള ട്രേഡുകളും Risk Sizing-ഉം പരിശോധിക്കുക.',
    riskCosts: 'Gross P&L-നോട് താരതമ്യം ചെയ്യുമ്പോൾ രേഖപ്പെടുത്തിയ Charges ശ്രദ്ധിക്കേണ്ടതാണ്. Broker ചെലവും Trade Frequency-യും പരിശോധിക്കുക.',
    riskMissing: 'ചില റെക്കോർഡുകളിൽ പ്രധാന P&L അല്ലെങ്കിൽ Charges ഫീൽഡുകൾ ഇല്ല. താരതമ്യങ്ങൾ ആശ്രയിക്കുന്നതിന് മുമ്പ് ഡാറ്റ പൂർണ്ണമാക്കുക.',
    riskManual: 'Manual Win/Loss വിവരങ്ങൾ അപൂർണ്ണമാണ് അല്ലെങ്കിൽ ലഭ്യമല്ല. Win Rate-നെ പൂർണ്ണമായ പ്രകടന അളവായി കാണരുത്.',
    riskDrawdown: 'Net P&L ക്രമത്തിൽ ശ്രദ്ധിക്കേണ്ട സഞ്ചിത ഇടിവ് കാണുന്നു. നഷ്ടങ്ങളുടെ തുടർച്ചയും Exposure-ഉം പരിശോധിക്കുക.',
    riskSample: 'ട്രേഡ് സാമ്പിൾ ചെറുതാണ്. അനുപാതങ്ങളെയും പ്രവണതകളെയും പ്രാഥമിക സൂചനകളായി മാത്രം കാണുക.',
    actionFields: 'ഓരോ Closed Trade-നും Trade Date, Trading Style, Gross P&L, Net P&L, Charges, Manual Trade Result എന്നിവ പൂരിപ്പിക്കുക.',
    actionLosses: 'ഏറ്റവും വലിയ നഷ്ടമുള്ള ട്രേഡുകൾ പരിശോധിച്ച് മുൻകൂട്ടി നിശ്ചയിച്ച Risk-ഉം യഥാർത്ഥ ഫലവും താരതമ്യം ചെയ്യുക.',
    actionCosts: 'Brokerage, Statutory Charges, മറ്റ് ചെലവുകൾ എന്നിവ Trade Size-നും Frequency-ക്കും അനുസരിച്ച് പരിശോധിക്കുക.',
    actionReview: 'Strategy മാറ്റുന്നതിന് മുമ്പ് പല കാലയളവുകളിലെ ഫലങ്ങൾ താരതമ്യം ചെയ്യുക; ചെറിയ സാമ്പിളിൽ മാത്രം ആശ്രയിച്ച് തീരുമാനിക്കരുത്.',
    combined: 'Combined റിപ്പോർട്ടിൽ Intraday, Swing, Long-Term എന്നിങ്ങനെ തിരിച്ചറിയാൻ കഴിഞ്ഞ ട്രേഡുകൾ മാത്രമാണ് ഉൾപ്പെടുത്തിയിരിക്കുന്നത്. പട്ടികയിലെ വിഭാഗംപ്രകാരമുള്ള കണക്കുകൾ താരതമ്യം ചെയ്യുക; വ്യത്യാസങ്ങൾ ഭാവിയിലെ മികച്ച പ്രകടനം ഉറപ്പാക്കുന്നില്ല.'
  },
  hi: {
    noData: 'इस ट्रेडिंग शैली के लिए बंद ट्रेड उपलब्ध नहीं हैं; इसलिए प्रदर्शन पर निष्कर्ष नहीं निकाला जा सकता।',
    summaryUp: 'इस समीक्षा में {n} वर्गीकृत बंद ट्रेड शामिल हैं। दर्ज शुल्क {fees} घटाने के बाद Net P&L {net} सकारात्मक है। Gross P&L {gross} है। यह केवल उपलब्ध इतिहास का वर्णन है, भविष्यवाणी नहीं।',
    summaryDown: 'इस समीक्षा में {n} वर्गीकृत बंद ट्रेड शामिल हैं। दर्ज शुल्क {fees} के बाद Net P&L {net} नकारात्मक है। Gross P&L {gross} है। ट्रेड चयन, जोखिम और निष्पादन की समीक्षा करें; ये आँकड़े किसी एक कारण को सिद्ध नहीं करते।',
    summaryFlat: 'इस समीक्षा में {n} बंद ट्रेड शामिल हैं। Net P&L {net}, Gross P&L {gross} और दर्ज शुल्क {fees} हैं। उपलब्ध डेटा पर परिणाम लगभग बराबर है.',
    netUp: 'चुने गए ट्रेडों का Net P&L सकारात्मक है।', netDown: 'चुने गए ट्रेडों का Net P&L नकारात्मक है.', fees: 'दर्ज कुल शुल्क {fees} है। खर्च ट्रेडिंग के बाद बची राशि को कम करते हैं.',
    manual: '{n} में से {classified} ट्रेडों में Manual Win/Loss मौजूद है। Win Rate केवल उन्हीं मैन्युअल लेबल से निकाली गई है।', manualMissing: 'Manual Win/Loss लेबल उपलब्ध नहीं हैं। Win Rate विश्वसनीय रूप से नहीं निकाली जा सकती; P&L से परिणाम नहीं गढ़े गए हैं।',
    pf: 'Profit Factor {value} है; यह सकारात्मक और नकारात्मक Net P&L की तुलना करता है।', dd: 'क्रमबद्ध Net P&L में Maximum Drawdown {value} है।', monthUp: 'Net P&L वाले {total} महीनों में {up} सकारात्मक थे।', monthDown: '{total} महीनों में {down} नकारात्मक थे।',
    strengthNet: 'दर्ज खर्चों के बाद भी Net P&L सकारात्मक रहा।', strengthPf: 'Profit Factor 1 से अधिक है।', strengthWin: '{count} मैन्युअल लेबल वाले ट्रेडों पर Win Rate {value}% है।', strengthMonths: 'रिकॉर्ड किए गए सकारात्मक महीने नकारात्मक महीनों से अधिक हैं।',
    riskNet: 'खर्चों के बाद Net P&L नकारात्मक है। नुकसान वाले ट्रेड और जोखिम आकार की समीक्षा करें।', riskCosts: 'Gross P&L के मुकाबले शुल्क महत्वपूर्ण हैं। ब्रोकरेज और ट्रेड आवृत्ति जाँचें।', riskMissing: 'कुछ रिकॉर्ड में P&L या शुल्क फ़ील्ड अनुपस्थित हैं।', riskManual: 'Manual Win/Loss अधूरा या अनुपस्थित है; Win Rate को पूर्ण संकेतक न मानें।', riskDrawdown: 'संचयी Net P&L में उल्लेखनीय गिरावट है।', riskSample: 'नमूना छोटा है; अनुपातों को प्रारंभिक संकेत मानें।',
    actionFields: 'हर बंद ट्रेड में तारीख, शैली, Gross P&L, Net P&L, शुल्क और Manual Trade Result दर्ज करें।', actionLosses: 'सबसे बड़े नुकसान वाले ट्रेडों की समीक्षा करें।', actionCosts: 'ब्रोकरेज और वैधानिक शुल्क की जाँच करें।', actionReview: 'रणनीति बदलने से पहले कई अवधियों के परिणाम तुलना करें।', combined: 'Combined रिपोर्ट में केवल वर्गीकृत Intraday, Swing और Long-Term ट्रेड शामिल हैं। ऐतिहासिक तुलना भविष्य के परिणाम की गारंटी नहीं देती।'
  },
  es: {
    noData: 'No hay operaciones cerradas de este estilo; no se puede concluir sobre su rendimiento.',
    summaryUp: 'La revisión incluye {n} operaciones cerradas clasificadas. El Net P&L es positivo: {net}, después de gastos registrados de {fees}. Gross P&L: {gross}. Describe el historial disponible, no predice el futuro.',
    summaryDown: 'La revisión incluye {n} operaciones cerradas clasificadas. El Net P&L es negativo: {net}, después de gastos de {fees}. Gross P&L: {gross}. Conviene revisar selección, riesgo y ejecución; los datos no prueban una causa única.',
    summaryFlat: 'La revisión incluye {n} operaciones. Net P&L: {net}; Gross P&L: {gross}; gastos: {fees}. El resultado está cerca del equilibrio.',
    netUp: 'El Net P&L de las operaciones seleccionadas es positivo.', netDown: 'El Net P&L es negativo.', fees: 'Los gastos registrados suman {fees} y reducen el resultado retenido.', manual: 'Hay resultado manual Win/Loss en {classified} de {n} operaciones; la tasa usa solo esas etiquetas.', manualMissing: 'Faltan etiquetas manuales Win/Loss; no se puede calcular una tasa fiable y no se infieren resultados desde el P&L.',
    pf: 'El Profit Factor es {value}; compara ganancias y pérdidas netas.', dd: 'El Maximum Drawdown de la serie ordenada de Net P&L es {value}.', monthUp: '{up} de {total} meses registrados fueron positivos.', monthDown: '{down} de {total} meses registrados fueron negativos.',
    strengthNet: 'El Net P&L quedó positivo después de los gastos registrados.', strengthPf: 'El Profit Factor supera 1.', strengthWin: 'La tasa manual es {value}% en {count} operaciones etiquetadas.', strengthMonths: 'Hubo más meses positivos que negativos.',
    riskNet: 'El Net P&L es negativo tras los costes; revise las operaciones perdedoras y el riesgo.', riskCosts: 'Los gastos son relevantes frente al Gross P&L; revise comisiones y frecuencia.', riskMissing: 'Faltan campos de P&L o costes en algunos registros.', riskManual: 'La clasificación manual está incompleta o ausente.', riskDrawdown: 'La serie acumulada muestra una caída que merece revisión.', riskSample: 'La muestra es pequeña; interprete los ratios con cautela.',
    actionFields: 'Complete fecha, estilo, Gross P&L, Net P&L, costes y resultado manual en cada operación cerrada.', actionLosses: 'Revise las mayores pérdidas y compárelas con el riesgo previsto.', actionCosts: 'Revise comisiones, tasas e impuestos frente al tamaño y frecuencia.', actionReview: 'Compare varios periodos antes de cambiar una estrategia.', combined: 'El informe combinado incluye operaciones clasificadas como Intraday, Swing o Long-Term. La comparación histórica no garantiza resultados futuros.'
  },
  fr: {
    noData: 'Aucune opération clôturée de ce style n’est disponible; aucune conclusion de performance ne peut être tirée.',
    summaryUp: 'Cette revue couvre {n} opérations clôturées classées. Le Net P&L est positif à {net}, après {fees} de frais enregistrés. Gross P&L : {gross}. Il s’agit d’un historique, pas d’une prévision.',
    summaryDown: 'Cette revue couvre {n} opérations clôturées classées. Le Net P&L est négatif à {net}, après {fees} de frais. Gross P&L : {gross}. Examinez la sélection, le risque et l’exécution; les chiffres ne prouvent pas une cause unique.',
    summaryFlat: 'Cette revue couvre {n} opérations. Net P&L : {net}; Gross P&L : {gross}; frais : {fees}. Le résultat est proche de l’équilibre.',
    netUp: 'Le Net P&L des opérations sélectionnées est positif.', netDown: 'Le Net P&L est négatif.', fees: 'Les frais enregistrés totalisent {fees} et réduisent le résultat conservé.', manual: 'Un résultat manuel Win/Loss existe pour {classified} opérations sur {n}; le taux utilise uniquement ces libellés.', manualMissing: 'Les libellés manuels Win/Loss manquent; aucun taux fiable ne peut être calculé et le P&L ne sert pas à inventer les résultats.',
    pf: 'Le Profit Factor est de {value}; il compare les montants nets positifs et négatifs.', dd: 'Le Maximum Drawdown de la série Net P&L ordonnée est de {value}.', monthUp: '{up} mois sur {total} avec données Net P&L sont positifs.', monthDown: '{down} mois sur {total} sont négatifs.',
    strengthNet: 'Le Net P&L reste positif après les frais enregistrés.', strengthPf: 'Le Profit Factor dépasse 1.', strengthWin: 'Le taux manuel est de {value}% sur {count} opérations étiquetées.', strengthMonths: 'Les mois positifs sont plus nombreux que les mois négatifs.',
    riskNet: 'Le Net P&L est négatif après frais; examinez les pertes et le dimensionnement du risque.', riskCosts: 'Les frais sont importants par rapport au Gross P&L; examinez commissions et fréquence.', riskMissing: 'Des champs P&L ou frais manquent dans certains enregistrements.', riskManual: 'La classification manuelle est incomplète ou absente.', riskDrawdown: 'La série cumulée montre une baisse à examiner.', riskSample: 'L’échantillon est réduit; interprétez les ratios avec prudence.',
    actionFields: 'Complétez date, style, Gross P&L, Net P&L, frais et résultat manuel pour chaque opération clôturée.', actionLosses: 'Examinez les plus grandes pertes et comparez-les au risque prévu.', actionCosts: 'Vérifiez commissions, taxes et autres frais selon taille et fréquence.', actionReview: 'Comparez plusieurs périodes avant de modifier une stratégie.', combined: 'Le rapport combiné ne comprend que les opérations classées Intraday, Swing ou Long-Term. L’historique ne garantit pas les résultats futurs.'
  },
  ar: {
    noData: 'لا توجد صفقات مغلقة لهذا النمط، لذلك لا يمكن استخلاص نتيجة عن الأداء.',
    summaryUp: 'تشمل المراجعة {n} صفقة مغلقة مصنفة. صافي الربح والخسارة Net P&L إيجابي بقيمة {net} بعد رسوم مسجلة قدرها {fees}. إجمالي P&L هو {gross}. هذا وصف للسجل المتاح وليس توقعاً.',
    summaryDown: 'تشمل المراجعة {n} صفقة مغلقة مصنفة. صافي Net P&L سلبي بقيمة {net} بعد رسوم {fees}. إجمالي P&L هو {gross}. راجع اختيار الصفقات والمخاطر والتنفيذ؛ لا تثبت الأرقام سبباً واحداً.',
    summaryFlat: 'تشمل المراجعة {n} صفقة. Net P&L: {net}؛ Gross P&L: {gross}؛ الرسوم: {fees}. النتيجة قريبة من التعادل.',
    netUp: 'صافي P&L للصفقات المحددة إيجابي.', netDown: 'صافي P&L سلبي.', fees: 'إجمالي الرسوم المسجلة {fees} وتقلل المبلغ المحتفظ به.', manual: 'توجد نتيجة يدوية Win/Loss في {classified} من أصل {n} صفقة؛ يُحسب المعدل من هذه العلامات فقط.', manualMissing: 'علامات Win/Loss اليدوية غير متوفرة؛ لا يمكن حساب معدل موثوق ولا يتم استنتاج النتائج من P&L.',
    pf: 'Profit Factor يساوي {value} ويقارن صافي الأرباح بالخسائر.', dd: 'Maximum Drawdown في سلسلة Net P&L المرتبة هو {value}.', monthUp: '{up} من {total} أشهر ذات بيانات كانت إيجابية.', monthDown: '{down} من {total} أشهر كانت سلبية.',
    strengthNet: 'ظل Net P&L إيجابياً بعد الرسوم المسجلة.', strengthPf: 'Profit Factor أعلى من 1.', strengthWin: 'معدل الفوز اليدوي {value}% استناداً إلى {count} صفقة مصنفة يدوياً.', strengthMonths: 'عدد الأشهر الإيجابية أكبر من السلبية.',
    riskNet: 'Net P&L سلبي بعد التكاليف؛ راجع الصفقات الخاسرة وحجم المخاطر.', riskCosts: 'الرسوم مؤثرة مقارنةً بـ Gross P&L؛ راجع الوساطة وتكرار التداول.', riskMissing: 'بعض السجلات تفتقد حقول P&L أو الرسوم.', riskManual: 'التصنيف اليدوي غير مكتمل أو غير موجود.', riskDrawdown: 'تظهر السلسلة التراكمية انخفاضاً يستحق المراجعة.', riskSample: 'العينة صغيرة؛ تعامل مع النسب بحذر.',
    actionFields: 'أكمل التاريخ ونمط التداول وGross P&L وNet P&L والرسوم والنتيجة اليدوية لكل صفقة مغلقة.', actionLosses: 'راجع أكبر الخسائر وقارنها بالمخاطر المخطط لها.', actionCosts: 'تحقق من الوساطة والرسوم والضرائب مقارنةً بحجم التداول وتكراره.', actionReview: 'قارن عدة فترات قبل تغيير الاستراتيجية.', combined: 'يتضمن التقرير المجمع الصفقات المصنفة فقط ضمن Intraday وSwing وLong-Term. المقارنة التاريخية لا تضمن نتائج مستقبلية.'
  },
  zh: {
    noData: '该交易类型没有可用的已平仓交易，因此无法得出绩效结论。',
    summaryUp: '本次评估包含 {n} 笔已分类的已平仓交易。扣除记录费用 {fees} 后，Net P&L 为正值 {net}；Gross P&L 为 {gross}。这仅描述已有记录，并非未来预测。',
    summaryDown: '本次评估包含 {n} 笔已分类的已平仓交易。扣除记录费用 {fees} 后，Net P&L 为负值 {net}；Gross P&L 为 {gross}。建议检查交易选择、风险和执行，但这些数据不能证明单一原因。',
    summaryFlat: '本次评估包含 {n} 笔交易。Net P&L：{net}；Gross P&L：{gross}；费用：{fees}。现有数据的结果接近平衡。',
    netUp: '所选交易的 Net P&L 为正。', netDown: '所选交易的 Net P&L 为负。', fees: '记录费用合计 {fees}，会减少交易后的实际留存结果。', manual: '{n} 笔交易中有 {classified} 笔具有手动 Win/Loss 标签；胜率仅依据这些标签计算。', manualMissing: '缺少手动 Win/Loss 标签，无法可靠计算胜率；没有使用 P&L 臆造交易结果。',
    pf: 'Profit Factor 为 {value}，用于比较正、负 Net P&L 的总额。', dd: '按时间排序的 Net P&L 序列最大回撤为 {value}。', monthUp: '有记录的 {total} 个月中，{up} 个月为正。', monthDown: '{total} 个月中有 {down} 个月为负。',
    strengthNet: '扣除记录费用后，Net P&L 仍为正。', strengthPf: 'Profit Factor 高于 1。', strengthWin: '基于 {count} 笔手动标记交易，手动胜率为 {value}%。', strengthMonths: '正收益月份多于负收益月份。',
    riskNet: '扣除成本后 Net P&L 为负，请复核亏损交易和风险规模。', riskCosts: '相对于 Gross P&L，费用值得关注；请检查经纪费用和交易频率。', riskMissing: '部分记录缺少 P&L 或费用字段。', riskManual: '手动结果标签不完整或缺失。', riskDrawdown: '累计序列存在值得复核的回撤。', riskSample: '样本较小，比例和模式应视为初步信号。',
    actionFields: '为每笔已平仓交易补充日期、交易类型、Gross P&L、Net P&L、费用和手动 Trade Result。', actionLosses: '复核最大亏损交易，并与事先计划的风险比较。', actionCosts: '根据交易规模和频率检查佣金、法定费用及其他成本。', actionReview: '改变策略前先比较多个时期的结果。', combined: '综合报告仅包含可分类为 Intraday、Swing 或 Long-Term 的交易。历史比较不保证未来表现。'
  },
  bn: {
    noData: 'এই ট্রেডিং ধরনের কোনো বন্ধ ট্রেড নেই, তাই পারফরম্যান্স সম্পর্কে সিদ্ধান্ত দেওয়া যায় না।',
    summaryUp: 'এই পর্যালোচনায় {n}টি শ্রেণিবদ্ধ বন্ধ ট্রেড রয়েছে। রেকর্ড করা খরচ {fees} বাদে Net P&L ইতিবাচক {net}; Gross P&L {gross}। এটি শুধু উপলভ্য ইতিহাসের বিবরণ, ভবিষ্যদ্বাণী নয়।',
    summaryDown: 'এই পর্যালোচনায় {n}টি শ্রেণিবদ্ধ বন্ধ ট্রেড রয়েছে। {fees} খরচের পরে Net P&L নেতিবাচক {net}; Gross P&L {gross}। ট্রেড নির্বাচন, ঝুঁকি ও এক্সিকিউশন পর্যালোচনা করুন; ডেটা একক কারণ প্রমাণ করে না।',
    summaryFlat: 'এই পর্যালোচনায় {n}টি ট্রেড রয়েছে। Net P&L {net}, Gross P&L {gross}, খরচ {fees}; ফলাফল প্রায় সমতল।',
    netUp: 'নির্বাচিত ট্রেডের Net P&L ইতিবাচক।', netDown: 'নির্বাচিত ট্রেডের Net P&L নেতিবাচক।', fees: 'রেকর্ড করা মোট খরচ {fees}; এটি ট্রেডিংয়ের পরে হাতে থাকা ফল কমায়।', manual: '{n}টি ট্রেডের মধ্যে {classified}টিতে Manual Win/Loss আছে; হারটি শুধু সেই লেবেল থেকে গণনা করা হয়েছে।', manualMissing: 'Manual Win/Loss লেবেল নেই; নির্ভরযোগ্য হার গণনা করা যায় না এবং P&L থেকে ফল বানানো হয়নি।',
    pf: 'Profit Factor {value}; এটি ইতিবাচক ও নেতিবাচক Net P&L তুলনা করে।', dd: 'ক্রম অনুযায়ী Net P&L-এ Maximum Drawdown {value}।', monthUp: 'Net P&L থাকা {total} মাসের মধ্যে {up}টি ইতিবাচক।', monthDown: '{total} মাসের মধ্যে {down}টি নেতিবাচক।',
    strengthNet: 'রেকর্ড করা খরচ বাদেও Net P&L ইতিবাচক।', strengthPf: 'Profit Factor 1-এর বেশি।', strengthWin: '{count}টি ম্যানুয়ালি লেবেল করা ট্রেডে Win Rate {value}%।', strengthMonths: 'ইতিবাচক মাসের সংখ্যা নেতিবাচক মাসের চেয়ে বেশি।',
    riskNet: 'খরচের পরে Net P&L নেতিবাচক; লোকসানের ট্রেড ও ঝুঁকির আকার পর্যালোচনা করুন।', riskCosts: 'Gross P&L-এর তুলনায় খরচ গুরুত্বপূর্ণ; ব্রোকার ফি ও ট্রেডের ঘনত্ব দেখুন।', riskMissing: 'কিছু রেকর্ডে P&L বা খরচের ফিল্ড নেই।', riskManual: 'ম্যানুয়াল ফলাফল অসম্পূর্ণ বা অনুপস্থিত।', riskDrawdown: 'ক্রমবর্ধমান সিরিজে উল্লেখযোগ্য পতন আছে।', riskSample: 'নমুনা ছোট; অনুপাতগুলো প্রাথমিক হিসেবে বিবেচনা করুন।',
    actionFields: 'প্রতিটি বন্ধ ট্রেডে তারিখ, ধরন, Gross P&L, Net P&L, খরচ এবং Manual Trade Result পূরণ করুন।', actionLosses: 'সবচেয়ে বড় লোকসানের ট্রেডগুলো পর্যালোচনা করুন।', actionCosts: 'ব্রোকারেজ ও অন্যান্য চার্জ ট্রেডের আকার ও ঘনত্বের সঙ্গে তুলনা করুন।', actionReview: 'কৌশল বদলানোর আগে একাধিক সময়কালের ফল তুলনা করুন।', combined: 'Combined রিপোর্টে শুধু Intraday, Swing ও Long-Term হিসেবে শ্রেণিবদ্ধ ট্রেড রয়েছে। অতীতের তুলনা ভবিষ্যৎ ফল নিশ্চিত করে না।'
  },
  pt: {
    noData: 'Não existem operações fechadas deste estilo; não é possível tirar conclusões de desempenho.',
    summaryUp: 'A análise inclui {n} operações fechadas classificadas. O Net P&L é positivo em {net}, após custos registados de {fees}. Gross P&L: {gross}. Descreve apenas o histórico disponível, não é uma previsão.',
    summaryDown: 'A análise inclui {n} operações fechadas classificadas. O Net P&L é negativo em {net}, após custos de {fees}. Gross P&L: {gross}. Reveja seleção, risco e execução; os dados não provam uma causa única.',
    summaryFlat: 'A análise inclui {n} operações. Net P&L: {net}; Gross P&L: {gross}; custos: {fees}. O resultado está próximo do equilíbrio.',
    netUp: 'O Net P&L das operações selecionadas é positivo.', netDown: 'O Net P&L é negativo.', fees: 'Os custos registados totalizam {fees} e reduzem o resultado líquido disponível.', manual: '{classified} de {n} operações têm resultado manual Win/Loss; a taxa usa apenas essas etiquetas.', manualMissing: 'Faltam etiquetas manuais Win/Loss; não é possível calcular uma taxa fiável e não se inferem resultados pelo P&L.',
    pf: 'O Profit Factor é {value}; compara os valores positivos e negativos do Net P&L.', dd: 'O Maximum Drawdown da série Net P&L ordenada é {value}.', monthUp: '{up} de {total} meses com dados foram positivos.', monthDown: '{down} de {total} meses foram negativos.',
    strengthNet: 'O Net P&L permaneceu positivo após os custos registados.', strengthPf: 'O Profit Factor é superior a 1.', strengthWin: 'A taxa manual é {value}% em {count} operações etiquetadas.', strengthMonths: 'Houve mais meses positivos do que negativos.',
    riskNet: 'O Net P&L é negativo após custos; reveja perdas e dimensionamento do risco.', riskCosts: 'Os custos são relevantes face ao Gross P&L; reveja comissões e frequência.', riskMissing: 'Faltam campos de P&L ou custos em alguns registos.', riskManual: 'A classificação manual está incompleta ou ausente.', riskDrawdown: 'A série acumulada mostra uma queda que merece revisão.', riskSample: 'A amostra é pequena; trate os rácios como indicadores preliminares.',
    actionFields: 'Complete data, estilo, Gross P&L, Net P&L, custos e resultado manual em cada operação fechada.', actionLosses: 'Reveja as maiores perdas e compare-as com o risco planeado.', actionCosts: 'Verifique corretagem, taxas e outros custos face ao tamanho e frequência.', actionReview: 'Compare vários períodos antes de alterar uma estratégia.', combined: 'O relatório combinado inclui apenas operações classificadas como Intraday, Swing ou Long-Term. O histórico não garante resultados futuros.'
  },
  ru: {
    noData: 'Для этого стиля нет закрытых сделок, поэтому вывод о результативности сделать нельзя.',
    summaryUp: 'В обзоре учтено {n} классифицированных закрытых сделок. Net P&L положителен: {net} после учтённых расходов {fees}. Gross P&L: {gross}. Это описание истории, а не прогноз.',
    summaryDown: 'В обзоре учтено {n} классифицированных закрытых сделок. Net P&L отрицателен: {net} после расходов {fees}. Gross P&L: {gross}. Проверьте выбор сделок, риск и исполнение; данные не доказывают единственную причину.',
    summaryFlat: 'В обзоре учтено {n} сделок. Net P&L: {net}; Gross P&L: {gross}; расходы: {fees}. Результат близок к нулю.',
    netUp: 'Net P&L выбранных сделок положителен.', netDown: 'Net P&L выбранных сделок отрицателен.', fees: 'Учтённые расходы составляют {fees} и уменьшают итоговый результат.', manual: 'Для {classified} из {n} сделок указан ручной результат Win/Loss; процент рассчитывается только по этим меткам.', manualMissing: 'Ручные метки Win/Loss отсутствуют; надёжно рассчитать процент нельзя, результаты не выводятся из P&L.',
    pf: 'Profit Factor равен {value}; он сопоставляет положительный и отрицательный Net P&L.', dd: 'Maximum Drawdown упорядоченного ряда Net P&L составляет {value}.', monthUp: '{up} из {total} месяцев с данными были положительными.', monthDown: '{down} из {total} месяцев были отрицательными.',
    strengthNet: 'Net P&L остался положительным после учтённых расходов.', strengthPf: 'Profit Factor выше 1.', strengthWin: 'Ручной процент выигрышей — {value}% по {count} отмеченным сделкам.', strengthMonths: 'Положительных месяцев больше, чем отрицательных.',
    riskNet: 'Net P&L отрицателен после расходов; изучите убыточные сделки и размер риска.', riskCosts: 'Расходы существенны относительно Gross P&L; проверьте комиссии и частоту сделок.', riskMissing: 'В некоторых записях отсутствуют поля P&L или расходов.', riskManual: 'Ручная классификация неполная или отсутствует.', riskDrawdown: 'В накопленном ряду видна просадка, требующая проверки.', riskSample: 'Выборка мала; считайте коэффициенты предварительными.',
    actionFields: 'Заполняйте дату, стиль, Gross P&L, Net P&L, расходы и ручной Trade Result для каждой закрытой сделки.', actionLosses: 'Проверьте крупнейшие убытки и сопоставьте их с плановым риском.', actionCosts: 'Проверьте комиссии и сборы с учётом размера и частоты сделок.', actionReview: 'Сравните несколько периодов до изменения стратегии.', combined: 'Сводный отчёт включает только сделки, классифицированные как Intraday, Swing или Long-Term. Историческое сравнение не гарантирует будущих результатов.'
  }
};

function reportCopy() { return REPORT_COPY[state.selectedLanguage] || REPORT_COPY.en; }
function fillTemplate(value, vars) {
  return String(value || '').replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? '—');
}
function generateProfessionalNarratives(grouped) {
  const copy = reportCopy();
  const output = {};
  for (const type of ['intraday', 'swing', 'longTerm', 'combined']) {
    const item = grouped[type];
    const m = item.metrics;
    if (!m.tradeCount) {
      output[type] = { executiveSummary: copy.noData, keyFindings: [], strengths: [], risks: [], actionPlan: [], dataLimitations: [copy.noData], confidence: 'Insufficient data' };
      continue;
    }
    const fmt = value => value === null || value === undefined ? t('unknown') : formatMoney(value);
    const summaryTemplate = m.netTotal === null ? copy.summaryFlat : m.netTotal > 0 ? copy.summaryUp : m.netTotal < 0 ? copy.summaryDown : copy.summaryFlat;
    const findings = [m.netTotal > 0 ? copy.netUp : m.netTotal < 0 ? copy.netDown : copy.summaryFlat, fillTemplate(copy.fees, { fees: fmt(m.feesTotal) })];
    findings.push(m.manualResultCount ? fillTemplate(copy.manual, { classified: m.manualResultCount, n: m.tradeCount }) : copy.manualMissing);
    if (m.profitFactor !== null) findings.push(fillTemplate(copy.pf, { value: m.profitFactor === Infinity ? '∞' : formatNumber(m.profitFactor) }));
    if (m.maxDrawdown !== null) findings.push(fillTemplate(copy.dd, { value: fmt(m.maxDrawdown) }));
    const totalMonths = m.monthly.length;
    const upMonths = m.monthly.filter(x => x.net > 0).length;
    const downMonths = m.monthly.filter(x => x.net < 0).length;
    if (totalMonths) findings.push(upMonths >= downMonths ? fillTemplate(copy.monthUp, { up: upMonths, total: totalMonths }) : fillTemplate(copy.monthDown, { down: downMonths, total: totalMonths }));

    const strengths = [];
    if (m.netTotal > 0) strengths.push(copy.strengthNet);
    if (m.profitFactor > 1) strengths.push(copy.strengthPf);
    if (m.winRate !== null && m.winRate >= 50) strengths.push(fillTemplate(copy.strengthWin, { value: formatNumber(m.winRate), count: m.manualResultCount }));
    if (totalMonths >= 2 && upMonths > downMonths) strengths.push(copy.strengthMonths);

    const risks = [];
    if (m.netTotal < 0) risks.push(copy.riskNet);
    if (m.costRatio !== null && m.costRatio >= 10) risks.push(copy.riskCosts);
    if (m.missingNetCount || m.missingGrossCount || m.missingFeeCount) risks.push(copy.riskMissing);
    if (m.manualResultMissingCount) risks.push(copy.riskManual);
    if (m.maxDrawdown !== null && m.netTotal !== null && m.maxDrawdown > Math.max(Math.abs(m.netTotal) * 0.5, 0)) risks.push(copy.riskDrawdown);
    if (m.tradeCount < 10) risks.push(copy.riskSample);

    const actions = [copy.actionFields];
    if (m.tradeCount === 1) {
      risks.push(state.selectedLanguage === 'ml'
        ? 'ഒരു ട്രേഡ് മാത്രം ഉള്ളതിനാൽ ഇത് വ്യക്തിഗത ട്രേഡ് അവലോകനമാണ്; തന്ത്രത്തിന്റെ വിജയസാധ്യതയോ സ്ഥിരതയോ ഇതിൽ നിന്ന് നിഗമനം ചെയ്യാനാവില്ല.'
        : state.selectedLanguage === 'ar'
          ? 'توجد صفقة واحدة فقط؛ هذا تقييم لحالة واحدة ولا يثبت ربحية الاستراتيجية أو ثباتها.'
          : 'Only one trade is available. Treat this as a single-trade case review, not evidence of strategy profitability or consistency.');
      actions.push(state.selectedLanguage === 'ml'
        ? 'അടുത്ത സമാന ട്രേഡുകളിൽ എൻട്രി, സ്റ്റോപ്പ് ലോസ്, എക്സിറ്റ്, ചാർജുകൾ എന്നിവ രേഖപ്പെടുത്തി കൂടുതൽ സാമ്പിളുകൾ ശേഖരിക്കുക.'
        : state.selectedLanguage === 'ar'
          ? 'سجّل الدخول ووقف الخسارة والخروج والرسوم في صفقات مماثلة لاحقة واجمع عينة أكبر.'
          : 'Record entry, stop-loss, exit and charges on the next comparable trades; collect a larger sample before judging repeatability.');
    } else if (m.tradeCount < 10) {
      risks.push(state.selectedLanguage === 'ml'
        ? 'ട്രേഡ് എണ്ണം കുറവാണ്; പ്രകടന പ്രവണതകൾ ഇപ്പോഴും പ്രാഥമികമായി മാത്രം കാണുക.'
        : 'The trade sample is small; treat performance patterns as preliminary.');
    }
    if (m.netTotal < 0 || (m.largestLoss !== null && Math.abs(m.largestLoss) > Math.abs(m.largestWin || 0))) actions.push(copy.actionLosses);
    if (m.costRatio !== null && m.costRatio >= 5) actions.push(copy.actionCosts);
    actions.push(copy.actionReview);
    const vars = { n: m.tradeCount, net: fmt(m.netTotal), gross: fmt(m.grossTotal), fees: fmt(m.feesTotal) };
    output[type] = {
      executiveSummary: fillTemplate(summaryTemplate, vars),
      keyFindings: findings.map((description, index) => ({ title: index === 0 ? 'Result' : `Finding ${index + 1}`, description })),
      strengths, risks, actionPlan: actions,
      dataLimitations: [m.missingNetCount ? `${m.missingNetCount} records have no Net P&L.` : '', m.missingGrossCount ? `${m.missingGrossCount} records have no Gross P&L.` : '', m.manualResultMissingCount ? `${m.manualResultMissingCount} records have no manual Win/Loss label.` : ''].filter(Boolean),
      confidence: m.tradeCount >= 30 && m.missingNetCount === 0 ? 'Moderate; based on available records' : 'Limited; treat findings as preliminary'
    };
    if (type === 'combined') output[type].dataLimitations.push(copy.combined);
  }
  return output;
}

function formatMoney(value, language = state.selectedLanguage) {
  if (value === null || value === undefined || !Number.isFinite(value)) return t('unknown');
  try { return new Intl.NumberFormat(LANGUAGES[language].locale, { style: 'currency', currency: CURRENCY, maximumFractionDigits: 2 }).format(value); }
  catch (_) { return `₹${value.toFixed(2)}`; }
}
function formatNumber(value, digits = 2) {
  if (value === null || value === undefined || !Number.isFinite(value)) return t('unknown');
  return new Intl.NumberFormat(LANGUAGES[state.selectedLanguage].locale, { maximumFractionDigits: digits }).format(value);
}
function reportStatusText(item) {
  if (!item.metrics.tradeCount) return t('noData');
  return `${formatNumber(item.metrics.tradeCount, 0)} ${t('trades')}`;
}
function renderSyncStatus() {
  const status = $('#syncStatus');
  if (!state.syncInfo) { status.classList.remove('visible'); status.textContent = ''; return; }
  status.classList.add('visible');
  const datasets = state.cloudData?.counts || {};
  const parts = [`${state.syncInfo.total} ${t('trades')} ${t('fetchedFromCloud')}`];
  for (const [label, count] of Object.entries(datasets)) if (count) parts.push(`${label}: ${count}`);
  const warning = state.syncInfo.unclassified ? ` · ${state.syncInfo.unclassified} ${t('unclassified')}` : '';
  status.textContent = parts.join(' · ') + warning;
}
function renderResultsMeta() {
  const all = state.metrics?.combined?.metrics;
  if (!all) return;
  $('#resultsMeta').textContent = `${formatNumber(all.tradeCount, 0)} ${t('trades')} · TradeBook Cloud API`;
  $('#intradayMeta').textContent = reportStatusText(state.metrics.intraday);
  $('#swingMeta').textContent = reportStatusText(state.metrics.swing);
  $('#longMeta').textContent = reportStatusText(state.metrics.longTerm);
  $('#combinedMeta').textContent = reportStatusText(state.metrics.combined);
  document.querySelectorAll('[data-report]').forEach((button) => {
    const key = button.getAttribute('data-report');
    const hasTrades = Boolean(state.metrics[key]?.trades?.length);
    button.disabled = false;
    button.title = hasTrades ? '' : t('noData');
  });
}
function setProgress(percent, activeStep) {
  const circumference = 2 * Math.PI * 68;
  $('#progressCircle').style.strokeDasharray = String(circumference);
  $('#progressCircle').style.strokeDashoffset = String(circumference * (1 - percent / 100));
  $('#progressPercent').textContent = `${percent}%`;
  const steps = ['Data', 'Trades', 'Reports', 'Pdf'];
  steps.forEach((name, index) => {
    const element = $(`#step${name}`);
    element.classList.toggle('done', index < activeStep);
    element.classList.toggle('current', index === activeStep);
  });
}
function humanError(error) {
  const message = String(error?.message || error || 'Unknown error');
  if (/failed to fetch|networkerror|load failed|cors/i.test(message)) return `${t('apiErrorPrefix')}Network/CORS connection failed. Check the Cloudflare Worker and its allowed origin. ${message}`;
  return `${t('apiErrorPrefix')}${message}`;
}

async function runAnalysis() {
  clearError();
  const apiKey = $('#apiKey').value.trim();
  if (!/^tbk_live_[A-Za-z0-9_-]{30,}$/.test(apiKey)) {
    showError(t('errorApi'));
    $('#apiKey').focus();
    return;
  }
  if (!navigator.onLine) { showError('An internet connection is required to fetch TradeBook cloud data.'); return; }
  state.downloaded.clear();
  state.trades = []; state.syncInfo = null; state.cloudData = null;
  $('#analysisButton').disabled = true;
  $('#downloadStatus').textContent = '';
  $('#syncStatus').classList.remove('visible');
  $('#syncStatus').textContent = '';
  showScreen('loading');
  setProgress(3, 0);
  try {
    const cloudData = await fetchTradeBookCloudData(apiKey, (percent, step, dataset) => {
      setProgress(percent, step);
    });
    state.cloudData = cloudData;
    setProgress(38, 1);
    const trades = extractTrades({ trades: cloudData.trades });
    if (!trades.length) throw new Error('TradeBook Cloud API returned records, but the trade fields could not be recognized. Ensure the synced Trades contain trade date, trading style, Gross/Net P&L and charges fields.');
    state.trades = trades;
    state.rawRecordCount = cloudData.trades.length;
    const unclassified = trades.filter(trade => trade.style === 'unknown').length;
    state.syncInfo = { total: trades.length, raw: state.rawRecordCount, unclassified };
    renderSyncStatus();
    const grouped = groupMetrics(trades);
    state.metrics = grouped;
    setProgress(62, 2);
    if (!grouped.combined.trades.length) throw new Error('No trades were classified as Intraday, Swing or Long-Term. Check the Trade Style field in your synced TradeBook records.');
    state.analysisNarratives = generateProfessionalNarratives(grouped);
    state.reports = state.analysisNarratives;
    setProgress(84, 2);
    await document.fonts?.ready;
    setProgress(96, 3);
    renderResultsMeta();
    setProgress(100, 3);
    await new Promise(resolve => setTimeout(resolve, 250));
    showScreen('results');
  } catch (error) {
    showScreen('setup');
    showError(humanError(error));
  } finally {
    $('#analysisButton').disabled = false;
  }
}

function listHtml(items) {
  const values = Array.isArray(items) ? items : [];
  if (!values.length) return `<p>${escapeHtml(PDF_LABELS[state.selectedLanguage]?.noBasis || PDF_LABELS.en.noBasis)}</p>`;
  return `<ul class="pdf-list">${values.map((item) => `<li>${escapeHtml(typeof item === 'string' ? item : `${item.title || ''}${item.description ? ` — ${item.description}` : ''}`)}</li>`).join('')}</ul>`;
}
function kpi(label, value, className = '') {
  return `<div class="pdf-kpi"><span>${escapeHtml(label)}</span><strong class="${className}">${escapeHtml(value)}</strong></div>`;
}
function signClass(value) { return value === null || value === undefined ? '' : value >= 0 ? 'positive' : 'negative'; }
function metricValue(metrics, field, formatter) {
  const value = metrics[field];
  return value === null || value === undefined || (typeof value === 'number' && !Number.isFinite(value)) ? t('unknown') : formatter(value);
}
function periodText(metrics) {
  if (!metrics.dates) return PDF_LABELS[state.selectedLanguage].notProvided;
  return `${metrics.dates.start} — ${metrics.dates.end}`;
}
function comparisonTable() {
  const L = PDF_LABELS[state.selectedLanguage] || PDF_LABELS.en;
  const rows = [
    ['intraday', t('intradayTitle')], ['swing', t('swingTitle')], ['longTerm', t('longTitle')]
  ];
  return `<table class="pdf-table"><thead><tr><th>${escapeHtml(L.style)}</th><th>${escapeHtml(L.trades)}</th><th>${escapeHtml(L.gross)}</th><th>${escapeHtml(L.costs)}</th><th>${escapeHtml(L.net)}</th><th>${escapeHtml(L.winRate)}</th></tr></thead><tbody>${rows.map(([key, name]) => {
    const m = state.metrics[key].metrics;
    return `<tr><td>${escapeHtml(name)}</td><td>${formatNumber(m.tradeCount, 0)}</td><td>${escapeHtml(metricValue(m, 'grossTotal', formatMoney))}</td><td>${escapeHtml(metricValue(m, 'feesTotal', formatMoney))}</td><td>${escapeHtml(metricValue(m, 'netTotal', formatMoney))}</td><td>${m.winRate === null ? escapeHtml(L.notProvided) : `${formatNumber(m.winRate)}%`}</td></tr>`;
  }).join('')}</tbody></table>`;
}
function monthlyTable(metrics) {
  const L = PDF_LABELS[state.selectedLanguage] || PDF_LABELS.en;
  if (!metrics.monthly.length) return `<p>${escapeHtml(L.notProvided)}</p>`;
  return `<table class="pdf-table"><thead><tr><th>${escapeHtml(L.month)}</th><th>${escapeHtml(L.net)}</th></tr></thead><tbody>${metrics.monthly.map((row) => `<tr><td>${escapeHtml(row.month)}</td><td>${escapeHtml(formatMoney(row.net))}</td></tr>`).join('')}</tbody></table>`;
}
function brokerTable(metrics) {
  const L = PDF_LABELS[state.selectedLanguage] || PDF_LABELS.en;
  if (!metrics.brokers.length) return `<p>${escapeHtml(L.notProvided)}</p>`;
  return `<table class="pdf-table"><thead><tr><th>${escapeHtml(L.broker)}</th><th>${escapeHtml(L.trades)}</th><th>${escapeHtml(L.costs)}</th><th>${escapeHtml(L.net)}</th></tr></thead><tbody>${metrics.brokers.map((row) => `<tr><td>${escapeHtml(row.broker)}</td><td>${row.trades}</td><td>${escapeHtml(formatMoney(row.charges))}</td><td>${row.netCount ? escapeHtml(formatMoney(row.net)) : escapeHtml(L.notProvided)}</td></tr>`).join('')}</tbody></table>`;
}
function makeReportHtml(type) {
  const L = PDF_LABELS[state.selectedLanguage] || PDF_LABELS.en;
  const metrics = state.metrics[type].metrics;
  const narrative = state.reports?.[type] || {};
  const isCombined = type === 'combined';
  const title = type === 'intraday' ? t('intradayTitle') : type === 'swing' ? t('swingTitle') : type === 'longTerm' ? t('longTitle') : t('combinedTitle');
  const language = LANGUAGES[state.selectedLanguage];
  const dateLabel = new Intl.DateTimeFormat(language.locale, { dateStyle: 'long', timeZone: 'Asia/Kolkata' }).format(new Date());
  const hasData = metrics.tradeCount > 0;
  const countKpis = [
    kpi(L.trades, formatNumber(metrics.tradeCount, 0)),
    kpi(L.gross, metricValue(metrics, 'grossTotal', formatMoney), signClass(metrics.grossTotal)),
    kpi(L.net, metricValue(metrics, 'netTotal', formatMoney), signClass(metrics.netTotal)),
    kpi(L.costs, metricValue(metrics, 'feesTotal', formatMoney)),
    kpi(L.winRate, metrics.winRate === null ? L.notProvided : `${formatNumber(metrics.winRate)}%`),
    kpi(L.pf, metrics.profitFactor === null ? L.notProvided : metrics.profitFactor === Infinity ? '∞' : formatNumber(metrics.profitFactor))
  ].join('');
  const additional = [
    [L.avgTrade, metricValue(metrics, 'averageNet', formatMoney)],
    [L.avgWin, metricValue(metrics, 'averageWin', formatMoney)],
    [L.avgLoss, metricValue(metrics, 'averageLoss', formatMoney)],
    [L.largestWin, metricValue(metrics, 'largestWin', formatMoney)],
    [L.largestLoss, metricValue(metrics, 'largestLoss', formatMoney)],
    [L.drawdown, metricValue(metrics, 'maxDrawdown', formatMoney)],
    [L.costRatio, metrics.costRatio === null ? L.notProvided : `${formatNumber(metrics.costRatio)}%`]
  ];
  const dataQuality = [
    `${L.incomplete}: ${formatNumber(metrics.missingNetCount, 0)} (${L.net}), ${formatNumber(metrics.missingGrossCount, 0)} (${L.gross}), ${formatNumber(metrics.missingFeeCount, 0)} (${L.costs}).`,
    metrics.manualResultCount ? `${L.outcome}: ${formatNumber(metrics.manualResultCount, 0)} records contain manual outcomes; win rate uses only those records.` : L.noWinRate,
    metrics.derivedNetCount ? `${metrics.derivedNetCount} Net P&L values were derived from Gross P&L less recorded charges.` : '',
    metrics.derivedFeesCount ? `${metrics.derivedFeesCount} cost values were derived from Gross P&L less Net P&L.` : '',
    metrics.maxDrawdown !== null ? L.drawdownNote : ''
  ].filter(Boolean);
  const summaryText = narrative.executiveSummary || (hasData ? L.noBasis : L.noData);
  const html = `<article class="pdf-report" dir="${language.dir}">
    <div class="pdf-cover">
      <div class="pdf-brand">TRADE BOOK ANALYSIS</div>
      <h1>${escapeHtml(title)}</h1>
      <p class="pdf-subtitle">${escapeHtml(L.report)}</p>
      <div class="pdf-date">${escapeHtml(L.date)}: ${escapeHtml(dateLabel)}<br>${escapeHtml(L.period)}: ${escapeHtml(periodText(metrics))}</div>
      <div class="pdf-kpis">${countKpis}</div>
    </div>
    ${!hasData ? `<section class="pdf-section"><h2>${escapeHtml(L.overview)}</h2><div class="pdf-callout">${escapeHtml(L.noData)}</div></section>` : ''}
    <section class="pdf-section"><h2>${escapeHtml(L.overview)}</h2><p>${escapeHtml(summaryText)}</p></section>
    ${isCombined ? `<section class="pdf-section"><h2>${escapeHtml(L.comparison)}</h2>${comparisonTable()}</section>` : ''}
    <section class="pdf-section"><h2>${escapeHtml(L.metrics)}</h2><table class="pdf-table"><tbody>${additional.map(([label, value]) => `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`).join('')}</tbody></table></section>
    <section class="pdf-section"><h2>${escapeHtml(L.findings)}</h2>${listHtml(narrative.keyFindings)}</section>
    <section class="pdf-section"><h2>${escapeHtml(L.strengths)}</h2>${listHtml(narrative.strengths)}</section>
    <section class="pdf-section"><h2>${escapeHtml(L.risks)}</h2>${listHtml(narrative.risks)}</section>
    <div class="pdf-page-break"></div>
    <section class="pdf-section"><h2>${escapeHtml(L.action)}</h2>${listHtml(narrative.actionPlan)}</section>
    ${isCombined ? '' : `<section class="pdf-section"><h2>${escapeHtml(L.month)}</h2>${monthlyTable(metrics)}</section>`}
    <section class="pdf-section"><h2>${escapeHtml(L.broker)}</h2>${brokerTable(metrics)}</section>
    <section class="pdf-section"><h2>${escapeHtml(L.quality)}</h2>${listHtml([...dataQuality, ...(narrative.dataLimitations || [])])}<div class="pdf-callout">${escapeHtml(L.method)}</div></section>
    <section class="pdf-section"><h2>${escapeHtml(L.limitation)}</h2><p>${escapeHtml(L.disclaimer)}</p></section>
    <div class="pdf-note">${escapeHtml(L.generated)} · ${escapeHtml(L.report)}</div>
    <div class="pdf-footer">TRADE BOOK ANALYSIS · PRIVATE PERFORMANCE REPORT</div>
  </article>`;
  return html;
}
async function downloadPdf(type, button) {
  if (!state.reports || !state.metrics) { showError(t('noReport')); return; }
  if (!window.html2pdf) { $('#downloadStatus').textContent = t('errorPdf'); return; }
  if (button) { button.disabled = true; button.textContent = 'Preparing…'; }
  $('#downloadStatus').textContent = t('working');
  const stage = $('#pdfStage');
  stage.innerHTML = makeReportHtml(type);
  try {
    await document.fonts?.ready;
    const languageName = LANGUAGES[state.selectedLanguage].name.replace(/[^a-z0-9]/gi, '-');
    const fileName = `Trade-Book-Analysis-${type}-${languageName}.pdf`;
    const pdfWorker = window.html2pdf().set({
      margin: [10, 10, 12, 10],
      filename: fileName,
      image: { type: 'jpeg', quality: 0.96 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        letterRendering: true,
        logging: false,
        windowWidth: 900,
        scrollX: 0,
        scrollY: 0,
        onclone: (clonedDocument) => {
          // html2canvas must render the report at the viewport origin.
          // The live stage remains off-screen; only the temporary clone is repositioned.
          const clonedStage = clonedDocument.getElementById('pdfStage');
          if (clonedStage) {
            Object.assign(clonedStage.style, {
              position: 'fixed',
              left: '0px',
              top: '0px',
              right: 'auto',
              bottom: 'auto',
              width: '680px',
              maxWidth: '680px',
              margin: '0',
              transform: 'none',
              zIndex: '2147483647',
              visibility: 'visible',
              display: 'block'
            });
          }
        }
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait', compress: true },
      pagebreak: { mode: ['css', 'legacy'], avoid: ['.pdf-kpi', '.pdf-callout', '.pdf-table tr'] }
    }).from(stage.firstElementChild);

    const nativeDownloads = window.TradeBookNativeDownloads;
    if (nativeDownloads && typeof nativeDownloads.saveDataUrl === 'function') {
      const pdf = await pdfWorker.toPdf().get('pdf');
      const dataUrl = pdf.output('datauristring');
      if (typeof dataUrl !== 'string' || !dataUrl.toLowerCase().startsWith('data:application/pdf')) {
        throw new Error('The PDF could not be prepared for Android Downloads.');
      }
      nativeDownloads.saveDataUrl(dataUrl, fileName);
    } else {
      await pdfWorker.save();
    }

    state.downloaded.add(type);
    $('#downloadStatus').textContent = t('downloadDone', { name: fileName });
  } catch (error) {
    $('#downloadStatus').textContent = `${t('errorPdf')} ${String(error?.message || '')}`;
  } finally {
    stage.innerHTML = '';
    if (button) { button.disabled = false; button.textContent = t('downloadPdf'); }
  }
}
function resetApp() {
  state.trades = []; state.rawRecordCount = 0; state.reports = null; state.metrics = null; state.analysisNarratives = null;
  state.syncInfo = null; state.cloudData = null; state.downloaded.clear();
  $('#apiKey').value = '';
  $('#syncStatus').classList.remove('visible'); $('#syncStatus').textContent = ''; $('#downloadStatus').textContent = '';
  clearError();
  document.querySelectorAll('[data-report]').forEach((button) => { button.disabled = false; button.textContent = t('downloadPdf'); });
  setProgress(0, 0);
  showScreen('setup');
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
}

$('#languageSelect').addEventListener('change', updateLanguage);
$('#toggleKey').addEventListener('click', () => {
  const input = $('#apiKey');
  const showing = input.type === 'text';
  input.type = showing ? 'password' : 'text';
  $('#toggleKey').textContent = showing ? 'Show' : 'Hide';
  $('#toggleKey').setAttribute('aria-label', showing ? 'Show API key' : 'Hide API key');
});
$('#analysisButton').addEventListener('click', runAnalysis);
document.querySelectorAll('[data-report]').forEach((button) => {
  button.addEventListener('click', () => downloadPdf(button.getAttribute('data-report'), button));
});
$('#okButton').addEventListener('click', () => {
  resetApp();
});

updateLanguage();
