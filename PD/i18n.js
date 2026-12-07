/* LSPD Portal — language (AR/EN) + theme (day/night) switcher */
(function () {
  "use strict";
  var DICT = {
"LSPD Portal | بوابة شرطة لوس سانتوس": "LSPD Portal | Los Santos Police Portal",
"اضغط على الصورة للدخول": "Click the logo to enter",
"اعداد ABU D7IM": "Prepared by ABU D7IM",
"تسجيل الدخول للبوابة": "Portal Sign-in",
"أدخل اسم المستخدم وكلمة المرور للدخول كعضو أو كإدارة": "Enter your username and password to sign in as a member or admin",
"اسم المستخدم (Username)": "Username",
"كلمة المرور (Password)": "Password",
"دخول للموقع": "Enter site",
"الرئيسية": "Home",
"العساكر": "Officers",
"التقييم": "Evals",
"التحضير": "Attendance",
"السلم": "Ladder",
"الترقية": "Promo",
"الإدارة": "Admin",
"خروج": "Logout",
"قسم شؤون العساكر": "Officers Affairs Dept.",
"الدخولية": "Entrance",
"ملفات العساكر": "Officer Files",
"الإدارة والتقارير": "Admin & Reports",
"تقييم العساكر": "Officer Evaluations",
"تحضير العساكر": "Officer Attendance",
"السلم الإداري": "Chain of Command",
"متطلبات الترقية": "Promotion Requirements",
"بوابة شؤون العساكر": "Officers Affairs Portal",
"وضع العرض للأعضاء": "Member view mode",
"عضو": "Member",
"أهلاً بكم في بوابة شرطة لوس سانتوس — اختر اسم العسكري من القائمة لاستعراض ملفه الخاص، أو انتقل إلى قسم تقييم العساكر.": "Welcome to the Los Santos Police portal — pick an officer from the list to view their file, or go to the evaluations section.",
"استعراض ملفات العساكر": "Browse officer files",
"في الخدمة / مهمة": "On duty / Mission",
"إجمالي التقييمات": "Total evaluations",
"جلسات التحضير": "Attendance sessions",
"عسكري الشهر": "Officer of the Month",
"الأفراد المسجلون في البوابة": "Officers registered in the portal",
"الكل": "All",
"في الخدمة": "On duty",
"مهمة ميدانية": "Field mission",
"خارج الخدمة / إجازة": "Off duty / Leave",
"ملف العسكري": "Officer file",
"ترقية للرتبة التالية": "Promote to next rank",
"طباعة الملف": "Print file",
"تقييم هذا العسكري": "Evaluate this officer",
"مؤهل للترقية": "Eligible for promotion",
"متوسط التقييم": "Average rating",
"لا توجد تقييمات بعد": "No evaluations yet",
"بيانات ومكان العسكري": "Officer details & space",
"محفوظ تلقائياً": "Auto-saved",
"الاسم": "Name",
"الرقم الوظيفي (Badge)": "Badge number",
"الرتبة": "Rank",
"الحالة": "Status",
"خارج الخدمة": "Off duty",
"إجازة": "Leave",
"القسم / الوحدة": "Department / Unit",
"ساعات إضافية (تعديل مباشر)": "Extra hours (direct edit)",
"سجل العسكري وملاحظات خاصة": "Officer record & private notes",
"حفظ بيانات العسكري": "Save officer data",
"سجل التقييمات الخاصة به": "Evaluation history",
"+ إضافة تقييم": "+ Add evaluation",
"سجل الأوسمة والمكافآت والتنبيهات": "Commendations, rewards & warnings",
"وسام / تكريم": "Commendation / Honor",
"تنبيه / إنذار إداري": "Warning / Admin notice",
"إضافة للسجل": "Add to record",
"نسخ تقرير لديسكورد": "Copy Discord report",
"حفظ نسخة": "Save backup",
"استعادة": "Restore",
"إعادة ضبط البيانات": "Reset data",
"نموذج تقييم عسكري جديد": "New officer evaluation form",
"تقييم دوري": "Periodic evaluation",
"اختر العسكري": "Select officer",
"اسم المُقيِّم": "Evaluator name",
"سجل العسكري المختار:": "Selected officer record:",
"التصنيف العام": "Overall classification",
"أداء متميز": "Outstanding",
"أداء قياسي": "Standard",
"يحتاج تطوير": "Needs improvement",
"تنبيه انضباطي": "Disciplinary warning",
"عداد الساعات المضافة (ساعة)": "Added hours counter (hours)",
"المعدل المحسوب لهذا التقييم:": "Calculated score for this evaluation:",
"ملاحظات التقييم والتوصيات": "Evaluation notes & recommendations",
"اعتماد وحفظ التقييم": "Approve & save evaluation",
"سجل جميع التقييمات": "All evaluations log",
"كل العساكر": "All officers",
"عسكري الشهر": "Officer of the Month",
"تكريم التميز": "Excellence award",
"اختيار عسكري الشهر": "Choose Officer of the Month",
"الشهر / الفترة": "Month / Period",
"سبب التكريم": "Reason for award",
"اعتماد عسكري الشهر": "Confirm Officer of the Month",
"اختيار أفضل عسكري (التقييم + الساعات)": "Pick best officer (rating + hours)",
"تُحسب نقاط أفضل عسكري من التقييم + الساعات الميدانية": "Best officer points = rating + field hours",
"ملخص الساعات والحضور وترتيب أفضل عسكري": "Hours, attendance & best-officer ranking summary",
"فتح قسم التحضير ←": "Open attendance section ←",
"الرقم": "No.",
"اسم العسكري": "Officer name",
"الساعات": "Hours",
"كم مرة حضر": "Times present",
"كم مرة لم يحضر": "Times absent",
"بعذر": "Excused",
"نسبة الحضور": "Attendance rate",
"نقاط أفضل عسكري": "Best officer points",
"الانتقال إلى التقييم": "Go to evaluation",
"تسجيل تحضير جديد": "Record new attendance",
"التاريخ": "Date",
"النوبة / الدوام": "Shift",
"نوبة صباحية": "Morning shift",
"نوبة مسائية": "Evening shift",
"نوبة ليلية": "Night shift",
"تجمع / تدريب": "Meetup / Training",
"دورية عامة": "General patrol",
"المسؤول عن التحضير": "Attendance supervisor",
"تحديد الكل حاضر": "Mark all present",
"تحديد الكل لم يحضر": "Mark all absent",
"مسح": "Clear",
"اعتماد وحفظ التحضير": "Approve & save attendance",
"سجل جلسات التحضير": "Attendance sessions log",
"إحصائيات الحضور النهائية (كم مرة حضر وكم مرة لا)": "Final attendance stats (times present / absent)",
"بعذر (وآخر عذر)": "Excused (last excuse)",
"تسجيل سريع": "Quick log",
"السلم الإداري الخاص بالسكواد": "Squad chain of command",
"استعادة السلم الافتراضي": "Restore default ladder",
"القيادة والتسلسل الإداري (من الأعلى للأدنى)": "Command & hierarchy (top to bottom)",
"إضافة أو تعديل منصب إداري": "Add or edit a position",
"إدارة السلم": "Ladder management",
"المنصب / الرتبة الإدارية": "Position / Admin rank",
"المستوى": "Level",
"القيادة العليا (High Command)": "High Command",
"قيادة السكواد (Echo Leadership)": "Echo Leadership",
"إدارة السكواد (Echo Management)": "Echo Management",
"إضافة إلى السلم الإداري": "Add to chain of command",
"حفظ جميع الخانات": "Save all fields",
"جدول متطلبات الترقية (خانات تعبئة لكل عسكري)": "Promotion requirements table (fill-in per officer)",
"جاهز للترقية": "Ready for promotion",
"قيد الإكمال": "In progress",
"الرتبة الحالية": "Current rank",
"الترقية إلى": "Promote to",
"الساعات المطلوبة": "Required hours",
"الونقات": "Wings",
"المهام / التقارير": "Tasks / Reports",
"ملاحظات": "Notes",
"الحالة والإجراء": "Status & action",
"إدارة وتعديل الرتب داخل الموقع": "Manage & edit ranks on site",
"استعادة الرتب الافتراضية": "Restore default ranks",
"+ إضافة رتبة": "+ Add rank",
"لوحة الإدارة وإدارة الحسابات": "Admin panel & accounts",
"التقييمات والساعات": "Evaluations & hours",
"التحضير": "Attendance",
"متطلبات الترقية والرتب": "Promotion requirements & ranks",
"السلم الإداري": "Chain of command",
"إنشاء حساب جديد (إدارة أو عضو)": "Create new account (admin or member)",
"إدارة الحسابات": "Accounts management",
"الصلاحية": "Permission",
"عضو (عرض البيانات فقط)": "Member (view only)",
"إدارة (تعديل كامل + إدارة الحسابات)": "Admin (full edit + accounts)",
"وصف / اسم الشخص (اختياري)": "Description / person name (optional)",
"+ إنشاء الحساب وحفظه": "+ Create & save account",
"الحسابات المسجلة": "Registered accounts",
"تسجيل دخول قسم الإدارة": "Admin section sign-in",
"إغلاق": "Close",
"اسم المستخدم الإداري": "Admin username",
"كلمة المرور": "Password",
"دخول قسم الإدارة": "Enter admin section",
"شاشة الدخول Echo": "Echo entry screen",
"اضغط على الصورة للدخول إلى الصفحة الرئيسية": "Click the image to enter the home page",
"تسجيل الدخول": "Sign in",
"التنقل الرئيسي": "Main navigation",
"القائمة الجانبية": "Side menu",
"بحث سريع (Ctrl + K)": "Quick search (Ctrl + K)",
"ابحث عن اسم عسكري...": "Search officer name...",
"ابحث عن اسم عسكري": "Search officer name",
"ترقية العسكري للرتبة التالية": "Promote officer to next rank",
"طباعة أو حفظ الملف PDF": "Print or save file as PDF",
"مثال: الدوريات الأمنية، المباحث، العمليات الخاصة...": "e.g. Patrol, Detectives, Special Ops...",
"اكتب هنا مهام العسكري، إنجازاته، أو أي ملاحظات خاصة به...": "Write the officer's duties, achievements or any private notes...",
"نوع السجل": "Record type",
"اكتب سبب التكريم أو التنبيه...": "Write the reason for the honor or warning...",
"نسخ تقرير منسق جاهز للنشر في ديسكورد": "Copy a formatted report ready for Discord",
"تنزيل نسخة احتياطية من كل البيانات": "Download a backup of all data",
"استعادة نسخة محفوظة": "Restore a saved backup",
"استعادة البيانات الافتراضية": "Restore default data",
"مثال: قائد القطاع": "e.g. Sector Commander",
"أدخل تفاصيل الأداء الميداني، نقاط القوة، أو الملاحظات...": "Enter field performance details, strengths, or notes...",
"تصفية حسب العسكري": "Filter by officer",
"مثال: ديسمبر 2026": "e.g. December 2026",
"مثال: أعلى التزام وانضباط في الدوريات الميدانية": "e.g. Highest commitment and discipline on patrols",
"مثال: قائد النوبة": "e.g. Shift Leader",
"ابحث عن عسكري للتحضير...": "Search officer for attendance...",
"ابحث عن عسكري للتحضير": "Search officer for attendance",
"تصفية بالاسم...": "Filter by name...",
"تصفية جدول الحضور بالاسم": "Filter attendance table by name",
"استعادة السلم الإداري الافتراضي": "Restore default chain of command",
"ابحث عن اسم عسكري في متطلبات الترقية": "Search officer name in promotion requirements",
"تصفية حسب الجاهزية": "Filter by readiness",
"اكتب اسم رتبة جديدة بالإنجليزية (مثال: Corporal)...": "Type a new rank name in English (e.g. Corporal)...",
"مثال: حساب سعد هزاع": "e.g. Saad Hazza's account",
"البحث السريع": "Quick search",
"ابحث عن اسم عسكري أو قسم...": "Search officer name or department...",
"دخول الإدارة": "Admin sign-in",
"الانضباط والالتزام": "Discipline & commitment",
"التعامل الميداني والاحترافية": "Field conduct & professionalism",
"سرعة الاستجابة والبلاغات": "Response speed & calls",
"العمل الجماعي والتواصل": "Teamwork & communication",
"جودة التقارير والأدلة": "Report & evidence quality",
"الدوريات الأمنية": "Patrol units",
"القيادة العليا": "High Command",
"انضباط عالٍ ومتابعة ممتازة للبلاغات الميدانية.": "High discipline and excellent follow-up of field calls.",
"مشرف النوبة": "Shift Supervisor",
"سرعة استجابة مميزة وتنسيق رائع مع الدوريات.": "Outstanding response speed and great coordination with patrols.",
"ديسمبر 2026": "December 2026",
"أعلى مستوى انضباط والتزام في المهام الميدانية.": "Top discipline and commitment in field tasks.",
"حساب الإدارة": "Admin account",
"حساب عضو": "Member account",
"إدارة": "Admin",
"صلاحية الإدارة الكاملة (تعديل وإدارة الحسابات)": "Full admin access (edit and manage accounts)",
"وضع الأعضاء (عرض البيانات فقط بدون تعديل)": "Member mode (view only, no editing)",
"اسم المستخدم أو كلمة المرور غير صحيحة.": "Incorrect username or password.",
"تنبيه إداري": "Admin warning",
"تم حذف السجل.": "Record deleted.",
"للعرض فقط": "View only",
"تم حذف التقييم.": "Evaluation deleted.",
"بدون تقييم": "No rating",
"المعادلة: (متوسط التقييم × 10) + إجمالي الساعات": "Formula: (average rating × 10) + total hours",
"المركز الأول": "1st place",
"المركز الثاني": "2nd place",
"المركز الثالث": "3rd place",
"بدون سبب مكتوب": "No reason written",
"تم حذف سجل التحضير.": "Attendance record deleted.",
"تعديل مباشر": "Direct edit",
"نقل للأعلى": "Move up",
"نقل للأسفل": "Move down",
"تم حذف المنصب من السلم الإداري.": "Position removed from chain of command.",
"مثال: 10 ساعات": "e.g. 10 hours",
"اكتب الونقات...": "Type stops...",
"مثال: 5 تقارير": "e.g. 5 reports",
"ملاحظة...": "Note...",
"اختر رتبة جديدة للترقية أولاً.": "Select a new rank for promotion first.",
"تعديل اسم الرتبة": "Edit rank name",
"أعلى": "Up",
"أسفل": "Down",
"يجب بقاء رتبة واحدة على الأقل.": "At least one rank must remain.",
"تم حذف الرتبة.": "Rank deleted.",
"كلمة المرور لا يمكن أن تكون فارغة.": "Password cannot be empty.",
"يجب بقاء حساب إدارة واحد على الأقل.": "At least one admin account must remain.",
"الشهر الحالي": "Current month",
"لا توجد تقييمات أو ساعات مسجلة للاختيار التلقائي بعد.": "No evaluations or hours recorded yet for auto-selection.",
"حدد حالة الحضور أو الغياب أو العذر لعسكري واحد على الأقل.": "Set present/absent/excused for at least one officer.",
"تم اعتماد وحفظ جلسة التحضير بنجاح": "Attendance session approved and saved successfully",
"تمت إعادة ضبط البيانات الافتراضية.": "Default data restored.",
"تمت إضافة السجل لملف العسكري.": "Entry added to the officer's file.",
"تم نسخ التقرير بصيغة ديسكورد جاهز للصق!": "Discord-formatted report copied, ready to paste!",
"تم تنزيل النسخة الاحتياطية بنجاح.": "Backup downloaded successfully.",
"ملف النسخة الاحتياطية غير صالح.": "Invalid backup file.",
"تمت استعادة النسخة الاحتياطية بنجاح!": "Backup restored successfully!",
"تعذر قراءة ملف النسخة الاحتياطية.": "Could not read the backup file.",
"تمت استعادة السلم الإداري الافتراضي.": "Default chain of command restored.",
"تم حفظ جميع خانات متطلبات الترقية بنجاح.": "All promotion requirement fields saved successfully.",
"هذه الرتبة موجودة بالفعل.": "This rank already exists.",
"تمت استعادة الرتب الافتراضية.": "Default ranks restored.",
"بيانات الدخول ليست لحساب إدارة أو كلمة المرور غير صحيحة.": "These credentials are not an admin account, or the password is wrong.",
"اسم المستخدم هذا موجود بالفعل.": "This username already exists.",
"Welcome — الصفحة الرئيسية": "Welcome — Home",
"قسم الدخولية": "Entrance section",
"تقييم العساكر + عداد الساعات": "Officer evaluations + hours counter",
"قسم التقييم": "Evaluation section",
"الحضور والغياب": "Attendance & absence",
"القيادة والتسلسل": "Command & hierarchy",
"خانات متطلبات كل عسكري": "Requirement fields per officer",
"الإدارة — الحسابات والصلاحيات": "Admin — accounts & permissions",
"قسم الإدارة": "Admin section",
"لا يوجد اسم مطابق": "No matching name",
"لا يوجد عساكر بهذه الحالة حالياً.": "No officers with this status currently.",
"لا توجد أوسمة أو تنبيهات مسجلة لهذا العسكري بعد.": "No commendations or warnings recorded for this officer yet.",
"مسجل في ملف العسكري": "Recorded in officer file",
"حذف": "Delete",
"لا توجد تقييمات مسجلة لهذا العسكري حتى الآن.": "No evaluations recorded for this officer yet.",
"لم يتم تحديد عسكري الشهر بعد.": "Officer of the Month not selected yet.",
"عرض ملفه ←": "View file ←",
"+ حضر": "+ Present",
"+ لم يحضر": "+ Absent",
"+ عذر": "+ Excuse",
"فتح المكان ←": "Open slot ←",
"حاضر": "Present",
"لم يحضر": "Absent",
"عذر": "Excuse",
"لم يتم تسجيل أي جلسة تحضير بعد.": "No attendance session recorded yet.",
"لا توجد تقييمات مطابقة للعرض حالياً.": "No evaluations match the current view.",
"لا توجد مناصب في السلم الإداري حالياً.": "No positions in the chain of command currently.",
"فتح الملف": "Open file",
"لا توجد نتائج مطابقة": "No matching results",
"ترقية": "Promote",
"حفظ": "Save",
"لا توجد حسابات مسجلة.": "No accounts registered.",
"عضو (عرض فقط)": "Member (view only)",
"إدارة (تحكم كامل)": "Admin (full control)"
};

  var AR = /[\u0600-\u06FF]/;
  var ROLE = { "إدارة": "Admin", "عضو": "Member" };
  // Patterns for strings with interpolated values. $n = captured group, translated recursively when wrapped in {n}
  var PATTERNS = [
    [/^([\d.]+) نقطة$/, "$1 pts"],
    [/^([\d.]+) ساعة \(([\d.]+) نقطة\)$/, "$1 h ($2 pts)"],
    [/^غاب: (\d+)$/, "Absent: $1"],
    [/^عذر: (\d+)$/, "Excused: $1"],
    [/^عدد التقييمات: (\d+)$/, "Evaluations: $1"],
    [/^انضباط (\d+)$/, "Discipline $1"],
    [/^ميداني (\d+)$/, "Field $1"],
    [/^استجابة (\d+)$/, "Response $1"],
    [/^حضر (\d+)$/, "Present $1"],
    [/^لم يحضر (\d+)$/, "Absent $1"],
    [/^بعذر (\d+)$/, "Excused $1"],
    [/^(\d+) عسكري$/, "$1 officers"],
    [/^(\d+) جلسة$/, "$1 sessions"],
    [/^(\d+) حساب$/, "$1 accounts"],
    [/^ملف #(\d+)$/, "File #$1"],
    [/^مكان #(\d+)$/, "Slot #$1"],
    [/^تقييم ([\d.]+)\/5$/, "Rating $1/5"],
    [/^تقييم 0$/, "Rating 0"],
    [/^(\d+) من 5$/, "$1 of 5"],
    [/^أوسمة: (\d+)$/, "Commendations: $1"],
    [/^تنبيهات: (\d+)$/, "Warnings: $1"],
    [/^حضر: (\d+) • لم يحضر: (\d+) • بعذر: (\d+)$/, "Present: $1 • Absent: $2 • Excused: $3"],
    [/^حضر: (\d+) • لم يحضر: (\d+)$/, "Present: $1 • Absent: $2"],
    [/^حضر: (\d+)$/, "Present: $1"],
    [/^لم يحضر: (\d+)$/, "Absent: $1"],
    [/^بعذر: (\d+)$/, "Excused: $1"],
    [/^(\d+) حاضر • (\d+) لم يحضر • (\d+) عذر$/, "$1 present • $2 absent • $3 excused"],
    [/^الساعات: (.+) ساعة$/, "Hours: $1 h"],
    [/^(.+) ساعة$/, "$1 h"],
    [/^(\+?[\d.]+) س$/, "$1 h"],
    [/^([\d.]+) ساعة$/, "$1 h"],
    [/^بناءً على (\d+) تقييم$/, "Based on $1 evaluations"],
    [/^ترقية إلى: (.+)$/, "Promote to: $1"],
    [/^تقييم بواسطة: (.+)$/, "Evaluated by: $1"],
    [/^المُقيِّم: (.+?) • (.+)$/, "Evaluator: $1 • $2"],
    [/^آخر عذر: (.+)$/, "Last excuse: $1"],
    [/^الأعذار: (.+)$/, "Excuses: $1"],
    [/^تسجيل سريع \((.*)\)$/, "Quick log ($1)"],
    [/^سجل وملاحظات العسكري (.+) — يمكنك تعديل هذه المساحة وحفظها\.$/, "Record and notes for $1 — you can edit and save this space."],
    [/^المتصدر حالياً لأفضل عسكري: (.+?) — (.+?) \+ (.+?) = (.+?) نقطة$/, "Current best-officer leader: $1 — {2} + {3} = $4 pts"],
    [/^(.+) ساعة = (.+) نقطة$/, "$1 h = $2 pts"],
    [/^أهلاً بك (.+) \((إدارة|عضو)\)$/, "Welcome $1 ({2})"],
    [/^تم تسجيل حضور لـ (.+)$/, "Attendance recorded for $1"],
    [/^تم تسجيل عذر لـ (.+)$/, "Excuse recorded for $1"],
    [/^تم تسجيل عدم حضور لـ (.+)$/, "Absence recorded for $1"],
    [/^تم تعديل رتبة (.+) إلى (.+)$/, "$1's rank changed to $2"],
    [/^ترقية (?:من|مستحقة من) \((.+)\) إلى \((.+)\)\.$/, "Promotion from ($1) to ($2)."],
    [/^تمت ترقية (.+) إلى (.+)!$/, "$1 was promoted to $2!"],
    [/^تم تعديل الرتبة إلى (.+)$/, "Rank changed to $1"],
    [/^تم تحديث حساب (.+) بنجاح\.$/, "Account $1 updated successfully."],
    [/^تم حذف الحساب (.+)\.$/, "Account $1 deleted."],
    [/^تم حفظ ملف (.+) بنجاح$/, "$1's file saved successfully"],
    [/^تم اعتماد تقييم (.+) وإضافة (.+) ساعة بنجاح$/, "Evaluation for $1 approved and $2 h added"],
    [/^تم اعتماد تقييم (.+) بنجاح$/, "Evaluation for $1 approved"],
    [/^تم اعتماد (.+) كعسكري الشهر$/, "$1 confirmed as Officer of the Month"],
    [/^تم اختيار (.+) تلقائياً كأفضل عسكري$/, "$1 auto-selected as best officer"],
    [/^أفضل عسكري \((.+)\)\.$/, "Best officer ($1)."],
    [/^تمت إضافة (.+) إلى السلم الإداري\.$/, "$1 added to the chain of command."],
    [/^تمت إضافة رتبة (.+)$/, "Rank $1 added"],
    [/^تم دخول قسم الإدارة \((.+)\)$/, "Admin section entered ($1)"],
    [/^تم إنشاء حساب (.+) بنجاح\.$/, "Account $1 created successfully."]
  ];

  var lang = "ar", theme = "dark";
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
                set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var origText = new WeakMap();   // text node -> original Arabic
  var origAttr = new WeakMap();   // element -> {attr: original}
  var ATTRS = ["placeholder", "title", "aria-label", "alt"];
  var observer = null;

  function tr(s) {
    var t = s.trim();
    if (!t || !AR.test(t)) return s;
    var lead = s.slice(0, s.indexOf(t)), trail = s.slice(s.indexOf(t) + t.length);
    var out = lookup(t);
    return out === null ? s : lead + out + trail;
  }
  function lookup(t) {
    if (Object.prototype.hasOwnProperty.call(DICT, t)) return DICT[t];
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = t.match(PATTERNS[i][0]);
      if (!m) continue;
      return PATTERNS[i][1].replace(/\$(\d)/g, function (_, n) { return AR.test(m[+n]) ? tr(m[+n]) : m[+n]; })
        .replace(/\{(\d)\}/g, function (_, n) {
          var v = m[+n]; return ROLE[v] || tr(v);
        });
    }
    if (t.indexOf(" • ") > -1) {
      var parts = t.split(" • "), changed = false;
      var out = parts.map(function (p) { var r = AR.test(p) ? tr(p) : p; if (r !== p) changed = true; return r; });
      if (changed) return out.join(" • ");
    }
    var sp = t.match(/^(.+?) \((.+)\)$/);
    if (sp && AR.test(t)) { var a = tr(sp[1]), b2 = tr(sp[2]); if (a !== sp[1] || b2 !== sp[2]) return a + " (" + b2 + ")"; }
    return null;
  }

  function skip(el) { return el.closest && el.closest("[data-no-i18n],script,style"); }

  function processNode(root) {
    if (root.nodeType === 3) { handleText(root); return; }
    if (root.nodeType !== 1 || skip(root)) return;
    handleAttrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) { if (n.parentNode && !skip(n.parentNode)) handleText(n); }
      else if (!skip(n)) handleAttrs(n);
    }
  }
  function handleText(n) {
    var cur = n.nodeValue;
    if (lang === "en") {
      if (!AR.test(cur)) return;
      var out = tr(cur);
      if (out !== cur) { origText.set(n, cur); n.nodeValue = out; }
    }
  }
  function handleAttrs(el) {
    if (lang !== "en") return;
    ATTRS.forEach(function (a) {
      var v = el.getAttribute(a);
      if (v && AR.test(v)) {
        var out = tr(v);
        if (out !== v) {
          var m = origAttr.get(el) || {}; m[a] = v; origAttr.set(el, m);
          el.setAttribute(a, out);
        }
      }
    });
  }
  function restoreAll() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null), n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) { if (origText.has(n)) { n.nodeValue = origText.get(n); origText.delete(n); } }
      else if (origAttr.has(n)) {
        var m = origAttr.get(n); for (var a in m) n.setAttribute(a, m[a]); origAttr.delete(n);
      }
    }
  }

  function withObserverPaused(fn) {
    if (observer) observer.disconnect();
    try { fn(); } finally { if (observer) observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS }); }
  }

  function applyLang(l, persist) {
    lang = l;
    var d = document.documentElement;
    d.lang = l; d.dir = "rtl";
    if (persist) store.set("lspd_lang", l);
    withObserverPaused(function () {
      restoreAll();
      if (l === "en") processNode(document.body);
      document.querySelectorAll("[data-en][data-ar]").forEach(function (el) { el.textContent = el.getAttribute("data-" + l); });
      var T = { ar: "LSPD Portal | بوابة شرطة لوس سانتوس", en: "LSPD Portal | Los Santos Police Portal" };
      document.title = T[l];
    });
    document.querySelectorAll("#langSeg button").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === l); });
  }
  function applyTheme(t, persist) {
    theme = t;
    document.documentElement.setAttribute("data-theme", t);
    if (persist) store.set("lspd_theme", t);
    document.querySelectorAll("#themeSeg button").forEach(function (b) { b.classList.toggle("on", b.dataset.themeSet === t); });
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = t === "light" ? "#f4f1ee" : "#0a0a0a";
  }

  function init() {
    observer = new MutationObserver(function (muts) {
      if (lang !== "en") return;
      withObserverPaused(function () {
        muts.forEach(function (m) {
          if (m.type === "childList") m.addedNodes.forEach(processNode);
          else if (m.type === "characterData") handleText(m.target);
          else if (m.type === "attributes") handleAttrs(m.target);
        });
      });
    });
    document.querySelectorAll("#langSeg button").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.dataset.lang, true); });
    });
    document.querySelectorAll("#themeSeg button").forEach(function (b) {
      b.addEventListener("click", function () { applyTheme(b.dataset.themeSet, true); });
    });
    applyTheme(store.get("lspd_theme") === "light" ? "light" : "dark", false);
    applyLang(store.get("lspd_lang") === "en" ? "en" : "ar", false);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
