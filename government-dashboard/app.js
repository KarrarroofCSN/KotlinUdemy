const unavailable = "غير متوفر في الملف";

const axes = [
  "تعزيز سيادة الدولة والأمن الوطني",
  "السياسة الخارجية",
  "الإصلاح الاقتصادي والمالي",
  "الطاقة",
  "الصناعة",
  "الزراعة والمياه",
  "الحوكمة والإصلاح المؤسسي ومكافحة الفساد",
  "التربية والتعليم",
  "الخدمات الصحية والطبية",
  "شبكات الحماية الاجتماعية ومحاربة الفقر",
  "الاتصالات وتكنولوجيا المعلومات",
  "حقوق الإنسان والمرأة والطفل",
  "الشباب والرياضة",
  "الثقافة والسياحة والآثار"
];

const ministries = [
  "وزارة الدفاع",
  "وزارة الداخلية",
  "وزارة الخارجية",
  "وزارة النفط",
  "وزارة المالية",
  "وزارة التعليم العالي والبحث العلمي",
  "وزارة التربية",
  "وزارة الثقافة",
  "وزارة الكهرباء",
  "وزارة التخطيط",
  "وزارة الصناعة والمعادن",
  "وزارة الزراعة",
  "وزارة التجارة",
  "وزارة الصحة",
  "وزارة العمل والشؤون الاجتماعية",
  "وزارة الشباب والرياضة",
  "وزارة العدل",
  "وزارة الموارد المائية",
  "وزارة الاتصالات",
  "جهات أخرى"
];

const navItems = [
  ["overview", "الصفحة الرئيسية"],
  ["axes", "المحاور"],
  ["ministries", "الوزارات"],
  ["commitments", "الالتزامات"],
  ["projects", "المشاريع"],
  ["risks", "المخاطر"],
  ["reports", "التقارير"],
  ["finance", "الأداء المالي"],
  ["bsc", "بطاقة الأداء المتوازن"],
  ["early", "الإنذار المبكر"],
  ["dataModel", "نموذج البيانات"]
];

const kpis = [
  ["عدد المحاور", axes.length, "من القائمة الرسمية"],
  ["عدد الالتزامات", unavailable, "تتطلب ملف الالتزامات"],
  ["عدد المشاريع", unavailable, "تتطلب سجل المشاريع"],
  ["المشاريع المنجزة", unavailable, "غير محسوب"],
  ["المشاريع قيد الإنجاز", unavailable, "غير محسوب"],
  ["المشاريع المتعثرة", unavailable, "غير محسوب"],
  ["المشاريع الحرجة", unavailable, "غير محسوب"],
  ["متوسط الإنجاز الكلي", unavailable, "غير محسوب"],
  ["الانحراف الزمني", unavailable, "غير محسوب"],
  ["الانحراف المالي", unavailable, "غير محسوب"],
  ["عدد المخاطر العالية", unavailable, "غير محسوب"],
  ["مشاريع الـ100 يوم", unavailable, "غير مصنفة"],
  ["مشاريع الأربع سنوات", unavailable, "غير مصنفة"]
];

const riskTypes = ["مالية", "زمنية", "سياسية", "قانونية", "تشغيلية", "تقنية", "تعاقدية", "مجتمعية", "سيبرانية", "تنسيقية"];

function createNav() {
  const nav = document.getElementById("mainNav");
  nav.innerHTML = navItems.map(([id, label], index) => `<button class="nav-btn ${index === 0 ? "active" : ""}" data-page="${id}">${label}</button>`).join("");
  nav.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-page]");
    if (!button) return;
    document.querySelectorAll(".nav-btn").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".page").forEach((page) => page.classList.remove("active"));
    button.classList.add("active");
    document.getElementById(button.dataset.page).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function renderKpis() {
  document.getElementById("kpiGrid").innerHTML = kpis.map(([label, value, note]) => `
    <article class="kpi"><label>${label}</label><strong>${value}</strong><small>${note}</small></article>
  `).join("");
}

