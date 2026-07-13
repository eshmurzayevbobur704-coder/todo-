import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import type { DayTask } from "./Task";

interface LogEntry {
    id: string;
    day: number;
    task: string;
}

const STORAGE_KEYS = {
    tasks: "month-plan",
    logs: "month-logs",
} as const;

const DEFAULT_TASK_TEXT = "Reja qo'shish uchun bosing";
const TOTAL_DAYS = 30;
const PERCENT_PER_DAY = 100 / TOTAL_DAYS; // ≈ 3.33%

function createDefaultTasks(): DayTask[] {
    return Array.from({ length: TOTAL_DAYS }, (_, i) => ({
        id: i + 1,
        day: i + 1,
        task: DEFAULT_TASK_TEXT,
        isCompleted: false,
    }));
}

function loadFromStorage<T>(key: string, fallback: T): T {
    try {
        const saved = localStorage.getItem(key);
        return saved ? (JSON.parse(saved) as T) : fallback;
    } catch {
        return fallback;
    }
}

// ---------- Animatsiya stillari ----------
function LiquidStyles() {
    return (
        <style>{`
      @keyframes gentleSwayA {
        0%, 100% { transform: translateX(0); }
        50% { transform: translateX(-14px); }
      }
      @keyframes gentleSwayB {
        0%, 100% { transform: translateX(0); }
        50% { transform: translateX(12px); }
      }
      .wave-a {
        animation: gentleSwayA 3.2s ease-in-out infinite;
      }
      .wave-b {
        animation: gentleSwayB 4s ease-in-out infinite;
      }
      .wave-wrap {
        transition: transform 1s cubic-bezier(0.65,0,0.35,1);
      }
      @keyframes dripFall {
        0%   { transform: translate(-50%, -60px) scale(1); opacity: 1; }
        70%  { transform: translate(-50%, 140px) scale(1.1); opacity: 1; }
        85%  { transform: translate(-50%, 152px) scale(0.9); opacity: 0.7; }
        100% { transform: translate(-50%, 158px) scale(0.4); opacity: 0; }
      }
      .drip-anim { animation: dripFall 0.9s cubic-bezier(0.55,0,0.85,0.35) forwards; }
      @keyframes splashRing {
        0%   { transform: translate(-50%, -50%) scale(0.3); opacity: 0.7; }
        100% { transform: translate(-50%, -50%) scale(2.2); opacity: 0; }
      }
      .splash-anim { animation: splashRing 0.7s ease-out forwards; }
      @keyframes popCheck {
        0%   { transform: scale(0.6); opacity: 0; }
        60%  { transform: scale(1.15); opacity: 1; }
        100% { transform: scale(1); opacity: 1; }
      }
      .pop-check { animation: popCheck 0.35s ease-out forwards; }
    `}</style>
    );
}

