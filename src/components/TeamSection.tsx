import React from 'react';
import { TeamMember, Language } from '../types';
import { translations } from '../translations';
import { Users, Award, Languages } from 'lucide-react';

interface TeamSectionProps {
  team: TeamMember[];
  currentLang: Language;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ team, currentLang }) => {
  const t = translations[currentLang];
  const activeTeam = team.filter((m) => m.active);

  if (!activeTeam.length) return null;

  return (
    <section className="py-16 bg-slate-50 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200/80 text-slate-800 text-xs font-bold uppercase tracking-wider">
            <Users size={16} className="text-amber-600 shrink-0" />
            <span>Legal Counsel & Language Faculty</span>
          </div>

          <h2 className="text-3xl font-serif font-extrabold text-[#0B1F3A]">
            {t.teamTitle}
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 font-light">
            {t.teamSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 max-w-4xl mx-auto">
          {activeTeam.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-5 items-start"
            >
              <img
                src={member.photoUrl}
                alt={member.name}
                className="w-24 h-28 object-cover rounded-xl shrink-0 border border-slate-200 shadow-sm"
              />

              <div className="space-y-2 flex-1">
                <h3 className="text-xl font-serif font-bold text-[#0B1F3A]">
                  {member.name}
                </h3>

                <p className="text-xs font-semibold text-amber-600">
                  {member.position[currentLang] || member.position['en']}
                </p>

                <p className="text-[11px] font-mono text-slate-500">
                  {member.title}
                </p>

                <p className="text-xs text-slate-600 font-light leading-relaxed">
                  {member.bio[currentLang] || member.bio['en']}
                </p>

                <div className="pt-2 flex flex-wrap gap-1.5">
                  {member.languages.map((lang, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
