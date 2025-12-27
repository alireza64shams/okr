import React, { useState, useEffect, useMemo, useRef } from 'react';

// --- API Configuration ---
const apiKey = "AIzaSyBlIjA4xqASzS8rMUQ5omczuiyYxXGe8FU";

// --- 1. Initial Data ---

const initialUsers = [
    { id: 1, username: 'shams', password: '123', name: 'علیرضا شمس', role: 'strategy_admin', deptId: 7, avatar: 'ES' },
    { id: 2, username: 'memarian', password: '123', name: 'حمیدرضا معماریان', role: 'ceo', deptId: 0, avatar: 'HM' },
    { id: 3, username: 'mousavi', password: '123', name: 'سید جواد موسوی', role: 'dept_manager', deptId: 1, avatar: 'JM' },
    { id: 4, username: 'bayat', password: '123', name: 'بهروز بیات', role: 'dept_manager', deptId: 2, avatar: 'BB' },
    { id: 5, username: 'badpar', password: '123', name: 'مهندس بادپر', role: 'dept_manager', deptId: 11, avatar: 'MB' },
    { id: 6, username: 'danesh', password: '123', name: 'ناهید دانش', role: 'dept_manager', deptId: 3, avatar: 'ND' },
];

const initialDepartments = [
    { id: 1, name: 'بازرگانی', manager: 'سید جواد موسوی', location: 'ستارخان' },
    { id: 2, name: 'مالی', manager: 'بهروز بیات', location: 'ستارخان' },
    { id: 3, name: 'حسابداری', manager: 'ناهید دانش', location: 'ستارخان' },
    { id: 4, name: 'منابع انسانی', manager: 'عزیزی و حدادی', location: 'ستارخان' },
    { id: 5, name: 'مناقصات', manager: 'مهسا ملابراری', location: 'ستارخان' },
    { id: 6, name: 'قراردادها', manager: 'سوده طهماسوند', location: 'ستارخان' },
    { id: 7, name: 'استراتژی', manager: 'علیرضا شمس', location: 'ستارخان' },
    { id: 8, name: 'املاک', manager: 'امیر یزدان پرست', location: 'ستارخان' },
    { id: 9, name: 'توسعه کسب و کار', manager: 'آرش ترابزاده', location: 'ستارخان' },
    { id: 10, name: 'HSE', manager: 'وحید سعیدی', location: 'ستارخان' },
    { id: 11, name: 'معاون فنی اجرایی', manager: 'مهندس بادپر', location: 'آتیه' },
    { id: 12, name: 'حراست', manager: 'علیرضا مریمی', location: 'آتیه' },
    { id: 13, name: 'انبار', manager: 'حسن احمد زاده', location: 'آتیه' },
    { id: 14, name: 'PMO', manager: 'دانا رضایی', location: 'آتیه' },
    { id: 15, name: 'سیستم و روش‌ها', manager: 'نادر اتحاد', location: 'آتیه' },
    { id: 16, name: 'IT', manager: 'پوریا پارسه', location: 'آتیه' },
];

const strategicGoals = [
    { id: 1, title: 'سیستم یکپارچه و اتوماسیون', desc: '۹۰٪ مراودات و ۱۰۰٪ مکاتبات سیستمی' },
    { id: 2, title: 'استقرار هوش مصنوعی', desc: 'در ۳ دپارتمان و پوشش ۷۰٪ رویه‌ها' },
    { id: 3, title: 'پروژه‌های سرمایه‌گذاری جدید', desc: '۲ پروژه جدید با ارزش ۵ همت' },
    { id: 4, title: 'برندینگ و جایگاه بازار', desc: 'قرارگیری در جمع ۵ شرکت برتر ساختمانی تا ۱۴۰۶' },
    { id: 5, title: 'توسعه فروش و بازاریابی', desc: 'فروش سالانه ۱.۵ همت و رشد دلاری ۱۰٪' },
    { id: 6, title: 'منابع انسانی و بهره‌وری', desc: 'نظام شایسته‌سالاری و رشد ۲۵٪ بهره‌وری' },
    { id: 7, title: 'توسعه بین‌المللی', desc: 'یک قرارداد خارجی در خاورمیانه' },
];

const cycles = [
    { id: 'c1', title: 'دوره اول: دی ماه تا فروردین ماه' },
    { id: 'c2', title: 'دوره دوم: اردیبهشت تا مرداد ماه' },
    { id: 'c3', title: 'دوره سوم: شهریور تا آذر ماه' },
];

// --- Helper Functions ---

const callGemini = async (prompt) => {
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });
        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text;
    } catch (error) {
        console.error("Gemini API Error:", error);
        return null;
    }
};

const getTimestamp = () => new Date().toLocaleString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });

const getAutoCycleId = () => {
    try {
        const pMonth = parseInt(new Intl.DateTimeFormat('en-US-u-ca-persian', { month: 'numeric' }).format(new Date()));
        if ([10, 11, 12, 1].includes(pMonth)) return 'c1';
        if ([2, 3, 4, 5].includes(pMonth)) return 'c2';
        if ([6, 7, 8, 9].includes(pMonth)) return 'c3';
        return 'c1';
    } catch (e) {
        return 'c1';
    }
};

// --- Components (Defined OUTSIDE App) ---

const DepartmentChart = ({ okrs, departments }) => {
    const data = departments.map(d => {
        const deptOkrs = okrs.filter(o => o.deptId === d.id);
        if (deptOkrs.length === 0) return { name: d.name, progress: 0 };
        const progress = deptOkrs.reduce((acc, o) => {
            const okrP = o.krs.reduce((kAcc, kr) => kAcc + Math.min(100, (kr.current / kr.target) * 100), 0) / (o.krs.length || 1);
            return acc + okrP;
        }, 0) / deptOkrs.length;
        return { name: d.name, progress: Math.round(progress) };
    }).filter(d => d.progress > 0).sort((a, b) => b.progress - a.progress);

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full">
            <h3 className="text-gray-700 font-bold mb-6">مقایسه پیشرفت واحدها</h3>
            <div className="space-y-4 max-h-60 overflow-y-auto pl-2">
                {data.length > 0 ? data.map((d, i) => (
                    <div key={i} className="flex items-center gap-4">
                        <div className="w-24 text-xs text-gray-500 truncate text-left">{d.name}</div>
                        <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-600 rounded-full transition-all duration-1000" style={{ width: `${d.progress}%` }}></div>
                        </div>
                        <div className="w-8 text-xs font-bold text-gray-700">{d.progress}%</div>
                    </div>
                )) : <div className="text-center text-gray-400 py-10">داده‌ای برای نمایش وجود ندارد</div>}
            </div>
        </div>
    );
};

const TrendChart = ({ currentProgress }) => {
    const previousProgress = Math.max(0, currentProgress - 15);
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col items-center justify-center relative overflow-hidden">
            <h3 className="text-gray-700 font-bold mb-2 absolute top-6 right-6">روند رشد سازمان</h3>
            <div className="flex items-end gap-8 h-48 mt-8">
                <div className="flex flex-col items-center gap-2">
                    <div className="w-16 bg-gray-300 rounded-t-xl transition-all duration-1000" style={{ height: `${previousProgress * 1.5}px` }}></div>
                    <span className="text-xs text-gray-500">دوره قبل</span>
                    <span className="font-bold text-gray-600">{previousProgress}%</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <div className="w-16 bg-green-500 rounded-t-xl transition-all duration-1000 relative group" style={{ height: `${currentProgress * 1.5}px` }}>
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">+{currentProgress - previousProgress}%</div>
                    </div>
                    <span className="text-xs text-gray-800 font-bold">دوره جاری</span>
                    <span className="font-black text-green-600 text-xl">{currentProgress}%</span>
                </div>
            </div>
        </div>
    );
};