function axisNature(axis) {
  if (["تعزيز سيادة الدولة والأمن الوطني", "السياسة الخارجية", "حقوق الإنسان والمرأة والطفل"].includes(axis)) return "سيادية";
  if (["الحوكمة والإصلاح المؤسسي ومكافحة الفساد"].includes(axis)) return "رقابية / تنظيمية";
  if (["الإصلاح الاقتصادي والمالي", "الطاقة", "الصناعة", "الزراعة والمياه", "الاتصالات وتكنولوجيا المعلومات"].includes(axis)) return "تنظيمية / تنموية";
  return "خدمية";
}

function renderExecutiveCard(name, type, index) {
  return `
    <article class="exec-card">
      <div class="card-top"><h3>${name}</h3><span class="badge">${type}</span></div>
      <p class="muted">وصف تنفيذي: ${unavailable}. يتم تثبيته بعد تحميل الالتزامات التفصيلية المعتمدة.</p>
      <div class="meta-grid">
        <div class="meta"><span>عدد الالتزامات</span><b>${unavailable}</b></div>
        <div class="meta"><span>عدد المشاريع</span><b>${unavailable}</b></div>
        <div class="meta"><span>نسبة الإنجاز</span><b>${unavailable}</b></div>
        <div class="meta"><span>المشاريع الحرجة</span><b>${unavailable}</b></div>
        <div class="meta"><span>الانحراف المالي</span><b>${unavailable}</b></div>
        <div class="meta"><span>الانحراف الزمني</span><b>${unavailable}</b></div>
        <div class="meta"><span>${type.includes("وزارة") ? "الأداء المؤسسي" : "الوزارة القائدة"}</span><b>${unavailable}</b></div>
        <div class="meta"><span>${type.includes("وزارة") ? "المشاريع المتوقفة" : "الجهات الساندة"}</span><b>${unavailable}</b></div>
        <div class="meta"><span>آخر تحديث</span><b>${unavailable}</b></div>
      </div>
      <div class="progress" aria-label="نسبة الإنجاز"><i style="width:0%"></i></div>
      <p class="bsc-mini"><b>BSC:</b> التعلم والنمو → العمليات الداخلية → المنظور المالي → أصحاب المصلحة. الرابط السببي الأخطر: ${unavailable}. Early Warning KPI: ${unavailable}.</p>
    </article>`;
}

function renderCards() {
  document.getElementById("axisCards").innerHTML = axes.map((axis, index) => renderExecutiveCard(axis, axisNature(axis), index)).join("");
  document.getElementById("ministryCards").innerHTML = ministries.map((ministry, index) => renderExecutiveCard(ministry, "وزارة / جهة تنفيذية", index)).join("");
}

function renderTables() {
  document.getElementById("commitmentRows").innerHTML = axes.map((axis) => `<tr><td>${unavailable}</td><td>${axis}</td><td>${unavailable}</td><td>${unavailable}</td><td>${unavailable}</td><td>${unavailable}</td></tr>`).join("");
  document.getElementById("projectRows").innerHTML = `<tr>${Array.from({ length: 15 }, () => `<td>${unavailable}</td>`).join("")}</tr>`;
  document.getElementById("riskRows").innerHTML = riskTypes.map((type) => `<tr><td>${unavailable}</td><td>${type}</td><td>${unavailable}</td><td>${unavailable}</td><td>${unavailable}</td><td>${unavailable}</td><td>${unavailable}</td><td>${unavailable}</td></tr>`).join("");
}

function renderReports() {
  const reports = ["تقرير أسبوعي", "تقرير شهري", "تقرير نصف سنوي", "تقرير سنوي"];
  const sections = ["الملخص التنفيذي", "نسب الإنجاز", "المشاريع الحرجة", "المخاطر", "الجهات المتأخرة", "الإجراءات التصحيحية", "القرارات المطلوبة", "التوصيات"];
  document.getElementById("reportCards").innerHTML = reports.map((report) => `
    <article class="panel report-card"><h3>${report}</h3><ul>${sections.map((item) => `<li>${item}: ${unavailable}</li>`).join("")}</ul></article>
  `).join("");
}

