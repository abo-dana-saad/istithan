const AN = 'الحضور والإجازات', AH = ['الشهر', 'الموظف', 'مرضي', 'متفرق', 'اعتيادي', 'غياب', 'مهمة', 'حضور متأخر', 'خروج مبكر', 'أخرى', 'أيام العمل', 'آخر تعديل'];
function atM_(v) { return v instanceof Date ? Utilities.formatDate(v, TZ, 'yyyy-MM') : String(v || '').replace(/^'/, '').trim(); }
function atAll_() { return rows_(sh_(AN, AH), 12).filter(r => r[0] && r[1]).map(r => ({ m: atM_(r[0]), n: String(r[1]), v: r.slice(2, 10).map(x => +x || 0), w: +r[10] || 0, t: r[11] instanceof Date ? Utilities.formatDate(r[11], TZ, 'yyyy-MM-dd HH:mm') : String(r[11] || '') })); }
