// src/pages/teacher/Dashboard.jsx
import { useEffect, useState } from "react";
import api from "../../api/axios";
import useAuthStore from "../../stores/authStore";
import useT from "../../i18n/useT";

export default function TeacherDashboard() {
  const { user } = useAuthStore();
  const t = useT("teacherDashboard");
  const [stats, setStats] = useState({ students: 0, score: 0, announcements: 0, assignments: 0 });

  useEffect(() => {
    Promise.all([
      api.get("/students"),
      api.get("/announcements"),
      api.get("/assignments"),
    ]).then(([s, a, as]) => {
      const students = s.data;
      setStats({
        students: students.length,
        score: students.reduce((acc, x) => acc + x.score, 0),
        announcements: a.data.length,
        assignments: as.data.length,
      });
    }).catch(() => {});
  }, []);

  const StatCard = ({ icon, num, label, gradient }) => (
    <div className="card flex items-center gap-5 p-8 rounded-3xl hover:-translate-y-1 hover:shadow-xl transition-all duration-200">
      <div className={`w-20 h-20 shrink-0 rounded-3xl flex items-center justify-center text-4xl text-white shadow-lg ${gradient}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <div className="font-serif font-bold text-4xl text-green-900 leading-tight">{num}</div>
        <div className="text-sm text-green-500 truncate mt-1">{label}</div>
      </div>
    </div>
  );

  return (
    <div>
      <h1 className="font-serif font-bold text-2xl text-green-900 mb-1">
        {t("greeting", { name: user?.name })}
      </h1>
      <p className="text-green-500 text-sm mb-6">{t("subtitle")}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <StatCard icon="👥" num={stats.students} label={t("totalStudents")} gradient="bg-gradient-to-br from-green-500 to-green-700" />
        <StatCard icon="⭐" num={stats.score.toLocaleString()} label={t("totalScore")} gradient="bg-gradient-to-br from-amber-400 to-orange-500" />
        <StatCard icon="📢" num={stats.announcements} label={t("announcements")} gradient="bg-gradient-to-br from-rose-400 to-pink-600" />
        <StatCard icon="📝" num={stats.assignments} label={t("assignments")} gradient="bg-gradient-to-br from-sky-400 to-indigo-600" />
      </div>
    </div>
  );
}