// ---------- Katta umumiy shar (30 kunlik progress) ----------
function BigMonthBall({ percent, dripKey }: { percent: number; dripKey: number }) {
    const [drips, setDrips] = useState<number[]>([]);
    const isFirst = useRef(true);

    useEffect(() => {
        if (isFirst.current) {
            isFirst.current = false;
            return;
        }
        const id = Date.now();
        setDrips(prev => [...prev, id]);
        const t = setTimeout(() => {
            setDrips(prev => prev.filter(d => d !== id));
        }, 950);
        return () => clearTimeout(t);
    }, [dripKey]);

    return (
        <div className="relative w-52 h-52 sm:w-64 sm:h-64 mx-auto mb-4">
            {/* Tomchilar */}
            {drips.map(id => (
                <div
                    key={id}
                    className="drip-anim absolute left-1/2 top-0 w-4 h-5 bg-purple-400 rounded-full z-20 pointer-events-none"
                    style={{ borderRadius: "50% 50% 50% 0", transform: "translate(-50%, -60px) rotate(45deg)" }}
                />
            ))}

            <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_0_25px_rgba(168,85,247,0.35)]">
                <defs>
                    <clipPath id="big-liquid-clip">
                        <circle cx="100" cy="100" r="94" />
                    </clipPath>
                    <radialGradient id="ballGlow" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#1f2937" />
                        <stop offset="100%" stopColor="#0b0f19" />
                    </radialGradient>
                </defs>

                {/* Shar foni */}
                <circle cx="100" cy="100" r="94" fill="url(#ballGlow)" stroke="#7e22ce" strokeWidth="3" />

                {/* Suyuqlik */}
                {/* Suyuqlik */}
                <g clipPath="url(#big-liquid-clip)">
                    <g
                        className="wave-wrap"
                        style={{ transform: `translateY(${200 - (percent / 100) * 200}px)` }}
                    >
                        <g className="wave-b" style={{ opacity: 0.5 }}>
                            <path
                                d="M -60 14 Q -30 2 0 14 T 60 14 T 120 14 T 180 14 T 240 14 L 240 210 L -60 210 Z"
                                fill="#7e22ce"
                            />
                        </g>
                        <g className="wave-a">
                            <path
                                d="M -30 10 Q 0 0 30 10 T 90 10 T 150 10 T 210 10 T 270 10 L 270 210 L -30 210 Z"
                                fill="#a855f7"
                            />
                        </g>
                    </g>
                </g>n

                {/* Shisha sirt effekt */}
                <ellipse cx="65" cy="55" rx="28" ry="16" fill="#ffffff" opacity="0.06" />

                {/* Foiz matni */}
                <text
                    x="100"
                    y="108"
                    textAnchor="middle"
                    fontSize="34"
                    fontWeight="800"
                    fill="#fff"
                    style={{ paintOrder: "stroke", stroke: "#00000066", strokeWidth: 3 }}
                >
                    {Math.round(percent)}%
                </text>
            </svg>
        </div>
    );
}