function renderBsc() {
  const perspectives = [
    ["التعلم والنمو", "رفع جاهزية القدرات الحكومية", "مؤشر جاهزية القدرات والتحول الرقمي", "Readiness KPI"],
    ["العمليات الداخلية", "تحسين كفاءة تنفيذ الالتزامات", "نسبة الالتزامات ذات مسار تنفيذ واضح", "Efficiency KPI"],
    ["المنظور المالي", "تعظيم كفاءة الإنفاق واستدامته", "نسبة الانحراف المالي المعالج", "Efficiency KPI"],
    ["أصحاب المصلحة", "رفع الأثر المجتمعي وثقة المواطن", "مؤشر رضا المستفيد والثقة المؤسسية", "Outcome KPI"]
  ];
  document.getElementById("bscPanel").innerHTML = `
    <div class="bsc-stage"><h3>Stage 0 — طبيعة الجهة</h3><p>تصنف الجهة بحسب طبيعتها: سيادية، خدمية، تنظيمية، أو رقابية. الأثر المجتمعي هو الهدف النهائي، والمنظور المالي أداة استدامة وكفاءة وليس غاية مستقلة.</p></div>
    <div class="bsc-stage"><h3>Stage 1 — الخريطة الإستراتيجية</h3><p>إن تطوير القدرات البشرية والتحول الرقمي يعزز كفاءة العمليات الحكومية ويخفض الهدر المالي، مما يؤدي إلى تحسين جودة الخدمات وتعزيز ثقة المواطن بالدولة.</p></div>
    <div class="bsc-stage"><h3>Stage 2 — مصفوفة الأداء</h3>${perspectives.map(([title, objective, kpi, type]) => `
      <h4>${title}</h4><div class="table-panel bsc-table"><table><thead><tr><th>الهدف الاستراتيجي</th><th>KPI</th><th>نوع المؤشر</th><th>Target</th><th>المبادرة</th><th>المشروع المرتبط</th><th>المدة الزمنية</th><th>نسبة الإنجاز</th></tr></thead><tbody><tr><td>${objective}</td><td>${kpi}</td><td>${type}</td><td>${unavailable}</td><td>${unavailable}</td><td>${unavailable}</td><td>${unavailable}</td><td>${unavailable}</td></tr></tbody></table></div>`).join("")}</div>
    <div class="bsc-stage"><h3>Stage Final — قرار تنفيذي</h3><p><b>الرابط السببي الأخطر:</b> ضعف انتقال القدرات إلى إجراءات تنفيذية قابلة للقياس. <b>Early Warning KPI:</b> نسبة الالتزامات بلا مالك مشروع أو خط أساس. <b>النصيحة:</b> لا يعتمد أي التزام في المتابعة إلا بعد ربطه بمالك، مشروع، كلفة، مدة، KPI، ومخاطر.</p></div>`;
}

function renderSchema() {
  const schema = [
    ["FactExecution", ["CommitmentKey", "ProjectKey", "MinistryKey", "AxisKey", "DateKey", "PlannedProgress", "ActualProgress", "StatusKey"]],
    ["FactFinancial", ["ProjectKey", "DateKey", "PlannedBudget", "ActualSpend", "FinancialVariance"]],
    ["FactSchedule", ["ProjectKey", "StartDateKey", "EndDateKey", "RemainingDays", "ScheduleVariance"]],
    ["FactRisk", ["RiskKey", "ProjectKey", "MinistryKey", "Probability", "Impact", "RiskLevelKey"]],
    ["DimAxis", ["AxisKey", "AxisName", "AxisNature", "ExecutiveDescription"]],
    ["DimMinistry", ["MinistryKey", "MinistryName", "EntityNature", "ParentEntity"]],
    ["DimCommitment", ["CommitmentKey", "CommitmentText", "AxisKey", "OwnerMinistryKey"]],
    ["DimProject", ["ProjectKey", "ProjectName", "ProjectType", "CommitmentKey", "MinistryKey"]],
    ["DimReport", ["ReportKey", "ReportType", "ReportingPeriod", "ApprovalStatus"]],
    ["DimKPI", ["KPIKey", "Perspective", "KPIType", "Target", "CalculationMethod"]]
  ];
  document.getElementById("schemaGrid").innerHTML = schema.map(([table, fields]) => `
    <article class="schema-card"><h3>${table}</h3><ul>${fields.map((field) => `<li>${field}</li>`).join("")}</ul></article>`).join("");
}

createNav();
renderKpis();
renderCards();
renderTables();
renderReports();
renderBsc();
renderSchema();