const LoginScreen = ({ onLogin, allUsers }) => {
    const [u, setU] = useState('');
    const [p, setP] = useState('');
    const [error, setError] = useState('');

    const attemptLogin = () => {
        if (!u || !p) {
            setError('لطفاً نام کاربری و رمز عبور را وارد کنید.');
            return;
        }

        // Pre-check to avoid alert in parent
        const foundUser = allUsers.find(usr => usr.username === u && usr.password === p);
        if (foundUser) {
            setError('');
            onLogin(u, p);
        } else {
            setError('نام کاربری یا رمز عبور اشتباه است.');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            attemptLogin();
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 font-[Vazirmatn]" dir="rtl">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-96 text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-xl mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">P</div>
                <h1 className="text-xl font-bold text-slate-800 mb-1">پایا سازه پاسارگاد</h1>
                <p className="text-sm text-slate-500 mb-6">سامانه مدیریت اهداف استراتژیک (OKR)</p>

                <div className="text-right mb-3">
                    <label htmlFor="username" className="block text-xs font-bold text-slate-700 mb-1">نام کاربری</label>
                    <input
                        id="username"
                        className="w-full border p-3 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="نام کاربری خود را وارد کنید"
                        value={u}
                        onChange={e=>{setU(e.target.value); setError('');}}
                        onKeyDown={handleKeyDown}
                    />
                </div>

                <div className="text-right mb-6">
                    <label htmlFor="password" className="block text-xs font-bold text-slate-700 mb-1">رمز عبور</label>
                    <input
                        id="password"
                        type="password"
                        className="w-full border p-3 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="رمز عبور خود را وارد کنید"
                        value={p}
                        onChange={e=>{setP(e.target.value); setError('');}}
                        onKeyDown={handleKeyDown}
                    />
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 text-xs p-3 rounded-lg mb-4 text-right border border-red-100 flex items-center gap-2">
                        <span>⚠️</span>
                        {error}
                    </div>
                )}

                <button
                    onClick={attemptLogin}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition focus:ring-2 focus:ring-offset-2 focus:ring-blue-600"
                >
                    ورود به سامانه
                </button>
                <div className="mt-4 text-xs text-slate-400 bg-slate-50 p-2 rounded text-right">
                    <p><strong>کاربران تست (رمز پیش‌فرض: 123):</strong></p>
                    <p>مدیرعامل: <code>memarian</code></p>
                    <p>مدیر استراتژی: <code>shams</code></p>
                    <p>مدیر واحد: <code>mousavi</code></p>
                </div>
            </div>
        </div>
    )
};