// ---------- Har bir kun uchun oddiy qator ----------
function DayRow({
    item,
    onToggle,
    onEdit,
}: {
    item: DayTask;
    onToggle: (id: number) => void;
    onEdit: (e: React.MouseEvent, id: number) => void;
}) {
    return (
        <div
            onClick={() => onToggle(item.id)}
            className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer group ${item.isCompleted
                ? "bg-purple-900/30 border-purple-500"
                : "bg-gray-900 border-gray-700 hover:border-purple-500/50"
                }`}
        >
            <div
                className={`w-7 h-7 shrink-0 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-colors ${item.isCompleted
                    ? "bg-purple-500 border-purple-400 text-white"
                    : "border-gray-600 text-gray-500"
                    }`}
            >
                {item.isCompleted ? (
                    <span className="pop-check">✓</span>
                ) : (
                    item.day
                )}
            </div>
            <div className="flex-1 min-w-0">
                <span className="text-[10px] text-purple-300 font-bold block">KUN {item.day}</span>
                <p className="text-sm text-gray-200 truncate">{item.task}</p>
            </div>
            <button
                onClick={(e) => onEdit(e, item.id)}
                className="text-[10px] bg-gray-800 px-2 py-1 rounded opacity-0 group-hover:opacity-100 hover:bg-purple-600 shrink-0"
            >
                Edit
            </button>
        </div>
    );
}

function OneMonthPlan() {
    const [tasks, setTasks] = useState<DayTask[]>(() =>
        loadFromStorage(STORAGE_KEYS.tasks, createDefaultTasks())
    );

    const [logs, setLogs] = useState<LogEntry[]>(() =>
        loadFromStorage(STORAGE_KEYS.logs, [])
    );

    const [isLogsVisible, setIsLogsVisible] = useState(false);
    const dripCounter = useRef(0);
    const [dripKey, setDripKey] = useState(0);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEYS.logs, JSON.stringify(logs));
    }, [logs]);

    const toggleTask = useCallback((id: number) => {
        setTasks(prev => {
            const target = prev.find(t => t.id === id);
            // Faqat "bajarildi" tomonga o'tganda tomchi tushadi
            if (target && !target.isCompleted) {
                dripCounter.current += 1;
                setDripKey(dripCounter.current);
            }
            return prev.map(t => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t));
        });
    }, []);

    const editTask = useCallback((e: React.MouseEvent, id: number) => {
        e.stopPropagation();
        const newTask = prompt("Vazifani kiriting:");
        if (newTask && newTask.trim().length >= 3) {
            const trimmed = newTask.trim();
            setTasks(prev =>
                prev.map(t => (t.id === id ? { ...t, task: trimmed } : t))
            );
            setLogs(prev => [
                ...prev,
                { id: crypto.randomUUID(), day: id, task: trimmed },
            ]);
        }
    }, []);

    const deleteLog = useCallback((id: string) => {
        setLogs(prev => prev.filter(log => log.id !== id));
    }, []);

    const completedCount = useMemo(
        () => tasks.filter(t => t.isCompleted).length,
        [tasks]
    );
    const percent = completedCount * PERCENT_PER_DAY;
    const allCompleted = tasks.length > 0 && completedCount === tasks.length;

    return (
        <div className="min-h-screen bg-gray-950 p-6 text-white">
            <LiquidStyles />

            <h1 className="text-4xl font-bold text-center mb-2 text-purple-400 neon-text">
                1 Oylik Reja
            </h1>
            <p className="text-center text-gray-400 text-sm mb-6">
                Har bir bajarilgan kun sharga ~{PERCENT_PER_DAY.toFixed(2)}% suyuqlik qo&apos;shadi
            </p>

            <BigMonthBall percent={percent} dripKey={dripKey} />

            <p className="text-center text-gray-300 text-sm mb-8">
                {completedCount}/{TOTAL_DAYS} kun bajarildi
            </p>

            {allCompleted && (
                <div className="max-w-xl mx-auto mb-10 p-6 bg-green-900/20 border-2 border-green-500 rounded-2xl text-center shadow-[0_0_20px_rgba(34,197,94,0.3)] animate-bounce">
                    <h2 className="text-3xl font-bold text-green-400">TABRIKLAYMIZ! 🎉</h2>
                    <p className="text-gray-200 mt-2">
                        Siz 30 kunlik reja bo&apos;yicha barcha vazifalarni muvaffaqiyatli
                        bajardingiz. Siz buni uddaladingiz!
                    </p>
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 max-w-3xl mx-auto">
                {tasks.map((item) => (
                    <DayRow key={item.id} item={item} onToggle={toggleTask} onEdit={editTask} />
                ))}
            </div>

            <div className="text-center mb-6">
                <button
                    onClick={() => setIsLogsVisible(v => !v)}
                    className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-full font-bold shadow-[0_0_15px_rgba(168,85,247,0.5)] transition-all"
                >
                    {isLogsVisible ? "Loglarni yashirish" : "Bajarilgan ishlar logini ko'rish"}
                </button>
            </div>

            {isLogsVisible && logs.length > 0 && (
                <div className="w-full max-w-2xl mx-auto bg-gray-900 p-6 rounded-2xl border border-purple-500/30">
                    <h2 className="text-xl font-bold mb-4 text-purple-300">
                        Bajarilgan ishlar tarixi:
                    </h2>
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-700 text-purple-400">
                                <th className="p-2">Kun</th>
                                <th className="p-2">Vazifa</th>
                                <th className="p-2 text-center">Amal</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map((log) => (
                                <tr key={log.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                                    <td className="p-2">{log.day}</td>
                                    <td className="p-2">{log.task}</td>
                                    <td className="p-2 text-center">
                                        <button
                                            onClick={() => deleteLog(log.id)}
                                            className="text-red-400 hover:text-red-600 font-bold px-2 py-1 transition-colors"
                                        >
                                            ✕
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}       
        </div>
    );
}

export default OneMonthPlan;