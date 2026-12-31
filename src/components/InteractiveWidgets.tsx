import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Compass, ShieldAlert } from 'lucide-react';
import { DEMERIT_POINTS_TABLE } from '../data/cheatSheetData';

/**
 * Interactive Hill Parking Wheel Visualizer:
 * Lets learners toggle Uphill vs Downhill and Curb vs No Curb to see the exact
 * front-wheel direction so they never miss this classic G1 question.
 */
export const HillParkingWidget: React.FC = () => {
  const [slope, setSlope] = useState<'uphill' | 'downhill'>('uphill');
  const [hasCurb, setHasCurb] = useState<boolean>(true);

  const turnLeft = slope === 'uphill' && hasCurb;
  const wheelAngle = turnLeft ? -30 : 30;

  return (
    <div className="rounded-2xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
          <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
            Interactive Hill Parking Wheel Lab
          </h4>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300">
          Rule: Only Uphill + Curb = LEFT
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* Controls */}
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              1. Which way is your car facing?
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSlope('uphill')}
                className={`px-3 py-2.5 rounded-xl text-sm font-semibold border transition cursor-pointer ${
                  slope === 'uphill'
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                }`}
              >
                Facing Uphill
              </button>
              <button
                type="button"
                onClick={() => setSlope('downhill')}
                className={`px-3 py-2.5 rounded-xl text-sm font-semibold border transition cursor-pointer ${
                  slope === 'downhill'
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                }`}
              >
                Facing Downhill
              </button>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              2. Is there a curb on your right?
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setHasCurb(true)}
                className={`px-3 py-2.5 rounded-xl text-sm font-semibold border transition cursor-pointer ${
                  hasCurb
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                }`}
              >
                With a Curb
              </button>
              <button
                type="button"
                onClick={() => setHasCurb(false)}
                className={`px-3 py-2.5 rounded-xl text-sm font-semibold border transition cursor-pointer ${
                  !hasCurb
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                }`}
              >
                No Curb (Shoulder)
              </button>
            </div>
          </div>

          <div
            className={`p-3.5 rounded-xl border ${
              turnLeft
                ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800'
                : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800'
            }`}
          >
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              Turn Front Wheels: {turnLeft ? 'LEFT (Away from Curb)' : 'RIGHT (Toward Curb / Edge)'}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              {turnLeft
                ? 'If the brakes fail, the car rolls slightly back and the rear of your right front tire catches securely against the curb.'
                : slope === 'downhill'
                  ? 'If the brakes fail, the car rolls forward into the curb or safely off the roadway instead of into traffic.'
                  : 'With no curb to catch your tire, turning right makes the car roll backward off the road rather than into traffic.'}
            </p>
          </div>
        </div>

        {/* Top-down SVG visualizer */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col items-center">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Top-Down View • {slope === 'uphill' ? 'Hill Climbs Up ↑' : 'Hill Drops Down ↓'}
          </div>
          <svg viewBox="0 0 220 190" className="w-52 h-44">
            {/* Road */}
            <rect x="20" y="10" width="145" height="170" rx="8" fill="#334155" />
            {/* Lane dashes */}
            <line x1="60" y1="18" x2="60" y2="172" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="10 10" />
            {/* Curb or soft shoulder */}
            {hasCurb ? (
              <>
                <rect x="165" y="10" width="12" height="170" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
                <rect x="177" y="10" width="28" height="170" rx="4" fill="#E2E8F0" />
                <text x="191" y="98" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="700" transform="rotate(90 191 98)">
                  CURB / SIDEWALK
                </text>
              </>
            ) : (
              <>
                <rect x="165" y="10" width="40" height="170" rx="4" fill="#86EFAC" fillOpacity="0.45" />
                <line x1="165" y1="10" x2="165" y2="180" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="6 6" />
                <text x="186" y="98" textAnchor="middle" fill="#166534" fontSize="9" fontWeight="700" transform="rotate(90 186 98)">
                  SHOULDER
                </text>
              </>
            )}

            {/* Direction arrow on road */}
            <text x="38" y="98" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="700">
              {slope === 'uphill' ? 'UP ↑' : 'DN ↓'}
            </text>

            {/* Front Wheels (angled dynamically) */}
            <g transform={`translate(98, 62) rotate(${wheelAngle})`}>
              <rect x="-5" y="-12" width="10" height="24" rx="3" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
            </g>
            <g transform={`translate(142, 62) rotate(${wheelAngle})`}>
              <rect x="-5" y="-12" width="10" height="24" rx="3" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
            </g>

            {/* Rear Wheels (straight) */}
            <rect x="93" y="120" width="10" height="22" rx="3" fill="#0F172A" />
            <rect x="137" y="120" width="10" height="22" rx="3" fill="#0F172A" />

            {/* Car Body */}
            <rect x="98" y="46" width="44" height="104" rx="12" fill="#059669" stroke="#ECFDF5" strokeWidth="2" />
            {/* Windshield (front of car is top) */}
            <path d="M104,70 L136,70 L133,86 L107,86 Z" fill="#BFDBFE" />
            {/* Rear window */}
            <path d="M107,124 L133,124 L135,134 L105,134 Z" fill="#93C5FD" />
            <text x="120" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800">
              FRONT ↑
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};