const AdminPanel = ({ allUsers, setAllUsers, allDepartments, setAllDepartments }) => {
    const [activeTab, setActiveTab] = useState('users'); // users, departments

    const [editingUser, setEditingUser] = useState(null);
    const [userForm, setUserForm] = useState({ name: '', username: '', role: 'dept_manager', deptId: 1 });

    const [editingDept, setEditingDept] = useState(null);
    const [deptForm, setDeptForm] = useState({ name: '', manager: '', location: '' });

    const handleSaveUser = () => {
        if (editingUser) {
            setAllUsers(prev => prev.map(u => u.id === editingUser.id ? { ...u, ...userForm } : u));
        } else {
            setAllUsers(prev => [...prev, { ...userForm, id: Date.now(), password: '123', avatar: 'NU' }]);
        }
        setEditingUser(null);
        setUserForm({ name: '', username: '', role: 'dept_manager', deptId: 1 });
    };

    const handleEditUser = (u) => {
        setEditingUser(u);
        setUserForm({ name: u.name, username: u.username, role: u.role, deptId: u.deptId });
    };

    const handleSaveDept = () => {
        if (editingDept) {
            setAllDepartments(prev => prev.map(d => d.id === editingDept.id ? { ...d, ...deptForm } : d));
        } else {
            setAllDepartments(prev => [...prev, { ...deptForm, id: Date.now() }]);
        }
        setEditingDept(null);
        setDeptForm({ name: '', manager: '', location: '' });
    };

    const handleEditDept = (d) => {
        setEditingDept(d);
        setDeptForm({ name: d.name, manager: d.manager, location: d.location });
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-800">پنل مدیریت سیستم</h2>
                <div className="flex bg-slate-100 p-1 rounded-lg">
                    <button onClick={()=>setActiveTab('users')} className={`px-4 py-2 text-sm font-bold rounded-md transition ${activeTab==='users' ? 'bg-white shadow text-blue-600' : 'text-slate-500'}`}>مدیریت کاربران</button>
                    <button onClick={()=>setActiveTab('departments')} className={`px-4 py-2 text-sm font-bold rounded-md transition ${activeTab==='departments' ? 'bg-white shadow text-blue-600' : 'text-slate-500'}`}>مدیریت واحدها</button>
                </div>
            </div>

            {activeTab === 'users' ? (
                <>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                        <div>
                            <label className="text-xs block mb-1">نام و نام خانوادگی</label>
                            <input className="w-full border rounded p-2 text-sm" value={userForm.name} onChange={e=>setUserForm({...userForm, name:e.target.value})} />
                        </div>
                        <div>
                            <label className="text-xs block mb-1">نام کاربری</label>
                            <input className="w-full border rounded p-2 text-sm" value={userForm.username} onChange={e=>setUserForm({...userForm, username:e.target.value})} />
                        </div>
                        <div>
                            <label className="text-xs block mb-1">نقش کاربری</label>
                            <select className="w-full border rounded p-2 text-sm" value={userForm.role} onChange={e=>setUserForm({...userForm, role:e.target.value})}>
                                <option value="dept_manager">مدیر دپارتمان</option>
                                <option value="strategy_admin">مدیر استراتژی (ادمین)</option>
                                <option value="ceo">مدیرعامل</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs block mb-1">واحد سازمانی</label>
                            <select className="w-full border rounded p-2 text-sm" value={userForm.deptId} onChange={e=>setUserForm({...userForm, deptId:parseInt(e.target.value)})}>
                                <option value={0}>-- بدون واحد (مدیریت کل) --</option>
                                {allDepartments.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}
                            </select>
                        </div>
                        <button onClick={handleSaveUser} className="bg-blue-600 text-white p-2 rounded text-sm font-bold">{editingUser ? 'ویرایش کاربر' : 'افزودن کاربر'}</button>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                        <table className="w-full text-sm text-right">
                            <thead className="bg-slate-100 text-slate-600">
                                <tr>
                                    <th className="p-4">نام</th>
                                    <th className="p-4">نام کاربری</th>
                                    <th className="p-4">نقش</th>
                                    <th className="p-4">واحد</th>
                                    <th className="p-4">عملیات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {allUsers.map(u => (
                                    <tr key={u.id} className="border-b hover:bg-slate-50">
                                        <td className="p-4 font-bold">{u.name}</td>
                                        <td className="p-4 font-mono">{u.username}</td>
                                        <td className="p-4">{u.role === 'ceo' ? 'مدیرعامل' : u.role === 'strategy_admin' ? 'ادمین' : 'مدیر دپارتمان'}</td>
                                        <td className="p-4">{allDepartments.find(d=>d.id===u.deptId)?.name || '-'}</td>
                                        <td className="p-4">
                                            <button onClick={()=>handleEditUser(u)} className="text-blue-600 ml-2 hover:underline">ویرایش</button>
                                            <button onClick={()=>{
                                                setAllUsers(prev => prev.map(usr => usr.id === u.id ? { ...usr, password: '123' } : usr));
                                                alert(`رمز عبور کاربر ${u.username} به 123 بازنشانی شد.`);
                                            }} className="text-orange-500 hover:underline">ریست پسورد</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            ) : (
                <>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                        <div>
                            <label className="text-xs block mb-1">نام واحد</label>
                            <input className="w-full border rounded p-2 text-sm" value={deptForm.name} onChange={e=>setDeptForm({...deptForm, name:e.target.value})} />
                        </div>
                        <div>
                            <label className="text-xs block mb-1">نام مدیر</label>
                            <input className="w-full border rounded p-2 text-sm" value={deptForm.manager} onChange={e=>setDeptForm({...deptForm, manager:e.target.value})} />
                        </div>
                        <div>
                            <label className="text-xs block mb-1">موقعیت (دفتر)</label>
                            <input className="w-full border rounded p-2 text-sm" value={deptForm.location} onChange={e=>setDeptForm({...deptForm, location:e.target.value})} />
                        </div>
                        <button onClick={handleSaveDept} className="bg-blue-600 text-white p-2 rounded text-sm font-bold">{editingDept ? 'ویرایش واحد' : 'افزودن واحد'}</button>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                        <table className="w-full text-sm text-right">
                            <thead className="bg-slate-100 text-slate-600">
                                <tr>
                                    <th className="p-4">شناسه</th>
                                    <th className="p-4">نام واحد</th>
                                    <th className="p-4">مدیر مسئول</th>
                                    <th className="p-4">محل استقرار</th>
                                    <th className="p-4">عملیات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {allDepartments.map(d => (
                                    <tr key={d.id} className="border-b hover:bg-slate-50">
                                        <td className="p-4 font-mono text-xs text-gray-400">#{d.id}</td>
                                        <td className="p-4 font-bold">{d.name}</td>
                                        <td className="p-4">{d.manager}</td>
                                        <td className="p-4">{d.location}</td>
                                        <td className="p-4">
                                            <button onClick={()=>handleEditDept(d)} className="text-blue-600 hover:underline">ویرایش</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
};

const ProfilePanel = ({ user, setUser, setAllUsers }) => {
    const [newPass, setNewPass] = useState('');
    const handleChangePass = () => {
        if (newPass.length < 4) return alert('رمز عبور باید حداقل ۴ کاراکتر باشد.');
        setAllUsers(prev => prev.map(u => u.id === user.id ? { ...u, password: newPass } : u));
        setUser({ ...user, password: newPass });
        alert('رمز عبور شما با موفقیت تغییر کرد.');
        setNewPass('');
    };

    return (
        <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mt-10 text-center">
            <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">{user.avatar}</div>
            <h2 className="text-xl font-bold mb-1">{user.name}</h2>
            <p className="text-slate-500 text-sm mb-6">{user.role}</p>

            <div className="text-right border-t pt-6">
                <label className="block text-sm font-bold mb-2">تغییر رمز عبور</label>
                <input className="w-full border p-3 rounded-lg text-sm mb-3" type="password" placeholder="رمز عبور جدید" value={newPass} onChange={e=>setNewPass(e.target.value)} />
                <button onClick={handleChangePass} className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold">ذخیره رمز جدید</button>
            </div>
        </div>
    );
};

const AgreementsPanel = ({ user, okrs, setOkrs, allDepartments, onNotify }) => {
    const [tab, setTab] = useState('incoming');
    const incoming = okrs.flatMap(okr => (okr.dependencies || []).filter(dep => dep.targetDeptId === user.deptId).map(dep => ({ ...dep, okrObj: okr })));
    const outgoing = okrs.filter(okr => okr.deptId === user.deptId).flatMap(okr => (okr.dependencies || []).map(dep => ({ ...dep, okrObj: okr })));

    const updateDepStatus = (okrId, depId, newStatus) => {
        const updatedOkrs = okrs.map(o => {
            if (o.id === okrId) {
                o.dependencies = o.dependencies.map(d => d.id === depId ? { ...d, status: newStatus } : d);
                if (newStatus === 'Approved') {
                    const newLogs = [...(o.logs || []), { date: getTimestamp(), user: user.name, action: 'امضای تفاهم‌نامه', details: 'توسط واحد مقصد تایید شد.' }];
                    o.logs = newLogs;
                    onNotify('dept_manager', o.deptId, 'تفاهم‌نامه امضا شد', `واحد ${user.name} درخواست شما را تایید کرد.`, { view: 'department', deptId: o.deptId });
                }
                if (newStatus === 'Rejected') {
                    const newLogs = [...(o.logs || []), { date: getTimestamp(), user: user.name, action: 'رد تفاهم‌نامه', details: 'توسط واحد مقصد رد شد.' }];
                    o.logs = newLogs;
                    onNotify('dept_manager', o.deptId, 'تفاهم‌نامه رد شد', `واحد ${user.name} درخواست شما را رد کرد.`, { view: 'department', deptId: o.deptId });
                }
            }
            return o;
        });
        setOkrs(updatedOkrs);
    };

    const confirmSignature = (okrId, depId) => {
        if (window.confirm("آیا از امضای این تعهدنامه و پذیرش مسئولیت آن اطمینان دارید؟")) {
            updateDepStatus(okrId, depId, 'Approved');
        }
    };

    const rejectSignature = (okrId, depId) => {
        if (window.confirm("آیا از رد کردن این تفاهم‌نامه اطمینان دارید؟")) {
            updateDepStatus(okrId, depId, 'Rejected');
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-800">مدیریت تفاهم‌نامه‌ها</h2>
                <div className="flex bg-slate-100 p-1 rounded-lg">
                    <button onClick={() => setTab('incoming')} className={`px-4 py-2 rounded-md text-sm font-bold transition ${tab==='incoming' ? 'bg-white shadow text-blue-600' : 'text-slate-500'}`}>درخواست‌های ورودی ({incoming.length})</button>
                    <button onClick={() => setTab('outgoing')} className={`px-4 py-2 rounded-md text-sm font-bold transition ${tab==='outgoing' ? 'bg-white shadow text-blue-600' : 'text-slate-500'}`}>درخواست‌های ارسالی ({outgoing.length})</button>
                </div>
            </div>
            <div className="grid gap-4">
                {(tab === 'incoming' ? incoming : outgoing).map((item, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-xl border-r-4 border-blue-500 shadow-sm flex justify-between">
                        <div>
                            <p className="font-bold">{item.description}</p>
                            <p className="text-xs text-slate-500">مربوط به: {allDepartments.find(d=>d.id===item.okrObj.deptId)?.name} - {item.okrObj.objective}</p>
                        </div>
                        {tab === 'incoming' && item.status === 'Pending' && (
                            <div className="flex gap-2">
                                <button onClick={()=>confirmSignature(item.okrObj.id, item.id)} className="bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700 transition">پذیرش و امضای تعهد</button>
                                <button onClick={()=>rejectSignature(item.okrObj.id, item.id)} className="bg-red-50 text-red-600 px-3 py-1 rounded text-xs hover:bg-red-100 transition border border-red-100">رد درخواست</button>
                            </div>
                        )}
                        {item.status !== 'Pending' && (
                            <span className={`text-xs font-bold px-2 py-1 rounded ${item.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {item.status === 'Approved' ? 'امضا شده توسط مقصد' : 'رد شده توسط مقصد'}
                            </span>
                        )}
                    </div>
                ))}
                {(tab === 'incoming' ? incoming : outgoing).length === 0 && <div className="text-center text-slate-400">موردی یافت نشد</div>}
            </div>
        </div>
    );
};

const OkrModal = ({ isOpen, onClose, currentOkr, setCurrentOkr, onSave, user, allDepartments, allUsers }) => {
    if (!isOpen || !currentOkr) return null;

    const [aiDraftPrompt, setAiDraftPrompt] = useState('');
    const [isAiLoading, setIsAiLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('form'); // form, history
    const [expandedKrIndex, setExpandedKrIndex] = useState(null);

    const deptName = allDepartments.find(d => d.id === currentOkr.deptId)?.name || 'نامشخص';
    const isLocked = currentOkr.status === 'Approved'; // Lock editing if approved

    const updateField = (field, val) => setCurrentOkr(prev => ({ ...prev, [field]: val }));
    const updateFact = (key) => setCurrentOkr(prev => ({ ...prev, facts: { ...prev.facts, [key]: !prev.facts[key] } }));

    const updateKr = (idx, field, val) => {
        const newKrs = [...currentOkr.krs];
        newKrs[idx][field] = val;
        updateField('krs', newKrs);
    };

    const addDependency = () => {
        const newDep = { id: Date.now(), targetDeptId: allDepartments[0].id, description: '', status: 'Pending', notified: false };
        updateField('dependencies', [...(currentOkr.dependencies || []), newDep]);
    };
    const updateDependency = (idx, field, val) => {
        const newDeps = [...(currentOkr.dependencies || [])];
        newDeps[idx][field] = val;
        updateField('dependencies', newDeps);
    };
    const removeDependency = (idx) => {
        const newDeps = [...(currentOkr.dependencies || [])].filter((_, i) => i !== idx);
        updateField('dependencies', newDeps);
    };

    const handleAiDraft = async () => {
        if (!aiDraftPrompt) return;
        setIsAiLoading(true);
        const userRoleName = user.role === 'ceo' ? 'مدیرعامل' : 'مدیر دپارتمان';

        const goalsContext = strategicGoals.map(g => `${g.id}: ${g.title}`).join('\n');

        const prompt = `شما یک مشاور حرفه‌ای OKR برای شرکت ساختمانی "پایا سازه" هستید.
        کاربر جاری "${userRoleName}" است.
        ایشان می‌خواهد: "${aiDraftPrompt}".

        لطفاً اقدامات زیر را انجام دهید:
        1. این نیت را به یک هدف (Objective) و ۲ تا ۳ نتیجه کلیدی (Key Results) کمی و قابل اندازه‌گیری تبدیل کنید.
        2. از لیست زیر، شماره (ID) هدف کلان استراتژیک که بیشترین هم‌راستایی با این هدف جدید را دارد انتخاب کن:
        ${goalsContext}
        3. هدف تولید شده را با متدولوژی FACTS ارزیابی کن. اگر هدف متمرکز است (Focus)، هم‌راستا است (Alignment)، تعهدآور است (Commitment)، قابل رهگیری است (Tracking) و جاه‌طلبانه است (Stretching)، مقدار true و در غیر این صورت false قرار بده.

        خروجی حتماً باید یک JSON معتبر باشد و تمام متن‌ها فارسی رسمی باشند.
        فرمت خروجی:
        {
            "objective": "string (Persian)",
            "krs": [{ "title": "string (Persian)", "target": number, "current": 0, "unit": "string (Persian)", "weight": 1 }],
            "linkedGoalId": number (از لیست بالا),
            "facts": {
                "focus": boolean,
                "alignment": boolean,
                "commitment": boolean,
                "tracking": boolean,
                "stretching": boolean
            }
        }`;

        const result = await callGemini(prompt);
        if (result) {
            try {
                const cleanResult = result.replace(/```json/g, '').replace(/```/g, '').trim();
                const parsed = JSON.parse(cleanResult);
                updateField('objective', parsed.objective);
                updateField('krs', parsed.krs.map(k => ({...k, owner: user.name})));
                if (parsed.linkedGoalId) updateField('linkedGoalId', parsed.linkedGoalId);

                // Update FACTS checkmarks
                if (parsed.facts) {
                    setCurrentOkr(prev => ({
                        ...prev,
                        facts: {
                            focus: parsed.facts.focus,
                            alignment: parsed.facts.alignment,
                            commitment: parsed.facts.commitment,
                            tracking: parsed.facts.tracking,
                            stretching: parsed.facts.stretching
                        }
                    }));
                }

            } catch(e) { alert('خطا در پردازش پاسخ هوش مصنوعی'); }
        }
        setIsAiLoading(false);
    };

    const handleValidateAndSave = async () => {
        // If already approved, skip full validation to allow quick progress updates
        if (isLocked) {
            onSave(currentOkr);
            return;
        }

        // Basic client validation
        if (!currentOkr.objective || currentOkr.krs.length === 0) {
            alert('لطفاً عنوان هدف و حداقل یک نتیجه کلیدی را وارد کنید.');
            return;
        }

        setIsAiLoading(true);
        const linkedGoalTitle = strategicGoals.find(g => g.id == currentOkr.linkedGoalId)?.title || "تعیین نشده";
        const krsText = currentOkr.krs.map(k => `- ${k.title} (هدف: ${k.target} ${k.unit})`).join('\n');

        const prompt = `
        شما ممیز ارشد OKR هستید. هدف زیر را برای شرکت "پایا سازه" بر اساس متد FACTS بررسی کنید.

        هدف: ${currentOkr.objective}
        نتایج کلیدی:
        ${krsText}
        هم‌راستایی استراتژیک: ${linkedGoalTitle}

        قوانین FACTS:
        1. Focus: آیا هدف متمرکز و محدود است؟
        2. Alignment: آیا با هدف استراتژیک انتخاب شده هم‌خوانی دارد؟
        3. Commitment: آیا لحن آن نشان‌دهنده تعهد است؟
        4. Tracking: آیا نتایج کلیدی کمی و دارای عدد (Target) هستند؟
        5. Stretching: آیا هدف به اندازه کافی چالشی است؟

        خروجی فقط JSON باشد:
        {
            "is_approved": boolean,
            "facts_check": {
                "focus": { "valid": boolean, "message": "پیام فارسی در صورت رد شدن" },
                "alignment": { "valid": boolean, "message": "پیام فارسی در صورت رد شدن" },
                "commitment": { "valid": boolean, "message": "پیام فارسی در صورت رد شدن" },
                "tracking": { "valid": boolean, "message": "پیام فارسی در صورت رد شدن" },
                "stretching": { "valid": boolean, "message": "پیام فارسی در صورت رد شدن" }
            }
        }
        `;

        const result = await callGemini(prompt);
        setIsAiLoading(false);

        if (result) {
            try {
                const cleanResult = result.replace(/```json/g, '').replace(/```/g, '').trim();
                const analysis = JSON.parse(cleanResult);

                // Update UI checkmarks
                setCurrentOkr(prev => ({
                    ...prev,
                    facts: {
                        focus: analysis.facts_check.focus.valid,
                        alignment: analysis.facts_check.alignment.valid,
                        commitment: analysis.facts_check.commitment.valid,
                        tracking: analysis.facts_check.tracking.valid,
                        stretching: analysis.facts_check.stretching.valid
                    }
                }));

                if (analysis.is_approved) {
                    onSave(currentOkr);
                } else {
                    let errorMsg = "لطفاً موارد زیر را اصلاح کنید تا OKR تایید شود:\n\n";
                    Object.keys(analysis.facts_check).forEach(key => {
                        if (!analysis.facts_check[key].valid) {
                            errorMsg += `❌ ${key.toUpperCase()}: ${analysis.facts_check[key].message}\n`;
                        }
                    });
                    alert(errorMsg);
                }
            } catch (e) {
                console.error(e);
                alert('خطا در ممیزی هوشمند. لطفاً مجدد تلاش کنید.');
            }
        }
    };

    return (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 font-[Vazirmatn]" dir="rtl">
            <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-2xl">
                <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
                    <div className="flex justify-between items-start mb-6 border-b pb-4">
                        <div>
                            <div className="flex gap-4 items-center">
                                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                    {currentOkr.id ? 'ویرایش هدف' : 'تعریف هدف جدید'}
                                    <span className="bg-blue-100 text-blue-700 text-sm px-2 py-1 rounded-lg font-normal">واحد {deptName}</span>
                                </h3>
                            </div>
                            <p className="text-xs text-gray-400 mt-1 mr-1">کاربر: {user.name}</p>
                        </div>
                        <div className="flex gap-4 items-center">
                            <div className="flex gap-4 ml-4">
                                <button onClick={()=>setActiveTab('form')} className={`text-sm font-bold pb-1 ${activeTab==='form' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-400'}`}>مشخصات هدف</button>
                                {currentOkr.id && <button onClick={()=>setActiveTab('history')} className={`text-sm font-bold pb-1 ${activeTab==='history' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-400'}`}>تاریخچه</button>}
                            </div>
                            <button onClick={onClose} className="text-slate-400 hover:text-red-500 text-2xl">&times;</button>
                        </div>
                    </div>

                    {activeTab === 'form' ? (
                        <>
                            {!isLocked && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                    <div className="bg-purple-50 p-3 rounded-xl border border-purple-100 flex gap-2 items-center">
                                        <span className="text-purple-600">✨</span>
                                        <input
                                            className="flex-1 bg-transparent text-sm outline-none placeholder-purple-300 text-purple-900"
                                            placeholder="تایپ کنید تا هوش مصنوعی بسازد (و هم‌راستایی را پیدا کند)..."
                                            value={aiDraftPrompt}
                                            onChange={e=>setAiDraftPrompt(e.target.value)}
                                            onKeyDown={e => e.key === 'Enter' && handleAiDraft()}
                                        />
                                        <button onClick={handleAiDraft} disabled={isAiLoading} className="text-xs bg-purple-600 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-purple-700 transition">{isAiLoading?'...':'تولید'}</button>
                                    </div>
                                    <div>
                                        <select className="w-full border rounded-xl p-3 text-sm bg-slate-50 font-bold text-slate-700 cursor-pointer hover:bg-slate-100" value={currentOkr.cycleId} onChange={e=>updateField('cycleId', e.target.value)}>
                                            <option value="">انتخاب دوره زمانی (اجباری)</option>
                                            {cycles.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                                        </select>
                                    </div>
                                </div>
                            )}
                            {isLocked && (
                                <div className="mb-4 p-2 bg-yellow-50 text-yellow-700 text-xs rounded border border-yellow-200">
                                    این هدف تایید شده است. تنها فیلد "عملکرد" (مقدار فعلی) برای پایش قابل تغییر است.
                                </div>
                            )}

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 mb-1">هم‌راستایی استراتژیک {isLocked && '(قفل شده)'}</label>
                                    <select disabled={isLocked} className={`w-full border rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none ${isLocked ? 'bg-gray-100 text-gray-500' : ''}`} value={currentOkr.linkedGoalId} onChange={e => updateField('linkedGoalId', e.target.value)}>
                                        <option value="">انتخاب هدف کلان ۱۴۰۵...</option>
                                        {strategicGoals.map(g => <option key={g.id} value={g.id}>{g.title}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 mb-1">هدف کیفی (Objective) {isLocked && '(قفل شده)'}</label>
                                    <input disabled={isLocked} className={`w-full border rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none ${isLocked ? 'bg-gray-100 text-gray-500' : ''}`} value={currentOkr.objective} onChange={e => updateField('objective', e.target.value)} />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-500 mb-1">اهمیت (وزن) هدف {isLocked && '(قفل شده)'}</label>
                                    <input disabled={isLocked} type="range" min="1" max="5" className="w-full mt-2" value={currentOkr.objWeight || 3} onChange={e=>updateField('objWeight', e.target.value)} />
                                    <div className="flex justify-between text-[10px] text-gray-400">
                                        <span>کم اهمیت</span>
                                        <span className="font-bold text-blue-600">{currentOkr.objWeight || 3}</span>
                                        <span>بسیار مهم</span>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-500 mb-1">نتایج کلیدی (KRs)</label>
                                    {currentOkr.krs.map((kr, idx) => (
                                        <div key={idx} className="border border-gray-200 rounded-lg p-3 bg-white mb-2">
                                            <div className="flex gap-2 items-center mb-2">
                                                <input disabled={isLocked} className={`flex-1 border rounded p-2 text-sm focus:border-blue-500 outline-none ${isLocked ? 'bg-gray-100 text-gray-500' : ''}`} placeholder="عنوان دستاورد" value={kr.title} onChange={e=>updateKr(idx, 'title', e.target.value)} />
                                                <button onClick={()=>setExpandedKrIndex(expandedKrIndex === idx ? null : idx)} className="text-blue-500 text-xs underline">{expandedKrIndex === idx ? 'بستن' : 'جزئیات'}</button>
                                                {!isLocked && <button onClick={()=>{const n=[...currentOkr.krs]; n.splice(idx,1); updateField('krs',n)}} className="text-red-400 hover:text-red-600">&times;</button>}
                                            </div>

                                            <div className="flex gap-2 items-center mb-2">
                                                <input disabled={isLocked} className={`w-20 border rounded p-1 text-xs text-center ${isLocked ? 'bg-gray-100 text-gray-500' : ''}`} placeholder="هدف" type="number" value={kr.target} onChange={e=>updateKr(idx, 'target', e.target.value)} />
                                                <input disabled={isLocked} className={`w-16 border rounded p-1 text-xs text-center ${isLocked ? 'bg-gray-100 text-gray-500' : 'bg-gray-50'}`} placeholder="واحد" value={kr.unit} onChange={e=>updateKr(idx, 'unit', e.target.value)} />
                                                {/* This field REMAINS ENABLED for monitoring */}
                                                <input className="w-20 border rounded p-1 text-xs text-center bg-blue-50 font-bold text-blue-600" placeholder="عملکرد" type="number" value={kr.current} onChange={e=>updateKr(idx, 'current', e.target.value)} />
                                            </div>

                                            {expandedKrIndex === idx && (
                                                <div className="mt-2 pt-2 border-t grid grid-cols-2 gap-2 animate-fade-in">
                                                    <div>
                                                        <label className="text-[10px] text-gray-500 block">متولی این دستاورد</label>
                                                        <select disabled={isLocked} className={`w-full border rounded p-1 text-xs ${isLocked ? 'bg-gray-100 text-gray-500' : ''}`} value={kr.owner} onChange={e=>updateKr(idx, 'owner', e.target.value)}>
                                                            <option value="">انتخاب...</option>
                                                            {allUsers.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}
                                                        </select>
                                                    </div>
                                                    <div>
                                                        <label className="text-[10px] text-gray-500 block">وزن (اهمیت)</label>
                                                        <input disabled={isLocked} type="number" className={`w-full border rounded p-1 text-xs ${isLocked ? 'bg-gray-100 text-gray-500' : ''}`} value={kr.weight || 1} onChange={e=>updateKr(idx, 'weight', e.target.value)} />
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                    {!isLocked && <button onClick={()=>updateField('krs', [...currentOkr.krs, {title:'', target:100, current:0, unit:'', weight:1, owner: user.name}])} className="text-xs text-blue-600 font-bold mt-1">+ افزودن KR جدید</button>}
                                </div>

                                {/* Dependencies Section */}
                                <div className="border-t pt-4 mt-4">
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="block text-xs font-bold text-orange-600">🤝 وابستگی‌های بین واحدی</label>
                                        {!isLocked && <button onClick={addDependency} className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded hover:bg-orange-200">+ درخواست تفاهم‌نامه</button>}
                                    </div>
                                    <div className="space-y-2">
                                        {(currentOkr.dependencies || []).map((dep, idx) => (
                                            <div key={idx} className="bg-orange-50 p-3 rounded-lg border border-orange-100 flex gap-2 items-start">
                                                <div className="flex-1 space-y-2">
                                                    <div className="flex gap-2">
                                                        <select disabled={isLocked} className={`border rounded p-1 text-xs bg-white ${isLocked ? 'text-gray-500' : ''}`} value={dep.targetDeptId} onChange={e=>updateDependency(idx, 'targetDeptId', parseInt(e.target.value))}>
                                                            {allDepartments.filter(d=>d.id !== currentOkr.deptId).map(d=><option key={d.id} value={d.id}>{d.name}</option>)}
                                                        </select>
                                                        <span className={`text-[10px] px-2 py-1 rounded self-center ${dep.status==='Approved'?'bg-green-200 text-green-800':'bg-gray-200 text-gray-600'}`}>{dep.status === 'Pending' ? 'پیش‌نویس' : dep.status === 'Approved' ? 'امضا شده' : 'رد شده'}</span>
                                                    </div>
                                                    <input disabled={isLocked} className={`w-full border rounded p-1 text-xs ${isLocked ? 'bg-gray-100' : ''}`} placeholder="شرح دقیق نیاز از واحد مقصد..." value={dep.description} onChange={e=>updateDependency(idx, 'description', e.target.value)} />
                                                </div>
                                                {!isLocked && <button onClick={()=>removeDependency(idx)} className="text-red-400 mt-1">&times;</button>}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {(user.role === 'strategy_admin' || user.role === 'ceo') && (
                                    <div className="bg-indigo-50 p-4 rounded-lg mt-4 border border-indigo-100">
                                        <label className="block text-xs font-bold text-indigo-800 mb-2">
                                            {user.role === 'ceo' ? 'پنل بازخورد مدیرعامل' : 'پنل تایید استراتژی'}
                                        </label>
                                        <div className="flex gap-2">
                                            {user.role === 'strategy_admin' && (
                                                <select className="border rounded p-2 text-xs flex-1 bg-white" value={currentOkr.status} onChange={e=>updateField('status', e.target.value)}>
                                                    <option value="Draft">پیش‌نویس</option>
                                                    <option value="Review">ارسال جهت بررسی</option>
                                                    <option value="Approved">تایید نهایی</option>
                                                    <option value="Rejected">نیازمند اصلاح</option>
                                                </select>
                                            )}
                                            <input className="flex-[2] border rounded p-2 text-xs bg-white" placeholder={user.role === 'ceo' ? 'نظر اصلاحی...' : 'توضیحات...'} value={currentOkr.comments} onChange={e=>updateField('comments', e.target.value)} />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="space-y-4">
                            <h4 className="text-sm font-bold text-gray-700">تاریخچه فعالیت‌ها و پایش‌ها</h4>
                            <div className="border-r-2 border-gray-200 pr-4 space-y-6">
                                {(currentOkr.logs || []).length === 0 ? <p className="text-gray-400 text-sm">هیچ سابقه‌ای ثبت نشده است.</p> :
                                [...(currentOkr.logs || [])].reverse().map((log, i) => (
                                    <div key={i} className="relative">
                                        <div className="absolute top-1 -right-[21px] w-3 h-3 bg-blue-500 rounded-full border-2 border-white"></div>
                                        <div className="text-xs text-gray-400 mb-1">{log.date} - توسط {log.user}</div>
                                        <div className="font-bold text-gray-800 text-sm">{log.action}</div>
                                        <div className="text-gray-600 text-xs mt-1 bg-gray-50 p-2 rounded">{log.details}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="w-full md:w-64 bg-slate-900 text-slate-300 p-6 border-r border-slate-700 overflow-y-auto">
                    <h4 className="text-white font-bold mb-4 flex items-center gap-2">🛡️ ممیزی FACTS</h4>
                    <p className="text-[10px] text-slate-400 mb-4 leading-relaxed">
                        این چک‌لیست توسط هوش مصنوعی و به صورت خودکار پر می‌شود.
                    </p>
                    <div className="space-y-3">
                        {['focus', 'alignment', 'commitment', 'tracking', 'stretching'].map(key => (
                            <label key={key} className="flex items-center gap-3 p-2 bg-slate-800 rounded transition opacity-80 hover:opacity-100">
                                <div className={`w-4 h-4 rounded flex items-center justify-center ${currentOkr.facts?.[key] ? 'bg-green-500' : 'bg-red-500'}`}>
                                    {currentOkr.facts?.[key] && <span className="text-white text-xs">✓</span>}
                                </div>
                                <span className="capitalize text-sm font-medium text-white">{key}</span>
                            </label>
                        ))}
                    </div>
                    <div className="mt-8 pt-6 border-t border-slate-700">
                        <button
                            onClick={handleValidateAndSave}
                            disabled={isAiLoading}
                            className={`w-full text-white font-bold py-3 rounded-xl shadow-lg transition flex items-center justify-center gap-2 ${isAiLoading ? 'bg-slate-600' : 'bg-blue-600 hover:bg-blue-500'}`}
                        >
                            {isAiLoading ? 'در حال بررسی...' : (isLocked ? 'ذخیره پایش' : 'بررسی هوشمند و ثبت')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Main App Component ---

export default function App() {
    const [allUsers, setAllUsers] = useState(initialUsers);
    const [allDepartments, setAllDepartments] = useState(initialDepartments);
    const [user, setUser] = useState(null);
    const [view, setView] = useState('login');
    const [selectedDeptId, setSelectedDeptId] = useState(null);
    const [okrs, setOkrs] = useState([]);
    const [notifications, setNotifications] = useState([]);

    // UI States
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentOkr, setCurrentOkr] = useState(null);
    const [showNotifPanel, setShowNotifPanel] = useState(false);

    // Initial Load
    useEffect(() => {
        const link = document.createElement('link');
        link.href = "https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css";
        link.rel = "stylesheet";
        document.head.appendChild(link);

        const savedOkrs = localStorage.getItem('psp_okrs_v6');
        if (savedOkrs) setOkrs(JSON.parse(savedOkrs));

        const savedNotifs = localStorage.getItem('psp_notifs');
        if (savedNotifs) setNotifications(JSON.parse(savedNotifs));

        const savedUsers = localStorage.getItem('psp_users');
        if (savedUsers) setAllUsers(JSON.parse(savedUsers));

        const savedDepts = localStorage.getItem('psp_depts');
        if (savedDepts) setAllDepartments(JSON.parse(savedDepts));

        return () => { document.head.removeChild(link); }
    }, []);

    // Persistence
    useEffect(() => { if(okrs.length > 0) localStorage.setItem('psp_okrs_v6', JSON.stringify(okrs)); }, [okrs]);
    useEffect(() => { if(notifications.length > 0) localStorage.setItem('psp_notifs', JSON.stringify(notifications)); }, [notifications]);
    useEffect(() => { localStorage.setItem('psp_users', JSON.stringify(allUsers)); }, [allUsers]);
    useEffect(() => { localStorage.setItem('psp_depts', JSON.stringify(allDepartments)); }, [allDepartments]);

    // --- Actions ---

    const sendNotification = (toRole, toDeptId, title, message, linkPayload) => {
        const newNotif = {
            id: Date.now(),
            toRole, toDeptId, title, message, linkPayload,
            read: false,
            date: new Date().toISOString()
        };
        setNotifications(prev => [newNotif, ...prev]);
    };

    const handleLogin = (u, p) => {
        const foundUser = allUsers.find(usr => usr.username === u && usr.password === p);
        if (foundUser) {
            setUser(foundUser);
            setView('dashboard');
        } else {
            alert('نام کاربری یا رمز عبور اشتباه است.');
        }
    };

    const handleSaveOkr = (okrData) => {
        const timestamp = getTimestamp();
        let finalStatus = okrData.status;
        const originalOkr = okrs.find(o => o.id === okrData.id);
        const newLogs = [...(okrData.logs || [])];

        if (!originalOkr) {
            newLogs.push({ date: timestamp, user: user.name, action: 'ایجاد هدف', details: 'هدف جدید تعریف شد.' });
        } else {
            if (originalOkr.status !== finalStatus) {
                newLogs.push({ date: timestamp, user: user.name, action: 'تغییر وضعیت', details: `وضعیت از ${originalOkr.status} به ${finalStatus} تغییر یافت.` });
            }
            const progressChanged = JSON.stringify(originalOkr.krs.map(k=>k.current)) !== JSON.stringify(okrData.krs.map(k=>k.current));
            if (progressChanged) {
                newLogs.push({ date: timestamp, user: user.name, action: 'پایش دوره‌ای', details: 'مقادیر پیشرفت به‌روزرسانی شد.' });
            }
            if (originalOkr.status === 'Approved') {
                const isStructuralChange = originalOkr.objective !== okrData.objective ||
                    JSON.stringify(originalOkr.krs.map(k=>({t:k.title, g:k.target}))) !== JSON.stringify(okrData.krs.map(k=>({t:k.title, g:k.target})));

                if (isStructuralChange) {
                    finalStatus = 'Review';
                    newLogs.push({ date: timestamp, user: user.name, action: 'بازنگری اجباری', details: 'هدف به دلیل تغییر ساختاری نیاز به تایید مجدد دارد.' });
                    alert('توجه: به دلیل تغییر در ساختار هدف، وضعیت به "در حال بررسی" تغییر یافت.');
                }
            }
        }

        const finalOkr = { ...okrData, status: finalStatus, logs: newLogs };

        if (finalStatus === 'Review' && (!originalOkr || originalOkr.status !== 'Review')) {
            sendNotification('strategy_admin', null, 'بررسی OKR', `واحد ${allDepartments.find(d=>d.id===finalOkr.deptId).name} اهداف خود را به‌روزرسانی کرد.`, { view: 'department', deptId: finalOkr.deptId });
        }

        if (finalOkr.id) {
            setOkrs(prev => prev.map(o => o.id === finalOkr.id ? finalOkr : o));
        } else {
            setOkrs(prev => [...prev, { ...finalOkr, id: Date.now() }]);
        }
        setIsModalOpen(false);
    };

    const getDeptOkrCount = (deptId) => okrs.filter(o => o.deptId === deptId).length;

    // --- Main Layout ---

    if (view === 'login' || !user) return <LoginScreen onLogin={handleLogin} allUsers={allUsers} />;

    const accessibleDepartments = (user.role === 'strategy_admin' || user.role === 'ceo')
        ? allDepartments
        : allDepartments.filter(d => d.id === user.deptId);

    const myNotifs = notifications.filter(n => {
        if (n.toRole === user.role) {
            if (user.deptId === 0) return true;
            if (n.toDeptId === user.deptId) return true;
        }
        return false;
    });

    const totalProgress = okrs.length ? Math.round(okrs.reduce((a, b) => a + (b.krs.reduce((x, y) => x + (y.current/y.target)*100, 0)/(b.krs.length||1)), 0) / okrs.length) : 0;

    return (
        <div className="min-h-screen flex flex-col md:flex-row font-[Vazirmatn] bg-slate-50" dir="rtl">
            <aside className="w-full md:w-64 bg-white border-l h-screen sticky top-0 overflow-y-auto z-20 flex flex-col shadow-lg">
                <div className="p-6 border-b bg-slate-900 text-white">
                    <h1 className="font-black text-xl">پایا سازه <span className="text-xs font-normal text-slate-400 block mt-1">OKR System v6.0</span></h1>
                </div>

                <div className="p-4 bg-slate-50 border-b flex items-center gap-3 cursor-pointer hover:bg-slate-100 transition" onClick={()=>setView('profile')}>
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">{user.avatar}</div>
                    <div className="overflow-hidden">
                        <div className="font-bold text-sm truncate">{user.name}</div>
                        <div className="text-xs text-slate-500 truncate">
                            {user.role === 'ceo' ? 'مدیرعامل' : user.role === 'strategy_admin' ? 'مدیر استراتژی' : 'مدیر دپارتمان'}
                        </div>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    <button onClick={() => { setView('dashboard'); setSelectedDeptId(null); }} className={`w-full text-right px-4 py-3 rounded-xl flex items-center gap-3 font-bold transition ${view === 'dashboard' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-100'}`}>
                        <span>📊</span> داشبورد کلان
                    </button>
                    {(user.role === 'strategy_admin' || user.role === 'ceo') && (
                        <button onClick={() => { setView('ceoReport'); setSelectedDeptId(null); }} className={`w-full text-right px-4 py-3 rounded-xl flex items-center gap-3 font-bold transition ${view === 'ceoReport' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-100'}`}>
                            <span>💎</span> گزارش مدیرعامل
                        </button>
                    )}
                    <button onClick={() => { setView('agreements'); }} className={`w-full text-right px-4 py-3 rounded-xl flex items-center gap-3 font-bold transition ${view === 'agreements' ? 'bg-orange-50 text-orange-700' : 'text-slate-500 hover:bg-slate-100'}`}>
                        <span>🤝</span> تفاهم‌نامه‌ها
                    </button>
                    {user.role === 'strategy_admin' && (
                        <button onClick={() => { setView('admin'); }} className={`w-full text-right px-4 py-3 rounded-xl flex items-center gap-3 font-bold transition ${view === 'admin' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-500 hover:bg-slate-100'}`}>
                            <span>👤</span> مدیریت کاربران
                        </button>
                    )}

                    <div className="pt-6 pb-2 px-4 text-xs font-bold text-slate-400 uppercase">واحدهای سازمانی</div>
                    <div className="space-y-1">
                        {accessibleDepartments.map(dept => (
                            <button
                                key={dept.id}
                                onClick={() => { setSelectedDeptId(dept.id); setView('department'); }}
                                className={`w-full text-right px-4 py-2 rounded-lg text-sm transition flex justify-between items-center ${selectedDeptId === dept.id ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
                            >
                                <span>{dept.name}</span>
                                <span className="text-[10px] bg-gray-200 text-gray-700 px-1.5 py-0.5 rounded-full">({getDeptOkrCount(dept.id)})</span>
                            </button>
                        ))}
                    </div>
                </nav>
                <div className="p-4 border-t">
                    <button onClick={()=>setUser(null)} className="text-red-500 text-sm font-bold w-full text-right px-4 hover:bg-red-50 py-2 rounded-lg transition">خروج از حساب</button>
                </div>
            </aside>

            {/* Content */}
            <main className="flex-1 p-4 md:p-10 relative overflow-x-hidden">
                <div className="flex justify-between items-center mb-6">
                    <div className="text-sm text-slate-400">امروز: {getTimestamp()}</div>
                    <div className="relative">
                        <button onClick={() => setShowNotifPanel(!showNotifPanel)} className="p-2 bg-white rounded-full shadow-sm hover:shadow text-slate-600 relative">
                            🔔
                            {myNotifs.filter(n=>!n.read).length > 0 && <span className="absolute top-0 left-0 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full animate-pulse">{myNotifs.filter(n=>!n.read).length}</span>}
                        </button>

                        {showNotifPanel && (
                            <div className="absolute left-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
                                <div className="p-3 border-b bg-gray-50 text-sm font-bold text-slate-700">اعلان‌ها</div>
                                <div className="max-h-64 overflow-y-auto">
                                    {myNotifs.length === 0 ? <p className="p-4 text-xs text-center text-gray-400">اعلان جدیدی نیست</p> :
                                    myNotifs.map(n => (
                                        <div key={n.id} onClick={() => {
                                            if (n.linkPayload) {
                                                setView(n.linkPayload.view);
                                                if (n.linkPayload.deptId) setSelectedDeptId(n.linkPayload.deptId);
                                            }
                                            setShowNotifPanel(false);
                                        }} className="p-3 border-b hover:bg-blue-50 cursor-pointer transition">
                                            <div className="flex justify-between mb-1">
                                                <span className="font-bold text-xs text-blue-800">{n.title}</span>
                                                <span className="text-[10px] text-gray-400">{new Date(n.date).toLocaleTimeString('fa-IR')}</span>
                                            </div>
                                            <p className="text-xs text-slate-600 leading-relaxed">{n.message}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {view === 'admin' && <AdminPanel allUsers={allUsers} setAllUsers={setAllUsers} allDepartments={allDepartments} setAllDepartments={setAllDepartments} />}
                {view === 'profile' && <ProfilePanel user={user} setUser={setUser} setAllUsers={setAllUsers} />}

                {view === 'dashboard' && (
                    <div className="animate-fade-in space-y-8">
                        <h2 className="text-2xl font-bold text-slate-800">داشبورد وضعیت سازمان</h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white p-6 rounded-2xl shadow-sm border-r-4 border-blue-500 relative overflow-hidden">
                                <span className="text-slate-500 text-sm font-bold">پیشرفت کل سازمان</span>
                                <div className="text-4xl font-black text-slate-800 mt-3">{totalProgress}%</div>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border-r-4 border-orange-500 relative overflow-hidden">
                                <span className="text-slate-500 text-sm font-bold">تفاهم‌نامه‌های باز</span>
                                <div className="text-4xl font-black text-slate-800 mt-3">
                                    {okrs.flatMap(o=>o.dependencies || []).filter(d=>d.status==='Pending').length}
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border-r-4 border-purple-500 relative overflow-hidden">
                                <span className="text-slate-500 text-sm font-bold">تعداد اهداف فعال</span>
                                <div className="text-4xl font-black text-slate-800 mt-3">{okrs.length}</div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-80">
                            <div className="md:col-span-2">
                                <DepartmentChart okrs={okrs} departments={allDepartments} />
                            </div>
                            <div className="md:col-span-1">
                                <TrendChart currentProgress={totalProgress} />
                            </div>
                        </div>
                    </div>
                )}

                {view === 'ceoReport' && (
                    <div className="space-y-8 animate-fade-in bg-white rounded-3xl p-8 shadow-sm border border-gray-200 min-h-screen">
                        <div className="flex justify-between items-end border-b pb-6">
                            <div>
                                <h2 className="text-3xl font-black text-gray-800 tracking-tight">گزارش راهبردی مدیرعامل</h2>
                                <p className="text-gray-500 mt-2">پایش اهداف سند ۱۴۰۵ - دوره ۴ ماهه جاری</p>
                            </div>
                            <button onClick={() => setView('dashboard')} className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition">بازگشت</button>
                        </div>

                        <div className="grid grid-cols-1 gap-6">
                            {strategicGoals.map(goal => {
                                const linked = okrs.filter(o => o.linkedGoalId == goal.id);
                                const p = linked.length ? Math.round(linked.reduce((acc, okr) => {
                                    return acc + (okr.krs.reduce((kAcc, kr) => kAcc + Math.min(100, (kr.current / kr.target) * 100), 0) / (okr.krs.length || 1));
                                }, 0) / linked.length) : 0;

                                const contributingDepts = [...new Set(linked.map(o => {
                                    const d = allDepartments.find(d => d.id === o.deptId);
                                    return d ? d.name : '';
                                }))];

                                return (
                                    <div key={goal.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-1.5 h-full bg-blue-600"></div>
                                        <div className="flex flex-col md:flex-row gap-6">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">هدف کلان #{goal.id}</span>
                                                    <h3 className="font-bold text-lg text-gray-900">{goal.title}</h3>
                                                </div>
                                                <p className="text-gray-600 text-sm leading-relaxed mb-4">{goal.desc}</p>

                                                <div className="flex flex-wrap gap-2 mt-2">
                                                    {contributingDepts.length > 0 ? (
                                                        contributingDepts.map((d, i) => (
                                                            <span key={i} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded border">{d}</span>
                                                        ))
                                                    ) : (
                                                        <span className="text-[10px] text-red-400 italic bg-red-50 px-2 py-1 rounded">بدون OKR متصل</span>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="w-full md:w-48 flex flex-col justify-center items-center border-r pr-6 border-gray-100">
                                                <div className="text-3xl font-black text-blue-800">{p}٪</div>
                                                <div className="text-xs text-gray-400 mb-2">تحقق استراتژیک</div>
                                                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                                                    <div className="h-full bg-blue-600" style={{width: `${p}%`}}></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {view === 'agreements' && <AgreementsPanel user={user} okrs={okrs} setOkrs={setOkrs} allDepartments={allDepartments} onNotify={sendNotification} />}

                {view === 'department' && selectedDeptId && (
                    <div className="space-y-6 animate-fade-in">
                        <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-800">واحد {allDepartments.find(d=>d.id===selectedDeptId).name}</h2>
                                <p className="text-sm text-slate-500 mt-1">مدیر: {allDepartments.find(d=>d.id===selectedDeptId).manager}</p>
                            </div>
                            {(user.role === 'strategy_admin' || user.role === 'ceo' || user.deptId === selectedDeptId) && (
                                <button
                                    onClick={() => {
                                        setCurrentOkr({
                                            deptId: selectedDeptId,
                                            cycleId: getAutoCycleId(),
                                            objective: '',
                                            linkedGoalId: '',
                                            krs: [{ title: '', target: 100, current: 0, unit: '%' }],
                                            status: 'Draft',
                                            facts: { focus: false, alignment: false, commitment: false, tracking: false, stretching: false },
                                            comments: '',
                                            dependencies: [],
                                            logs: []
                                        });
                                        setIsModalOpen(true);
                                    }}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-200 transition"
                                >
                                    + هدف جدید
                                </button>
                            )}
                        </div>

                        {okrs.filter(o => o.deptId === selectedDeptId).map(okr => (
                            <div key={okr.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 relative overflow-hidden group hover:shadow-md transition">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <div className="flex gap-2 mb-2 items-center flex-wrap">
                                            <span className={`text-[10px] px-2 py-1 rounded font-bold ${okr.status==='Approved'?'bg-green-100 text-green-700':okr.status==='Rejected'?'bg-red-100 text-red-700':'bg-yellow-100 text-yellow-700'}`}>
                                                {okr.status === 'Approved' ? 'تایید نهایی' : okr.status === 'Draft' ? 'پیش‌نویس' : okr.status === 'Review' ? 'در حال بررسی' : 'نیازمند اصلاح'}
                                            </span>
                                            {okr.cycleId && <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded border">{cycles.find(c=>c.id===okr.cycleId)?.title || okr.cycleId}</span>}
                                            {(okr.dependencies || []).length > 0 && (
                                                <span className="text-[10px] bg-orange-100 text-orange-700 px-2 py-1 rounded font-bold flex items-center gap-1">
                                                    🤝 {(okr.dependencies || []).filter(d=>d.status==='Approved').length}/{(okr.dependencies || []).length} تفاهم
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="font-bold text-lg text-slate-800">{okr.objective}</h3>
                                    </div>
                                    {(user.role === 'strategy_admin' || user.role === 'ceo' || user.deptId === selectedDeptId) && (
                                        <button onClick={()=>{setCurrentOkr(okr); setIsModalOpen(true);}} className="text-blue-600 text-sm font-bold hover:bg-blue-50 px-3 py-1 rounded transition">
                                            {user.role === 'ceo' ? 'مشاهده / نظر' : 'ویرایش / پایش'}
                                        </button>
                                    )}
                                </div>

                                {okr.comments && <div className="bg-yellow-50 p-3 rounded text-xs text-yellow-800 mb-4 border border-yellow-100 font-bold">💬 پیام استراتژی/مدیرعامل: {okr.comments}</div>}

                                <div className="space-y-3">
                                    {okr.krs.map((kr, idx) => {
                                        const p = Math.min(100, (kr.current / kr.target) * 100);
                                        return (
                                            <div key={idx}>
                                                <div className="flex justify-between text-xs mb-1 text-slate-600">
                                                    <span>{kr.title} <span className="text-[10px] text-slate-400">({kr.unit})</span></span>
                                                    <span className="font-mono font-bold">{kr.current} / {kr.target}</span>
                                                </div>
                                                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                                    <div className="h-full bg-blue-500 rounded-full transition-all duration-500" style={{width: `${p}%`}}></div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        ))}
                        {okrs.filter(o => o.deptId === selectedDeptId).length === 0 && (
                            <div className="text-center py-20 text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl">هنوز هدفی تعریف نشده است.</div>
                        )}
                    </div>
                )}

            </main>

            <OkrModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                currentOkr={currentOkr}
                setCurrentOkr={setCurrentOkr}
                onSave={handleSaveOkr}
                user={user}
                allDepartments={allDepartments}
                allUsers={allUsers}
            />
        </div>
    );
}