/**
 * Interactive Demerit Point Filter Widget embedded in Module 7
 */
export const DemeritLookupWidget: React.FC = () => {
  const [selectedPts, setSelectedPts] = useState<number | 'all'>('all');
  const pointValues = [7, 6, 5, 4, 3, 2] as const;

  const filtered =
    selectedPts === 'all'
      ? DEMERIT_POINTS_TABLE
      : DEMERIT_POINTS_TABLE.filter((d) => d.points === selectedPts);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-red-600 dark:text-red-400" />
          <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
            Official Ontario Demerit Point Explorer
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedPts('all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition ${
              selectedPts === 'all'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            All
          </button>
          {pointValues.map((pt) => (
            <button
              key={pt}
              type="button"
              onClick={() => setSelectedPts(pt)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition tabular-nums ${
                selectedPts === pt
                  ? 'bg-red-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {pt} pts
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
        {filtered.map((item, idx) => (
          <div
            key={`${item.points}-${idx}`}
            className="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800"
          >
            <div className="flex items-start gap-3">
              <span
                className={`shrink-0 w-10 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold tabular-nums ${
                  item.points >= 6
                    ? 'bg-red-600 text-white'
                    : item.points >= 4
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-700 text-white'
                }`}
              >
                {item.points} pt
              </span>
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{item.offence}</p>
                {item.note && (
                  <p className="text-xs text-amber-700 dark:text-amber-300 mt-0.5">{item.note}</p>
                )}
              </div>
            </div>
            {item.noviceEscalating && (
              <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300">
                <AlertTriangle className="w-3 h-3" />
                30d Novice Susp.
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Clean G1 vs G2 Visual Comparison Card embedded in Module 1
 */
export const G1G2CompareWidget: React.FC = () => {
  const rows = [
    { rule: 'Blood Alcohol (BAC)', g1: '0.00% (Zero)', g2: '0.00% (Zero)' },
    { rule: 'Accompanying Driver', g1: 'Required (4+ yr Class G, <0.05% BAC, front seat)', g2: 'Can drive alone' },
    { rule: '400-Series Highways / QEW / DVP', g1: 'Prohibited (instructor only)', g2: 'Allowed' },
    { rule: 'Midnight to 5:00 a.m.', g1: 'Prohibited', g2: 'Allowed (age ≤19: max 1 teen first 6 mo, then 3)' },
    { rule: 'Waiting Period', g1: '12 months (8 months w/ BDE course)', g2: '12 months before G road test' },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
        <h4 className="font-bold text-sm text-slate-900 dark:text-white">
          At-a-Glance: G1 vs. G2 Licence Rules
        </h4>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
              <th className="py-2.5 px-4 font-semibold">Condition</th>
              <th className="py-2.5 px-4 font-semibold text-amber-700 dark:text-amber-400">G1 (Level 1)</th>
              <th className="py-2.5 px-4 font-semibold text-emerald-700 dark:text-emerald-400">G2 (Level 2)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {rows.map((r) => (
              <tr key={r.rule}>
                <td className="py-2.5 px-4 font-semibold text-slate-800 dark:text-slate-200">{r.rule}</td>
                <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">{r.g1}</td>
                <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">{r.g2}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
