import React, { useState, useEffect } from 'react';
import { 
  Bell, LogOut, Search, User, Users, Calendar, 
  CreditCard, FileText, Settings, Target, 
  ChevronRight, ArrowUpRight, Plus, Play, CheckCircle,
  FileCheck, History, ShieldCheck, UserCog,
  Clock, Umbrella, Receipt, BarChart2,
  X, ChevronDown, UserPlus, Eye, Edit2, Trash2, 
  Upload, Download, ArrowLeft, Filter, RotateCcw, 
  MessageSquare, AlertTriangle, Star, Save
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell,
  BarChart, Bar
} from 'recharts';

// Mock Data
const attendanceData = [
  { name: 'Mon', present: 140, late: 10 },
  { name: 'Tue', present: 135, late: 15 },
  { name: 'Wed', present: 138, late: 12 },
  { name: 'Thu', present: 130, late: 20 },
  { name: 'Fri', present: 125, late: 15 },
  { name: 'Sat', present: 0, late: 0 },
  { name: 'Sun', present: 0, late: 0 },
];

const departmentData = [
  { name: 'IT', value: 25, color: '#3498db' },
  { name: 'HR', value: 15, color: '#e74c3c' },
  { name: 'Finance', value: 20, color: '#f1c40f' },
  { name: 'Marketing', value: 20, color: '#2980b9' },
  { name: 'Operations', value: 20, color: '#27ae60' },
];

const payrollData = [
  { month: 'JAN', cost: 350000 },
  { month: 'FEB', cost: 370000 },
  { month: 'MAR', cost: 360000 },
  { month: 'APR', cost: 380000 },
  { month: 'MAY', cost: 390000 },
  { month: 'JUN', cost: 400000 },
  { month: 'JUL', cost: 410000 },
  { month: 'AUG', cost: 420000 },
  { month: 'SEP', cost: 430000 },
  { month: 'OCT', cost: 440000 },
  { month: 'NOV', cost: 450000 },
  { month: 'DEC', cost: 460000 },
];

const attendanceLogs = [
  { name: 'Juan Dela Cruz', time: '08:30 AM', status: 'On Time', color: 'bg-teal-100 text-teal-700' },
  { name: 'Maria Santos', time: '08:30 AM', status: 'Late', color: 'bg-orange-100 text-orange-700' },
  { name: 'Jose Rizal', time: '08:30 AM', status: 'Late', color: 'bg-orange-100 text-orange-700' },
  { name: 'Ana Reyes', time: '08:30 AM', status: 'Present', color: 'bg-teal-100 text-teal-700' },
];

// Initial data moved to state within App component

const activities = [
  { text: 'Payroll processed for March 1-15, 2026', time: 'Just now', user: 'ohadmin', icon: <FileText size={18} /> },
  { text: 'Payroll processed for March 1-15, 2026', time: 'Just now', user: 'ohadmin', icon: <FileText size={18} /> },
  { text: 'New employee added', time: 'Just now', user: 'ohadmin', icon: <User size={18} /> },
  { text: 'Payroll processed', time: 'Just now', user: 'ohadmin', icon: <FileText size={18} /> },
  { text: 'Leave request approved', time: 'Just now', user: 'ohadmin', icon: <CheckCircle size={18} /> },
  { text: 'Performance review completed', time: 'Just now', user: 'ohadmin', icon: <Target size={18} /> },
  { text: 'System settings updated', time: 'Just now', user: 'ohadmin', icon: <Settings size={18} /> },
];

// Modal Components
const EditAttendanceModal = ({ isOpen, onClose, attendance }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-8 pb-0 flex items-center gap-4 relative">
          <div className="bg-[#f39c12]/10 p-3 rounded-2xl">
            <div className="bg-[#f39c12] rounded-full p-2 flex items-center justify-center">
              <Edit2 size={24} className="text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-extrabold text-[#2c3e50]">Manual Override - Edit Attendance</h2>
          <button onClick={onClose} className="absolute top-8 right-8 text-gray-400 hover:text-gray-600 transition-colors">
            <X size={28} />
          </button>
        </div>
        <form className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600 ml-1">Employee</label>
            <input 
              type="text" 
              className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] outline-none text-[#2c3e50] font-bold transition-all"
              defaultValue={attendance?.name}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600 ml-1">Date</label>
            <div className="relative">
              <input 
                type="date" 
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] outline-none text-[#2c3e50] font-bold transition-all"
                defaultValue="2026-03-21"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">Check-in Time</label>
              <div className="relative">
                <input 
                  type="text" 
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] outline-none text-[#2c3e50] font-bold transition-all"
                  defaultValue={attendance?.checkIn ? `${attendance.checkIn} AM` : "8:30 AM"}
                />
                <Clock size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">Check-out Time</label>
              <div className="relative">
                <input 
                  type="text" 
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] outline-none text-[#2c3e50] font-bold transition-all"
                  defaultValue={attendance?.checkOut ? `${attendance.checkOut} PM` : "5:30 PM"}
                />
                <Clock size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
          </div>
          <button 
            type="submit" 
            onClick={(e) => { e.preventDefault(); onClose(); }}
            className="w-full bg-[#34495e] text-white py-5 rounded-[1.5rem] text-2xl font-black flex items-center justify-center gap-4 hover:bg-[#2c3e50] transition-all shadow-xl group mt-4"
          >
            <Save size={28} className="text-[#f39c12] group-hover:scale-110 transition-transform" />
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

const BulkUploadModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-8 pb-0 flex items-center gap-4 relative">
          <div className="bg-[#f39c12]/10 p-3 rounded-2xl">
            <div className="bg-[#f39c12] rounded-full p-2 flex items-center justify-center">
              <Upload size={24} className="text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-extrabold text-[#2c3e50]">Bulk Upload Attendance</h2>
          <button onClick={onClose} className="absolute top-8 right-8 text-gray-400 hover:text-gray-600 transition-colors">
            <X size={28} />
          </button>
        </div>
        <div className="p-8 space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Select CSV File</label>
            <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 bg-gray-50">
              <button className="px-6 py-2 bg-white border border-gray-200 rounded-lg text-sm font-bold shadow-sm hover:bg-gray-100 transition-colors">Choose File</button>
              <span className="text-gray-400 text-sm font-medium">No File Chosen</span>
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Sample Format</label>
            <div className="bg-[#34495e] p-6 rounded-2xl text-white font-mono text-xs space-y-1">
              <div className="text-gray-400 uppercase tracking-widest mb-2 font-black">EmployeeID,Date,CheckIn,CheckOut</div>
              <div className="font-bold">EMP-001,2026-03-17,08:30,18:15</div>
            </div>
          </div>
          <button className="w-full bg-[#34495e] text-white py-4 rounded-xl text-lg font-bold flex items-center justify-center gap-3 hover:bg-[#2c3e50] transition-all shadow-lg hover:shadow-xl group">
            <Upload size={20} className="text-[#f39c12] group-hover:scale-110 transition-transform" />
            Upload Attendance
          </button>
        </div>
      </div>
    </div>
  );
};

const WelcomeHeader = () => (
  <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 flex justify-between items-center transform hover:scale-[1.005] transition-transform duration-300">
    <div className="space-y-1">
      <h1 className="text-3xl font-extrabold text-[#2c3e50]">Good morning, OH Admin!</h1>
      <p className="text-gray-500 text-lg font-medium">You have full administrator access to Altivra HR</p>
    </div>
    <div className="bg-[#ecf0f1] flex items-center gap-4 px-8 py-4 rounded-2xl shadow-sm border border-gray-200">
      <div className="bg-[#f39c12] p-2.5 rounded-xl text-white shadow-md">
        <Settings size={28} className="animate-spin-slow" />
      </div>
      <span className="text-xl font-bold text-[#34495e]">Administrator</span>
    </div>
  </div>
);

const AttendanceMonitoring = ({ onBack }) => {
  const [view, setView] = useState('daily');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedAttendance, setSelectedAttendance] = useState(null);
  const departments = ['IT', 'HR', 'Finance', 'Marketing', 'Operations'];
  const employeesList = ['Juan Dela Cruz', 'Maria Santos', 'Jose Rizal', 'Ana Reyes', 'Pedro Santos'];

  const handleEdit = (rec) => {
    setSelectedAttendance(rec);
    setShowEditModal(true);
  };

  const attendanceRecords = [
    { name: 'Juan Dela Cruz', date: 'Mar. 21, 2026', checkIn: '9:30', checkOut: '6:30', totalHours: '9.7', late: '0', status: 'Present' },
    { name: 'Maria Santos', date: 'Mar. 21, 2026', checkIn: '9:30', checkOut: '6:30', totalHours: '9.7', late: '0', status: 'Late' },
    { name: 'Jose Rizal', date: 'Mar. 21, 2026', checkIn: '9:30', checkOut: '6:30', totalHours: '9.7', late: '0', status: 'Late' },
    { name: 'Ana Reyes', date: 'Mar. 21, 2026', checkIn: '9:30', checkOut: '6:30', totalHours: '9.7', late: '0', status: 'Present' },
    { name: 'Pedro Santos', date: 'Mar. 21, 2026', checkIn: '9:30', checkOut: '6:30', totalHours: '0', late: '0', status: 'Absent' },
    { name: 'Juan Dela Cruz', date: 'Mar. 21, 2026', checkIn: '9:30', checkOut: '6:30', totalHours: '9.7', late: '0', status: 'Present' },
    { name: 'Maria Santos', date: 'Mar. 21, 2026', checkIn: '9:30', checkOut: '6:30', totalHours: '9.7', late: '0', status: 'Present' },
  ];

  const stats = [
    { label: 'Total Present', value: '10', sub: 'out of 156 employees' },
    { label: 'Late', value: '4', sub: 'avg 12 min late' },
    { label: 'Absent', value: '1', sub: 'without leave' },
    { label: 'Overtime', value: '24.6', sub: 'total hours' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-[#f39c12] transition-colors font-bold group"
      >
        <div className="bg-[#f39c12] p-2 rounded-full text-white group-hover:scale-110 transition-transform shadow-md">
          <ArrowLeft size={18} />
        </div>
        <span>Back to Dashboard</span>
      </button>

      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-black text-[#2c3e50] tracking-tight">Attendance Monitoring</h1>
        <div className="bg-white p-1.5 rounded-2xl shadow-md border border-gray-100 flex gap-1">
          {['daily', 'weekly', 'monthly'].map((v) => (
            <button 
              key={v}
              onClick={() => setView(v)}
              className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                view === v ? 'bg-[#34495e] text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50'
              }`}
            >
              {v} View
            </button>
          ))}
        </div>
      </div>

      <div 
        onClick={() => setShowUploadModal(true)}
        className="bg-white border-4 border-dashed border-[#f39c12]/30 rounded-[2.5rem] p-12 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-orange-50/50 transition-colors group"
      >
        <div className="bg-[#34495e] p-4 rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform">
          <Upload size={32} />
        </div>
        <div className="text-center">
          <h3 className="text-xl font-black text-[#2c3e50]">Bulk Upload Attendance</h3>
          <p className="text-gray-500 font-bold">Click to upload CSV file (biometric integration coming soon)</p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[2rem] shadow-lg border border-gray-100">
        <div className="grid grid-cols-4 gap-8 items-end">
          <div className="space-y-3">
            <label className="text-sm font-black text-[#34495e] uppercase tracking-widest ml-1">Date Range</label>
            <div className="flex items-center gap-3">
              <input type="date" className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 font-bold text-sm outline-none focus:ring-2 focus:ring-[#f39c12] transition-all" defaultValue="2026-03-21" />
              <span className="text-gray-400 font-bold">To</span>
              <input type="date" className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 font-bold text-sm outline-none focus:ring-2 focus:ring-[#f39c12] transition-all" defaultValue="2026-03-21" />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-black text-[#34495e] uppercase tracking-widest ml-1">Department</label>
            <div className="relative">
              <select className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                <option>All Departments</option>
                {departments.map(d => <option key={d}>{d}</option>)}
              </select>
              <ChevronDown size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-black text-[#34495e] uppercase tracking-widest ml-1">Employee</label>
            <div className="relative">
              <select className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                <option>All Employees</option>
                {employeesList.map(e => <option key={e}>{e}</option>)}
              </select>
              <ChevronDown size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="flex gap-3">
            <button className="flex-1 bg-[#34495e] text-white py-3 rounded-xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-[#2c3e50] transition-all shadow-md">
              <Filter size={16} />
              Apply Filter
            </button>
            <button className="px-5 bg-gray-100 text-gray-600 py-3 rounded-xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-gray-200 transition-all">
              <RotateCcw size={16} />
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[2rem] shadow-lg border border-gray-100 text-center space-y-2 group hover:shadow-xl transition-all duration-300">
            <div className="text-[10px] font-black text-[#94a3b8] uppercase tracking-[0.2em]">{stat.label}</div>
            <div className="text-5xl font-black text-[#2c3e50] tracking-tighter group-hover:scale-110 transition-transform">{stat.value}</div>
            <div className="text-xs font-bold text-[#94a3b8]">{stat.sub}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-8">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[#94a3b8] font-black text-xs uppercase tracking-[0.2em] border-b border-gray-100">
                <th className="pb-8 px-6">Employee</th>
                <th className="pb-8 px-6">Date</th>
                <th className="pb-8 px-6 text-center">Check-in</th>
                <th className="pb-8 px-6 text-center">Check-out</th>
                <th className="pb-8 px-6 text-center">Total Hours</th>
                <th className="pb-8 px-6 text-center">Late (minutes)</th>
                <th className="pb-8 px-6 text-center">Status</th>
                <th className="pb-8 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {attendanceRecords.map((rec, i) => (
                <tr key={i} className="group hover:bg-gray-50/50 transition-all duration-300">
                  <td className="py-6 px-6 font-bold text-[#2c3e50] text-lg">{rec.name}</td>
                  <td className="py-6 px-6 text-[#94a3b8] font-bold">{rec.date}</td>
                  <td className="py-6 px-6 text-center font-bold text-[#34495e]">{rec.checkIn}</td>
                  <td className="py-6 px-6 text-center font-bold text-[#34495e]">{rec.checkOut}</td>
                  <td className="py-6 px-6 text-center font-bold text-[#34495e]">{rec.totalHours}</td>
                  <td className="py-6 px-6 text-center font-bold text-[#34495e]">{rec.late}</td>
                  <td className="py-6 px-6 text-center">
                    <span className={`px-5 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-sm ${
                      rec.status === 'Present' ? 'bg-teal-100 text-teal-700' : 
                      rec.status === 'Late' ? 'bg-orange-100 text-orange-700' : 
                      'bg-red-100 text-red-700'
                    }`}>
                      {rec.status}
                    </span>
                  </td>
                  <td className="py-6 px-6 text-center">
                    <div className="flex items-center justify-center gap-3">
                      <button 
                        onClick={() => handleEdit(rec)}
                        className="p-2.5 bg-gray-50 text-gray-400 hover:text-[#f39c12] hover:bg-orange-50 rounded-xl transition-all shadow-sm"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button className="p-2.5 bg-gray-50 text-gray-400 hover:text-[#e74c3c] hover:bg-red-50 rounded-xl transition-all shadow-sm">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <EditAttendanceModal 
        isOpen={showEditModal} 
        onClose={() => setShowEditModal(false)} 
        attendance={selectedAttendance} 
      />
      <BulkUploadModal isOpen={showUploadModal} onClose={() => setShowUploadModal(false)} />
    </div>
  );
};

const EmployeeManagement = ({ onBack, onAddEmployee }) => {
  const departments = ['IT', 'HR', 'Finance', 'Marketing', 'Operations'];
  const statuses = ['Active', 'Probation', 'Resigned'];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-[#f39c12] transition-colors font-bold group"
      >
        <div className="bg-[#f39c12] p-2 rounded-full text-white group-hover:scale-110 transition-transform shadow-md">
          <ArrowLeft size={18} />
        </div>
        <span>Back to Dashboard</span>
      </button>

      {/* Header Actions */}
      <div className="flex justify-between items-center bg-white p-8 rounded-[2rem] shadow-lg border border-gray-100">
        <h1 className="text-4xl font-black text-[#2c3e50] tracking-tight">Employee Management</h1>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-gray-100 text-gray-600 font-bold hover:bg-gray-50 transition-all">
            <Upload size={20} className="text-[#f39c12]" />
            <span>Import CVS</span>
          </button>
          <button className="flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-gray-100 text-gray-600 font-bold hover:bg-gray-50 transition-all">
            <Download size={20} className="text-[#f39c12]" />
            <span>Export</span>
          </button>
          <button 
            onClick={onAddEmployee}
            className="flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-gray-100 text-[#34495e] font-bold hover:bg-[#f39c12] hover:text-white hover:border-[#f39c12] transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 group"
          >
            <UserPlus size={20} className="text-[#f39c12] group-hover:text-white transition-colors" />
            <span>Add Employee</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-8 rounded-[2rem] shadow-lg border border-gray-100">
        <div className="grid grid-cols-4 gap-8 items-end">
          <div className="space-y-3">
            <label className="text-sm font-black text-[#34495e] uppercase tracking-widest ml-1">Department</label>
            <div className="relative">
              <select className="w-full px-5 py-3.5 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                <option>All Departments</option>
                {departments.map(d => <option key={d}>{d}</option>)}
              </select>
              <ChevronDown size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-black text-[#34495e] uppercase tracking-widest ml-1">Status</label>
            <div className="relative">
              <select className="w-full px-5 py-3.5 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                <option>All Status</option>
                {statuses.map(s => <option key={s}>{s}</option>)}
              </select>
              <ChevronDown size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-black text-[#34495e] uppercase tracking-widest ml-1">Date Hired</label>
            <div className="relative">
              <input 
                type="date" 
                className="w-full px-5 py-3.5 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button className="flex-1 bg-[#34495e] text-white py-3.5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-[#2c3e50] transition-all shadow-md">
              <Filter size={16} />
              Apply Filter
            </button>
            <button className="px-5 bg-gray-100 text-gray-600 py-3.5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-gray-200 transition-all">
              <RotateCcw size={16} />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Employee Table */}
      <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-8">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[#94a3b8] font-black text-xs uppercase tracking-[0.2em] border-b border-gray-100">
                <th className="pb-8 px-6">Employee ID</th>
                <th className="pb-8 px-6">Name</th>
                <th className="pb-8 px-6 text-center">Department</th>
                <th className="pb-8 px-6 text-center">Position</th>
                <th className="pb-8 px-6 text-center">Employment Status</th>
                <th className="pb-8 px-6 text-center">Date Hired</th>
                <th className="pb-8 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {employees.map((emp, i) => (
                <tr key={i} className="group hover:bg-gray-50/50 transition-all duration-300">
                  <td className="py-6 px-6 font-black text-[#34495e] text-sm uppercase tracking-wider">{emp.id}</td>
                  <td className="py-6 px-6 font-bold text-[#2c3e50] text-lg">{emp.name}</td>
                  <td className="py-6 px-6 text-center">
                    <span className="px-4 py-1.5 rounded-lg bg-gray-100 text-[#34495e] text-xs font-black uppercase tracking-widest">{emp.department}</span>
                  </td>
                  <td className="py-6 px-6 text-center text-[#94a3b8] font-bold">{emp.position}</td>
                  <td className="py-6 px-6 text-center">
                    <span className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.15em] shadow-sm ${
                      emp.status === 'Active' ? 'bg-teal-100 text-teal-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {emp.status}
                    </span>
                  </td>
                  <td className="py-6 px-6 text-center text-[#94a3b8] font-bold">{emp.dateHired}</td>
                  <td className="py-6 px-6 text-center">
                    <div className="flex items-center justify-center gap-3">
                      <button className="p-2.5 bg-gray-50 text-gray-400 hover:text-[#3498db] hover:bg-blue-50 rounded-xl transition-all shadow-sm">
                        <Eye size={18} />
                      </button>
                      <button className="p-2.5 bg-gray-50 text-gray-400 hover:text-[#f39c12] hover:bg-orange-50 rounded-xl transition-all shadow-sm">
                        <Edit2 size={18} />
                      </button>
                      <button className="p-2.5 bg-gray-50 text-gray-400 hover:text-[#e74c3c] hover:bg-red-50 rounded-xl transition-all shadow-sm">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const RunPayrollModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-8 pb-0 flex items-center gap-4 relative">
          <div className="bg-[#f39c12]/10 p-3 rounded-2xl">
            <div className="bg-[#f39c12] rounded-full p-2 flex items-center justify-center">
              <Play size={24} className="text-white fill-white" />
            </div>
          </div>
          <h2 className="text-3xl font-extrabold text-[#2c3e50]">Run Payroll</h2>
          <button onClick={onClose} className="absolute top-8 right-8 text-gray-400 hover:text-gray-600 transition-colors">
            <X size={28} />
          </button>
        </div>
        <form className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600 ml-1">Date Range</label>
            <div className="relative">
              <select className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                <option>March 1-15, 2026</option>
                <option>March 16-31, 2026</option>
                <option>April 1-15, 2026</option>
              </select>
              <ChevronDown size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          
          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-[#f39c12] focus:ring-[#f39c12] cursor-pointer" defaultChecked />
              <span className="text-sm font-bold text-gray-600 group-hover:text-[#2c3e50] transition-colors">Include Overtime?</span>
            </label>
            
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-[#f39c12] focus:ring-[#f39c12] cursor-pointer" defaultChecked />
              <span className="text-sm font-bold text-gray-600 group-hover:text-[#2c3e50] transition-colors">Include Deductions? (SSS, PhilHealth, Pag-IBIG, Tax)</span>
            </label>
          </div>

          <button type="submit" className="w-full bg-[#34495e] text-white py-6 rounded-2xl text-xl font-bold hover:bg-[#2c3e50] transition-all duration-300 shadow-lg hover:shadow-xl mt-4 flex items-center justify-center gap-4 group">
            <div className="w-8 h-8 border-4 border-[#f39c12] border-t-transparent rounded-full animate-spin group-hover:border-white group-hover:border-t-transparent"></div>
            Process Payroll
          </button>
        </form>
      </div>
    </div>
  );
};

const ApproveLeavesModal = ({ isOpen, onClose, leaveRequests, setLeaveRequests }) => {
  if (!isOpen) return null;
  
  const handleApprove = (index) => {
    const updated = [...leaveRequests];
    updated[index].action = 'Approved';
    setLeaveRequests(updated);
  };

  const handleReject = (index) => {
    // For demo purposes, let's say reject removes it or changes status
    const updated = [...leaveRequests];
    updated[index].action = 'Rejected';
    setLeaveRequests(updated);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-8 pb-0 flex items-center gap-4 relative">
          <div className="bg-[#f39c12]/10 p-3 rounded-2xl">
            <div className="bg-[#f39c12] rounded-full p-2 flex items-center justify-center">
              <CheckCircle size={24} className="text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-extrabold text-[#2c3e50]">Approve Leaves</h2>
          <button onClick={onClose} className="absolute top-8 right-8 text-gray-400 hover:text-gray-600 transition-colors">
            <X size={28} />
          </button>
        </div>
        <div className="p-8">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[#94a3b8] font-black text-xs uppercase tracking-[0.2em] border-b border-gray-100">
                <th className="pb-6 px-4">Employee</th>
                <th className="pb-6 px-4">Type</th>
                <th className="pb-6 px-4 text-center">Days</th>
                <th className="pb-6 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {leaveRequests.filter(l => l.action !== 'Approved').map((leave, i) => (
                <tr key={i} className="group hover:bg-gray-50 transition-colors">
                  <td className="py-5 px-4 font-bold text-[#34495e]">{leave.name}</td>
                  <td className="py-5 px-4 text-[#94a3b8] font-semibold">{leave.type}</td>
                  <td className="py-5 px-4 text-center text-[#34495e] font-bold">{leave.days}</td>
                  <td className="py-5 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => handleApprove(i)} className="bg-[#27ae60] text-white p-2 rounded-lg hover:bg-[#219150] shadow-md transition-all">
                        <CheckCircle size={18} />
                      </button>
                      <button onClick={() => handleReject(i)} className="bg-[#e74c3c] text-white p-2 rounded-lg hover:bg-[#c0392b] shadow-md transition-all">
                        <X size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {leaveRequests.filter(l => l.action === 'Approved').map((leave, i) => (
                <tr key={i} className="group hover:bg-gray-50 transition-colors">
                  <td className="py-5 px-4 font-bold text-[#34495e]">{leave.name}</td>
                  <td className="py-5 px-4 text-[#94a3b8] font-semibold">{leave.type}</td>
                  <td className="py-5 px-4 text-center text-[#34495e] font-bold">{leave.days}</td>
                  <td className="py-5 px-4 text-center">
                    <span className="bg-[#27ae60] text-white px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-md">
                      Approved
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ComplianceReportsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-8 pb-0 flex items-center gap-4 relative">
          <div className="bg-[#f39c12]/10 p-3 rounded-2xl">
            <div className="bg-[#f39c12] rounded-full p-2 flex items-center justify-center">
              <FileCheck size={24} className="text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-extrabold text-[#2c3e50]">Compliance Reports</h2>
          <button onClick={onClose} className="absolute top-8 right-8 text-gray-400 hover:text-gray-600 transition-colors">
            <X size={28} />
          </button>
        </div>
        <form className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600 ml-1">Report Type</label>
            <div className="relative">
              <select className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                <option>SSS Contribution Report</option>
                <option>PhilHealth Contribution Report</option>
                <option>Pag-Ibig Contribution Report</option>
                <option>BIR Tax Withholding Report</option>
              </select>
              <ChevronDown size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600 ml-1">Year</label>
            <input
              type="text"
              className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold"
              placeholder="2026"
            />
          </div>
          <button type="submit" className="w-full bg-[#34495e] text-white py-4 rounded-xl text-lg font-bold hover:bg-[#2c3e50] transition-all duration-300 shadow-lg hover:shadow-xl mt-4">
            Generate Report
          </button>
        </form>
      </div>
    </div>
  );
};

const ComingSoonModal = ({ isOpen, onClose, title, icon: Icon }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-8 pb-0 flex items-center gap-4 relative">
          <div className="bg-[#f39c12]/10 p-3 rounded-2xl">
            <div className="bg-[#f39c12] rounded-full p-2 flex items-center justify-center">
              <Icon size={24} className="text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-extrabold text-[#2c3e50]">{title}</h2>
          <button onClick={onClose} className="absolute top-8 right-8 text-gray-400 hover:text-gray-600 transition-colors">
            <X size={28} />
          </button>
        </div>
        <div className="p-12 flex flex-col items-center justify-center text-center space-y-6">
          <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center text-[#f39c12] animate-bounce">
            <Clock size={48} />
          </div>
          <p className="text-xl font-bold text-gray-600">{title} feature coming soon</p>
          <button onClick={onClose} className="w-full bg-[#34495e] text-white py-4 rounded-xl text-lg font-bold hover:bg-[#2c3e50] transition-all duration-300 shadow-lg hover:shadow-xl mt-4">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

const CreateRoleModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300 relative">
        <button onClick={onClose} className="absolute top-8 right-8 text-gray-400 hover:text-[#f39c12] transition-colors z-10">
          <X size={28} />
        </button>
        <div className="p-10 space-y-8">
          <h2 className="text-4xl font-extrabold text-[#2c3e50] text-center">Create New Role</h2>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-lg font-bold text-[#2c3e50]">Role Name</label>
              <input 
                type="text" 
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] outline-none transition-all text-lg font-medium shadow-inner"
                placeholder="Enter role name"
              />
            </div>
            
            <div className="space-y-4">
              <label className="text-lg font-bold text-[#2c3e50]">Permissions</label>
              <div className="grid grid-cols-2 gap-4">
                {[
                  'User Management', 'Employees', 'Payroll', 'Reports',
                  'Attendance', 'Leave Requests', 'Settings'
                ].map((permission) => (
                  <label key={permission} className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-6 h-6 rounded border-2 border-gray-200 text-[#f39c12] focus:ring-[#f39c12] cursor-pointer" />
                    <span className="text-gray-600 font-bold group-hover:text-[#2c3e50] transition-colors">{permission}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-full bg-[#34495e] text-white py-4 rounded-2xl text-xl font-bold flex items-center justify-center gap-3 hover:bg-[#2c3e50] transition-all shadow-lg"
          >
            <Settings size={20} className="text-[#f39c12]" />
            Create Role
          </button>
        </div>
      </div>
    </div>
  );
};

const AddAdminUserModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300 relative">
        <button onClick={onClose} className="absolute top-8 right-8 text-gray-400 hover:text-[#f39c12] transition-colors z-10">
          <X size={28} />
        </button>
        <div className="p-10 space-y-8">
          <h2 className="text-4xl font-extrabold text-[#2c3e50] text-center">Add New Admin User</h2>
          <div className="space-y-5">
            {[
              { label: 'Username', placeholder: 'Enter username', type: 'text' },
              { label: 'Email', placeholder: 'Enter email', type: 'email' },
              { label: 'Password', placeholder: 'Enter password', type: 'password' },
              { label: 'Confirm Password', placeholder: 'Confirm password', type: 'password' },
            ].map((field) => (
              <div key={field.label} className="space-y-2">
                <label className="text-lg font-bold text-[#2c3e50]">{field.label}</label>
                <input 
                  type={field.type}
                  className="w-full px-6 py-4 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] outline-none transition-all text-lg font-medium shadow-inner"
                  placeholder={field.placeholder}
                />
              </div>
            ))}
            <div className="space-y-2">
              <label className="text-lg font-bold text-[#2c3e50]">Role</label>
              <div className="relative">
                <select className="w-full px-6 py-4 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                  <option>Super Admin</option>
                  <option>HR Admin</option>
                  <option>Payroll Admin</option>
                  <option>Department Manager</option>
                </select>
                <ChevronDown size={24} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-full bg-[#34495e] text-white py-4 rounded-2xl text-xl font-bold flex items-center justify-center gap-3 hover:bg-[#2c3e50] transition-all shadow-lg"
          >
            <Settings size={20} className="text-[#f39c12]" />
            Add User
          </button>
        </div>
      </div>
    </div>
  );
};

const SystemSettings = ({ onBack, companyLogo, setCompanyLogo }) => {
  const [showAddAdminModal, setShowAddAdminModal] = useState(false);
  const [showCreateRoleModal, setShowCreateRoleModal] = useState(false);

  const adminAccounts = [
    { username: 'OH Admin', email: 'admin@altivra.com', role: 'Super Admin', status: 'Active' },
    { username: 'HR Management', email: 'hr@altivra.com', role: 'HR Admin', status: 'Active' },
    { username: 'Payroll Admin', email: 'payroll@altivra.com', role: 'Payroll Admin', status: 'Active' },
  ];

  const rolesPermissions = [
    { role: 'Super Admin', permissions: ['Full Access', 'All Modules', 'User Management'], users: 1 },
    { role: 'HR Admin', permissions: ['Employees', 'Attendance', 'Leave Requests', 'Reports'], users: 2 },
    { role: 'Payroll Admin', permissions: ['Payroll', 'Reports', 'Employee View'], users: 1 },
    { role: 'Department Manager', permissions: ['Team Attendance', 'Team Leave', 'Performance'], users: 5 },
    { role: 'Employee', permissions: ['Self Profile', 'Leave Request', 'Attendance View', 'Payslip View'], users: 156 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-[#f39c12] transition-colors font-bold group"
      >
        <div className="bg-[#f39c12] p-2 rounded-full text-white group-hover:scale-110 transition-transform shadow-md">
          <ArrowLeft size={18} />
        </div>
        <span>Back to Dashboard</span>
      </button>

      <h1 className="text-5xl font-black text-[#2c3e50] tracking-tight">System Settings</h1>

      <div className="grid grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-8">
          {/* Company Settings */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-lg border border-gray-100 space-y-8">
            <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
              <div className="bg-[#f39c12]/10 p-3 rounded-2xl">
                <Settings size={28} className="text-[#f39c12]" />
              </div>
              <h2 className="text-3xl font-black text-[#2c3e50]">Company Settings</h2>
            </div>
            
            <div className="grid gap-6">
              {/* Company Logo Upload */}
              <div className="space-y-3">
                <label className="text-lg font-bold text-gray-600 ml-1">Company Logo</label>
                <div className="flex items-center gap-6 p-6 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 hover:border-[#f39c12] transition-colors cursor-pointer group relative">
                  <div className="w-24 h-24 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center overflow-hidden">
                    {companyLogo ? (
                      <img src={companyLogo} alt="Preview" className="w-full h-full object-contain" />
                    ) : (
                      <Upload size={32} className="text-gray-400 group-hover:text-[#f39c12] transition-colors" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <p className="text-xl font-bold text-[#34495e]">
                      {companyLogo ? 'Change Company Logo' : 'Upload New Logo'}
                    </p>
                    <p className="text-sm text-gray-500 font-medium">PNG, JPG or SVG (Max. 2MB)</p>
                  </div>
                  <input 
                    type="file" 
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setCompanyLogo(reader.result);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </div>
              </div>

              {[
                { label: 'Company Name', value: 'Altivra Inc.' },
                { label: 'Address', value: 'Pres.S.Osmena St. Cor. A.Bonifacio St., Binaobao, Bantayan, Philippines ' },
                { label: 'Contact Number', value: '+63 2 1234 5678' },
                { label: 'Email', value: 'hr@altivra.com' },
                
              ].map((field) => (
                <div key={field.label} className="space-y-3">
                  <label className="text-lg font-bold text-gray-600 ml-1">{field.label}</label>
                  <input 
                    type="text" 
                    defaultValue={field.value}
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] outline-none transition-all text-xl font-bold text-[#34495e]"
                  />
                </div>
              ))}
            </div>

            <button className="w-full bg-[#34495e] text-white py-5 rounded-2xl text-xl font-bold flex items-center justify-center gap-3 hover:bg-[#2c3e50] transition-all shadow-lg group">
              <FileText size={24} className="text-[#f39c12] group-hover:scale-110 transition-transform" />
              Save Company Settings
            </button>
          </div>

          {/* Attendance Rules */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-lg border border-gray-100 space-y-8">
            <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
              <div className="bg-[#f39c12]/10 p-3 rounded-2xl">
                <Clock size={28} className="text-[#f39c12]" />
              </div>
              <h2 className="text-3xl font-black text-[#2c3e50]">Attendance Rules</h2>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-lg font-bold text-gray-600 ml-1">Work Hours</label>
                <div className="flex items-center gap-4">
                  <div className="relative flex-1">
                    <input type="time" defaultValue="09:00" className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] outline-none transition-all text-xl font-bold text-[#34495e]" />
                  </div>
                  <div className="relative flex-1">
                    <input type="time" defaultValue="18:00" className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] outline-none transition-all text-xl font-bold text-[#34495e]" />
                  </div>
                </div>
              </div>

              {[
                { label: 'Grace Period', value: '15 minutes', options: ['10 minutes', '15 minutes', '20 minutes', '30 minutes'] },
                { label: 'Overtime Rate', value: '1.25x (regular) / 1.5x (holiday)', options: ['1.25x (regular) / 1.5x (holiday)', '1.5x (regular) / 2.0x (holiday)', '1.3x (regular) / 1.6x (holiday)'] },
              ].map((field) => (
                <div key={field.label} className="space-y-3">
                  <label className="text-lg font-bold text-gray-600 ml-1">{field.label}</label>
                  <div className="relative">
                    <select className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-xl font-bold text-[#34495e] appearance-none cursor-pointer">
                      {field.options.map(opt => <option key={opt}>{opt}</option>)}
                    </select>
                    <ChevronDown size={24} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              ))}

              <div className="space-y-3">
                <label className="text-lg font-bold text-gray-600 ml-1">Late Threshold</label>
                <div className="relative">
                  <input type="time" defaultValue="09:15" className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] outline-none transition-all text-xl font-bold text-[#34495e]" />
                </div>
              </div>
            </div>

            <button className="w-full bg-[#34495e] text-white py-5 rounded-2xl text-xl font-bold flex items-center justify-center gap-3 hover:bg-[#2c3e50] transition-all shadow-lg group">
              <FileText size={24} className="text-[#f39c12] group-hover:scale-110 transition-transform" />
              Save Attendance Rules
            </button>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Payroll Settings */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-lg border border-gray-100 space-y-8">
            <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
              <div className="bg-[#f39c12]/10 p-3 rounded-2xl">
                <Receipt size={28} className="text-[#f39c12]" />
              </div>
              <h2 className="text-3xl font-black text-[#2c3e50]">Payroll Settings (PH)</h2>
            </div>

            <div className="space-y-6">
              {[
                { label: 'SSS Rate', value: '13% (Max ₱1,350)', options: ['12.5% (Max ₱1,300)', '13% (Max ₱1,350)', '14% (Max ₱1,450)'] },
                { label: 'PhilHealth Rate', value: '4.5% (Max ₱800)', options: ['4% (Max ₱700)', '4.5% (Max ₱800)', '5% (Max ₱900)'] },
                { label: 'Pag-IBIG Rate', value: '2% (Max ₱200)', options: ['1.5% (Max ₱150)', '2% (Max ₱200)', '2.5% (Max ₱250)'] },
                { label: 'Tax Table', value: 'TRAIN Law 2024', options: ['TRAIN Law 2024', 'TRAIN Law 2023', 'PRE-TRAIN'] },
              ].map((field) => (
                <div key={field.label} className="space-y-3">
                  <label className="text-lg font-bold text-gray-600 ml-1">{field.label}</label>
                  <div className="relative">
                    <select className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-xl font-bold text-[#34495e] appearance-none cursor-pointer" defaultValue={field.value}>
                      {field.options.map(opt => <option key={opt}>{opt}</option>)}
                    </select>
                    <ChevronDown size={24} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full bg-[#34495e] text-white py-5 rounded-2xl text-xl font-bold flex items-center justify-center gap-3 hover:bg-[#2c3e50] transition-all shadow-lg group">
              <FileText size={24} className="text-[#f39c12] group-hover:scale-110 transition-transform" />
              Save Payroll Settings
            </button>
          </div>

          {/* User Management */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-lg border border-gray-100 space-y-8">
            <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
              <div className="bg-[#f39c12]/10 p-3 rounded-2xl">
                <Users size={28} className="text-[#f39c12]" />
              </div>
              <h2 className="text-3xl font-black text-[#2c3e50]">User Management</h2>
            </div>

            <div className="space-y-8">
              {/* Admin Accounts Table */}
              <div className="space-y-4">
                <h3 className="text-sm font-black text-[#94a3b8] uppercase tracking-[0.2em] ml-1">Admin Accounts</h3>
                <div className="overflow-hidden border border-gray-100 rounded-2xl">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50">
                      <tr className="text-[10px] font-black text-[#94a3b8] uppercase tracking-widest border-b border-gray-100">
                        <th className="py-4 px-6">Username</th>
                        <th className="py-4 px-6">Email</th>
                        <th className="py-4 px-6">Role</th>
                        <th className="py-4 px-6 text-center">Status</th>
                        <th className="py-4 px-6 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {adminAccounts.map((acc, i) => (
                        <tr key={i} className="group hover:bg-gray-50/50 transition-colors">
                          <td className="py-4 px-6 font-bold text-[#2c3e50] text-sm">{acc.username}</td>
                          <td className="py-4 px-6 text-[#94a3b8] font-bold text-xs">{acc.email}</td>
                          <td className="py-4 px-6">
                            <span className="px-3 py-1 bg-gray-100 rounded-lg text-[8px] font-black text-gray-500 uppercase tracking-widest">
                              {acc.role}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-center">
                            <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-lg text-[8px] font-black uppercase tracking-widest">
                              {acc.status}
                            </span>
                          </td>
                          <td className="py-4 px-6 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button className="p-1.5 text-gray-400 hover:text-[#f39c12] hover:bg-orange-50 rounded-lg transition-all">
                                <Edit2 size={14} />
                              </button>
                              <button className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Roles & Permissions Table */}
              <div className="space-y-4">
                <h3 className="text-sm font-black text-[#94a3b8] uppercase tracking-[0.2em] ml-1">Roles & Permissions</h3>
                <div className="overflow-hidden border border-gray-100 rounded-2xl">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50">
                      <tr className="text-[10px] font-black text-[#94a3b8] uppercase tracking-widest border-b border-gray-100">
                        <th className="py-4 px-6">Role</th>
                        <th className="py-4 px-6">Permissions</th>
                        <th className="py-4 px-6 text-center">Users</th>
                        <th className="py-4 px-6 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {rolesPermissions.map((role, i) => (
                        <tr key={i} className="group hover:bg-gray-50/50 transition-colors">
                          <td className="py-4 px-6 font-bold text-[#2c3e50] text-sm whitespace-nowrap">{role.role}</td>
                          <td className="py-4 px-6">
                            <div className="flex flex-wrap gap-1.5">
                              {role.permissions.map((p, pi) => (
                                <span key={pi} className="px-2 py-0.5 bg-[#d6eaf8] text-[#2980b9] rounded-full text-[8px] font-black uppercase tracking-tighter whitespace-nowrap">
                                  {p}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="py-4 px-6 text-center font-bold text-[#34495e] text-sm">{role.users}</td>
                          <td className="py-4 px-6 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button className="p-1.5 text-gray-400 hover:text-[#f39c12] hover:bg-orange-50 rounded-lg transition-all">
                                <Edit2 size={14} />
                              </button>
                              <button className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setShowAddAdminModal(true)}
                  className="flex-1 bg-[#34495e] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#2c3e50] transition-all shadow-md group"
                >
                  <UserPlus size={18} className="text-[#f39c12] group-hover:scale-110 transition-transform" />
                  Add New Admin User
                </button>
                <button 
                  onClick={() => setShowCreateRoleModal(true)}
                  className="flex-1 bg-[#34495e] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#2c3e50] transition-all shadow-md group"
                >
                  <Plus size={18} className="text-[#f39c12] group-hover:scale-110 transition-transform" />
                  Create New Role
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AddAdminUserModal isOpen={showAddAdminModal} onClose={() => setShowAddAdminModal(false)} />
      <CreateRoleModal isOpen={showCreateRoleModal} onClose={() => setShowCreateRoleModal(false)} />
    </div>
  );
};


const PayrollManagement = ({ onBack, onRunPayroll }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('February 1-15, 2026');
  const summaryStats = [
    { label: 'Total Payroll (MTD)', value: '₱ 8.4M', icon: <BarChart2 size={24} />, color: 'text-[#2c3e50]' },
    { label: 'Active Employees', value: '1,182', icon: <Users size={24} />, color: 'text-[#2c3e50]' },
    { label: 'Average Net Pay', value: '₱ 32,450', icon: <CreditCard size={24} />, color: 'text-[#2c3e50]' },
    { label: 'Pending Payrolls', value: '3', icon: <Clock size={24} />, color: 'text-[#2c3e50]' },
  ];

  const payrollHistory = [
    { period: 'March 1-15, 2026', employees: 150, payout: '₱ 3,842,500', status: 'Draft', statusColor: 'bg-gray-100 text-gray-500' },
    { period: 'February 16-28, 2026', employees: 154, payout: '₱ 3,780,000', status: 'Processed', statusColor: 'bg-orange-100 text-orange-700' },
    { period: 'February 1-15, 2026', employees: 152, payout: '₱ 3,750,000', status: 'Released', statusColor: 'bg-teal-100 text-teal-700' },
    { period: 'January 16-31, 2026', employees: 150, payout: '₱ 3,720,000', status: 'Released', statusColor: 'bg-teal-100 text-teal-700' },
    { period: 'January 1-15, 2026', employees: 148, payout: '₱ 3,680,000', status: 'Released', statusColor: 'bg-teal-100 text-teal-700' },
  ];

  const payrollDetails = [
    { name: 'Juan Dela Cruz', basic: '₱ 22,500', days: 15, overtime: '₱ 1,250', deductions: '₱ 2,650', net: '₱ 21,100' },
    { name: 'Maria Santos', basic: '₱ 32,500', days: 15, overtime: '₱ 0', deductions: '₱ 4,350', net: '₱ 28,150' },
    { name: 'Jose Rizal', basic: '₱ 19,000', days: 14, overtime: '₱ 0', deductions: '₱ 1,975', net: '₱ 17,025' },
    { name: 'Ana Reyes', basic: '₱ 21,000', days: 15, overtime: '₱ 800', deductions: '₱ 2,500', net: '₱ 19,300' },
    { name: 'Pedro Santos', basic: '₱ 29,000', days: 15, overtime: '₱ 1,500', deductions: '₱ 3,725', net: '₱ 26,775' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-[#f39c12] transition-colors font-bold group"
      >
        <div className="bg-[#f39c12] p-2 rounded-full text-white group-hover:scale-110 transition-transform shadow-md">
          <ArrowLeft size={18} />
        </div>
        <span>Back to Dashboard</span>
      </button>

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-black text-[#2c3e50] tracking-tight">Payroll Management</h1>
        <button 
          onClick={onRunPayroll}
          className="bg-[#34495e] text-white py-3 px-8 rounded-xl font-bold flex items-center gap-3 hover:bg-[#2c3e50] transition-all shadow-lg group"
        >
          <Play size={18} className="fill-[#f39c12] text-[#f39c12]" />
          Run Payroll
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-4 gap-6">
        {summaryStats.map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[2rem] shadow-lg border border-gray-100 text-center space-y-2 group hover:shadow-xl transition-all duration-300">
            <div className="text-xs font-black text-[#94a3b8] uppercase tracking-[0.1em]">{stat.label}</div>
            <div className={`text-5xl font-black ${stat.color} tracking-tighter group-hover:scale-105 transition-transform`}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Payroll History */}
      <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-8 space-y-6">
          <h2 className="text-2xl font-black text-[#2c3e50]">Payroll History</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="text-[#94a3b8] font-black text-xs uppercase tracking-[0.2em] border-b border-gray-100">
                <th className="pb-6 px-4">Payroll</th>
                <th className="pb-6 px-4">Total Employees</th>
                <th className="pb-6 px-4">Total Payout</th>
                <th className="pb-6 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {payrollHistory.map((row, i) => (
                <tr 
                  key={i} 
                  onClick={() => setSelectedPeriod(row.period)}
                  className={`group hover:bg-gray-50/50 transition-all cursor-pointer ${selectedPeriod === row.period ? 'bg-orange-50/50' : ''}`}
                >
                  <td className="py-5 px-4 font-bold text-[#2c3e50]">{row.period}</td>
                  <td className="py-5 px-4 text-[#34495e] font-bold">{row.employees}</td>
                  <td className="py-5 px-4 text-[#34495e] font-bold">{row.payout}</td>
                  <td className="py-5 px-4">
                    <span className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${row.statusColor}`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payroll Details */}
      <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-8 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-black text-[#2c3e50]">Payroll Details: {selectedPeriod}</h2>
            <div className="flex gap-3">
              <button className="bg-white text-gray-500 border border-gray-200 px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-50 transition-all">
                <FileText size={18} className="text-[#f39c12]" />
                Generate Payslips
              </button>
              <button className="bg-white text-gray-500 border border-gray-200 px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-50 transition-all">
                <FileText size={18} className="text-[#f1c40f]" />
                Export Excel
              </button>
              <button className="bg-white text-gray-500 border border-gray-200 px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-50 transition-all">
                <CheckCircle size={18} className="text-[#f1c40f]" />
                Mark as Released
              </button>
            </div>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="text-[#94a3b8] font-black text-xs uppercase tracking-[0.2em] border-b border-gray-100">
                <th className="pb-6 px-4">Employee</th>
                <th className="pb-6 px-4">Basic Salary</th>
                <th className="pb-6 px-4">Days Worked</th>
                <th className="pb-6 px-4">Overtime Pay</th>
                <th className="pb-6 px-4">Deductions</th>
                <th className="pb-6 px-4">Net Pay</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {payrollDetails.map((row, i) => (
                <tr key={i} className="group hover:bg-gray-50/50 transition-all">
                  <td className="py-5 px-4 font-bold text-[#2c3e50]">{row.name}</td>
                  <td className="py-5 px-4 text-[#34495e] font-bold">{row.basic}</td>
                  <td className="py-5 px-4 text-[#34495e] font-bold text-center">{row.days}</td>
                  <td className="py-5 px-4 text-[#34495e] font-bold">{row.overtime}</td>
                  <td className="py-5 px-4 text-[#34495e] font-bold">{row.deductions}</td>
                  <td className="py-5 px-4 text-[#2c3e50] font-extrabold">{row.net}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-gray-50/50">
                <td colSpan="5" className="py-6 px-4 text-right font-black text-[#94a3b8] uppercase tracking-widest text-xs">Total Payout:</td>
                <td className="py-6 px-4 font-black text-2xl text-[#2c3e50]">
                  {payrollHistory.find(r => r.period === selectedPeriod)?.payout}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

const employees = [
  { id: 'EMP-001', name: 'Juan Dela Cruz', department: 'IT', position: 'Software Developer', status: 'Active', dateHired: '3/1/2024' },
  { id: 'EMP-001', name: 'Maria Santos', department: 'HR', position: 'HR Management', status: 'Active', dateHired: '6/15/2023' },
  { id: 'EMP-001', name: 'Jose Rizal', department: 'Finance', position: 'Accountant', status: 'Probation', dateHired: '1/10/2025' },
];

const AddEmployeeModal = ({ isOpen, onClose, formData, handleInputChange, handleSubmit }) => {
  if (!isOpen) return null;

  const departments = ['IT', 'HR', 'Finance', 'Marketing', 'Operations'];
  const employmentTypes = ['Regular', 'Probation', 'Contractual'];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="p-8 pb-0 flex items-center gap-4 relative">
          <div className="bg-[#f39c12]/10 p-3 rounded-2xl">
            <div className="bg-[#f39c12] rounded-full p-2 flex items-center justify-center">
              <UserPlus size={24} className="text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-extrabold text-[#2c3e50]">Add Employee</h2>
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={28} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-2 gap-x-8 gap-y-5">
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold"
                placeholder="Full Name"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold"
                placeholder="Email"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold"
                placeholder="Phone"
              />
            </div>

            {/* Address */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold"
                placeholder="Address"
              />
            </div>

            {/* Birthdate */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">Birthdate</label>
              <div className="relative">
                <input
                  type="date"
                  name="birthdate"
                  value={formData.birthdate}
                  onChange={handleInputChange}
                  className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer"
                />
              </div>
            </div>

            {/* Department */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">Department</label>
              <div className="relative">
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer"
                >
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
                <ChevronDown size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Position */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">Position</label>
              <input
                type="text"
                name="position"
                value={formData.position}
                onChange={handleInputChange}
                className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold"
                placeholder="Position"
              />
            </div>

            {/* Salary */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">Salary</label>
              <input
                type="text"
                name="salary"
                value={formData.salary}
                onChange={handleInputChange}
                className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold"
                placeholder="Salary"
              />
            </div>

            {/* Employment Type */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">Employment Type</label>
              <div className="relative">
                <select
                  name="employmentType"
                  value={formData.employmentType}
                  onChange={handleInputChange}
                  className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer"
                >
                  {employmentTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                <ChevronDown size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Date Hired */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">Date Hired</label>
              <input
                type="date"
                name="dateHired"
                value={formData.dateHired}
                onChange={handleInputChange}
                className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer"
              />
            </div>

            {/* SSS Number */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">SSS Number</label>
              <input
                type="text"
                name="sssNumber"
                value={formData.sssNumber}
                onChange={handleInputChange}
                className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold"
                placeholder="SSS Number"
              />
            </div>

            {/* PhilHealth Number */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">PhilHealth Number</label>
              <input
                type="text"
                name="philHealthNumber"
                value={formData.philHealthNumber}
                onChange={handleInputChange}
                className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold"
                placeholder="PhilHealth Number"
              />
            </div>

            {/* Pag-IBIG Number */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">Pag-IBIG Number</label>
              <input
                type="text"
                name="pagIbigNumber"
                value={formData.pagIbigNumber}
                onChange={handleInputChange}
                className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold"
                placeholder="Pag-IBIG Number"
              />
            </div>

            {/* TIN */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600 ml-1">TIN</label>
              <input
                type="text"
                name="tin"
                value={formData.tin}
                onChange={handleInputChange}
                className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] focus:border-transparent transition-all outline-none text-[#2c3e50] font-bold"
                placeholder="TIN"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#34495e] text-white py-4 rounded-xl text-lg font-bold hover:bg-[#2c3e50] transition-all duration-300 shadow-lg hover:shadow-xl mt-4"
          >
            Add Employee
          </button>
        </form>
      </div>
    </div>
  );
};


const LeaveDetailsModal = ({ isOpen, onClose, request }) => {
  if (!isOpen || !request) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-10 space-y-8">
          <div className="flex justify-between items-center border-b border-gray-100 pb-6">
            <h2 className="text-3xl font-extrabold text-[#2c3e50]">Leave Request Details</h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>
          </div>
          <div className="space-y-6">
            <div className="flex text-xl">
              <span className="w-48 font-bold text-gray-700">Employee:</span>
              <span className="font-bold text-[#2c3e50]">{request.employee}</span>
            </div>
            <div className="flex text-xl">
              <span className="w-48 font-bold text-gray-700">Department:</span>
              <span className="font-bold text-[#2c3e50]">{request.department}</span>
            </div>
            <div className="flex text-xl">
              <span className="w-48 font-bold text-gray-700">Leave Type:</span>
              <span className="font-bold text-[#2c3e50]">{request.type}</span>
            </div>
            <div className="flex text-xl">
              <span className="w-48 font-bold text-gray-700">Date Range:</span>
              <span className="font-bold text-[#2c3e50]">{request.from} - {request.to}</span>
            </div>
            <div className="flex text-xl">
              <span className="w-48 font-bold text-gray-700">Days:</span>
              <span className="font-bold text-[#2c3e50]">{request.days}</span>
            </div>
            <div className="flex text-xl">
              <span className="w-48 font-bold text-gray-700">Reason:</span>
              <span className="font-bold text-[#2c3e50]">{request.reason}</span>
            </div>
            <div className="flex text-xl items-center">
              <span className="w-48 font-bold text-gray-700">Status:</span>
              <span className={`px-6 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest ${
                request.status === 'Approved' ? 'bg-teal-100 text-teal-700' :
                request.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                'bg-red-100 text-red-700'
              }`}>
                {request.status}
              </span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-full bg-[#34495e] text-white py-5 rounded-2xl text-3xl font-black uppercase tracking-widest hover:bg-[#2c3e50] transition-all shadow-lg"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

const AddNotesModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-10 space-y-8">
          <div className="flex justify-between items-center border-b border-gray-100 pb-6">
            <h2 className="text-3xl font-extrabold text-[#2c3e50]">Add Notes</h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>
          </div>
          <div className="space-y-4">
            <label className="text-2xl font-bold text-[#2c3e50]">Notes</label>
            <textarea 
              className="w-full h-48 p-6 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] outline-none transition-all text-lg font-medium resize-none shadow-inner"
              placeholder="Enter notes about this leave request..."
            ></textarea>
          </div>
          <button 
            onClick={onClose}
            className="w-full bg-[#34495e] text-white py-6 rounded-2xl text-4xl font-black hover:bg-[#2c3e50] transition-all shadow-lg"
          >
            Save Notes
          </button>
        </div>
      </div>
    </div>
  );
};

const LeaveRequestsManagement = ({ onBack }) => {
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);

  const departments = ['IT', 'HR', 'Finance', 'Marketing', 'Operations'];
  
  const summaryStats = [
    { label: 'Pending Requests', value: '4' },
    { label: 'Approved This Month', value: '1' },
    { label: 'Rejected This Month', value: '1' },
    { label: 'Total Days Taken', value: '18' },
  ];

  const leaveRequests = [
    { employee: 'Juan Dela Cruz', department: 'IT', type: 'Vacation Leave', from: '3/10/2026', to: '3/10/2026', days: 3, reason: 'Flu & fever', status: 'Approved' },
    { employee: 'Maria Santos', department: 'HR', type: 'Sick Leave', from: '3/10/2026', to: '3/10/2026', days: 3, reason: 'Family vacation', status: 'Pending' },
    { employee: 'Jose Rizal', department: 'Finance', type: 'Emergency Leave', from: '3/10/2026', to: '3/10/2026', days: 3, reason: 'Family emergency', status: 'Approved' },
    { employee: 'Ana Reyes', department: 'Marketing', type: 'Sick Leave', from: '3/10/2026', to: '3/10/2026', days: 3, reason: 'Headache', status: 'Approved' },
    { employee: 'Pedro Santos', department: 'Operations', type: 'Vacation Leave', from: '3/10/2026', to: '3/10/2026', days: 3, reason: 'Beach trip', status: 'Rejected' },
  ];

  const handleViewDetails = (req) => {
    setSelectedRequest(req);
    setShowDetailsModal(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-[#f39c12] transition-colors font-bold group"
      >
        <div className="bg-[#f39c12] p-2 rounded-full text-white group-hover:scale-110 transition-transform shadow-md">
          <ArrowLeft size={18} />
        </div>
        <span>Back to Dashboard</span>
      </button>

      <h1 className="text-5xl font-black text-[#2c3e50] tracking-tight">Leave Requests Management</h1>

      {/* Summary Stats */}
      <div className="grid grid-cols-4 gap-8">
        {summaryStats.map((stat, i) => (
          <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-lg border border-gray-100 text-center space-y-4 group hover:shadow-xl transition-all duration-300">
            <div className="text-sm font-black text-[#94a3b8] uppercase tracking-[0.2em]">{stat.label}</div>
            <div className="text-7xl font-black text-[#2c3e50] tracking-tighter group-hover:scale-105 transition-transform">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white p-10 rounded-[2.5rem] shadow-lg border border-gray-100">
        <div className="grid grid-cols-12 gap-8 items-end">
          <div className="col-span-3 space-y-4">
            <label className="text-lg font-black text-[#34495e] uppercase tracking-widest ml-1">Date Range</label>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <input type="date" className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50 font-bold text-sm outline-none focus:ring-2 focus:ring-[#f39c12] transition-all" defaultValue="2026-03-21" />
              </div>
              <span className="text-gray-400 font-bold">To</span>
              <div className="relative flex-1">
                <input type="date" className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50 font-bold text-sm outline-none focus:ring-2 focus:ring-[#f39c12] transition-all" defaultValue="2026-03-21" />
              </div>
            </div>
          </div>
          <div className="col-span-3 space-y-4">
            <label className="text-lg font-black text-[#34495e] uppercase tracking-widest ml-1">Department</label>
            <div className="relative">
              <select className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                <option>All Departments</option>
                {departments.map(d => <option key={d}>{d}</option>)}
              </select>
              <ChevronDown size={24} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="col-span-3 space-y-4">
            <label className="text-lg font-black text-[#34495e] uppercase tracking-widest ml-1">Status</label>
            <div className="relative">
              <select className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                <option>All Status</option>
                <option>Approved</option>
                <option>Pending</option>
                <option>Rejected</option>
              </select>
              <ChevronDown size={24} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="col-span-3 flex gap-4">
            <button className="flex-1 bg-[#34495e] text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-[#2c3e50] transition-all shadow-md">
              <Filter size={20} className="fill-white" />
              Apply Filter
            </button>
            <button className="px-6 bg-gray-100 text-gray-600 py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-gray-200 transition-all">
              <RotateCcw size={20} />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-10">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[#94a3b8] font-black text-xs uppercase tracking-[0.2em] border-b border-gray-100">
                <th className="pb-10 px-6">Employee</th>
                <th className="pb-10 px-6">Department</th>
                <th className="pb-10 px-6">Leave Type</th>
                <th className="pb-10 px-6">Date From</th>
                <th className="pb-10 px-6">Date To</th>
                <th className="pb-10 px-6">Days</th>
                <th className="pb-10 px-6">Reason</th>
                <th className="pb-10 px-6">Status</th>
                <th className="pb-10 px-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {leaveRequests.map((req, i) => (
                <tr key={i} className="group hover:bg-gray-50/50 transition-all duration-300">
                  <td className="py-8 px-6 font-bold text-[#2c3e50] text-lg">{req.employee}</td>
                  <td className="py-8 px-6 text-[#94a3b8] font-bold">{req.department}</td>
                  <td className="py-8 px-6 text-[#34495e] font-bold">{req.type}</td>
                  <td className="py-8 px-6 text-[#34495e] font-bold">{req.from}</td>
                  <td className="py-8 px-6 text-[#34495e] font-bold">{req.to}</td>
                  <td className="py-8 px-6 text-[#34495e] font-bold">{req.days} day(s)</td>
                  <td className="py-8 px-6 text-[#94a3b8] font-bold">{req.reason}</td>
                  <td className="py-8 px-6">
                    <span className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-sm ${
                      req.status === 'Approved' ? 'bg-teal-100 text-teal-700' : 
                      req.status === 'Pending' ? 'bg-orange-100 text-orange-700' : 
                      'bg-red-100 text-red-700'
                    }`}>
                      {req.status}
                    </span>
                  </td>
                  <td className="py-8 px-6">
                    <div className="flex flex-col gap-1.5">
                      {req.status === 'Pending' ? (
                        <>
                          <button className="flex items-center justify-center gap-1.5 px-3 py-1 bg-[#27ae60] text-white rounded-md text-[8px] font-black uppercase tracking-tighter hover:bg-[#219150] transition-all shadow-sm whitespace-nowrap">
                            <CheckCircle size={10} />
                            Approve
                          </button>
                          <button className="flex items-center justify-center gap-1.5 px-3 py-1 bg-[#e74c3c] text-white rounded-md text-[8px] font-black uppercase tracking-tighter hover:bg-[#c0392b] transition-all shadow-sm whitespace-nowrap">
                            <X size={10} />
                            Reject
                          </button>
                        </>
                      ) : (
                        <button 
                          onClick={() => handleViewDetails(req)}
                          className="flex items-center justify-center gap-1.5 px-3 py-1 bg-[#3498db] text-white rounded-md text-[8px] font-black uppercase tracking-tighter hover:bg-[#2980b9] transition-all shadow-sm whitespace-nowrap"
                        >
                          <Eye size={10} />
                          View
                        </button>
                      )}
                      <button 
                        onClick={() => setShowNotesModal(true)}
                        className="flex items-center justify-center gap-1.5 px-3 py-1 bg-gray-500 text-white rounded-md text-[8px] font-black uppercase tracking-tighter hover:bg-gray-600 transition-all shadow-sm whitespace-nowrap"
                      >
                        <FileText size={10} />
                        Notes
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <LeaveDetailsModal isOpen={showDetailsModal} onClose={() => setShowDetailsModal(false)} request={selectedRequest} />
      <AddNotesModal isOpen={showNotesModal} onClose={() => setShowNotesModal(false)} />
    </div>
  );
};

const ReportsAnalytics = ({ onBack }) => {
  const [activeReport, setActiveReport] = useState(null);
  const departments = ['IT', 'HR', 'Finance', 'Marketing', 'Operations'];
  
  const absenteeismData = [
    { month: 'JAN', rate: 5 },
    { month: 'FEB', rate: 3 },
    { month: 'MAR', rate: 8 },
    { month: 'APR', rate: 4 },
    { month: 'MAY', rate: 12 },
    { month: 'JUN', rate: 6 },
    { month: 'JUL', rate: 7 },
    { month: 'AUG', rate: 5 },
    { month: 'SEP', rate: 9 },
    { month: 'OCT', rate: 6 },
    { month: 'NOV', rate: 8 },
    { month: 'DEC', rate: 4 },
  ];

  const payrollCostData = [
    { month: 'JAN', cost: 350000 },
    { month: 'FEB', cost: 370000 },
    { month: 'MAR', cost: 360000 },
    { month: 'APR', cost: 380000 },
    { month: 'MAY', cost: 390000 },
    { month: 'JUN', cost: 400000 },
    { month: 'JUL', cost: 410000 },
    { month: 'AUG', cost: 420000 },
    { month: 'SEP', cost: 430000 },
    { month: 'OCT', cost: 440000 },
    { month: 'NOV', cost: 450000 },
    { month: 'DEC', cost: 460000 },
  ];

  const reports = {
    attendance: {
      title: 'Attendance Report',
      icon: <Clock size={32} />,
      summary: 'Total Days: 22 | Total Present: 103 | Total Late: 8 | Total Absent: 4',
      headers: ['Employee', 'Present', 'Late', 'Absent', 'Hours'],
      data: [
        { employee: 'Juan Dela Cruz', present: 22, late: 2, absent: 0, hours: 178 },
        { employee: 'Maria Santos', present: 21, late: 1, absent: 1, hours: 199 },
        { employee: 'Jose Rizal', present: 19, late: 3, absent: 2, hours: 144 },
        { employee: 'Ana Reyes', present: 18, late: 0, absent: 0, hours: 178 },
        { employee: 'Pedro Santos', present: 22, late: 2, absent: 1, hours: 180 },
      ]
    },
    payroll: {
      title: 'Payroll Summary Report',
      icon: <Receipt size={32} />,
      summary: 'Total Gross Pay: ₱ 124,000 | Total Deductions: ₱ 15,400 | Total Net Pay: ₱ 112,150',
      headers: ['Employee', 'Basic Salary', 'Overtime', 'Deductions', 'Net Pay'],
      data: [
        { employee: 'Juan Dela Cruz', basic: '₱ 22,500', overtime: '₱ 1,250', deductions: '₱ 2,850', net: '₱ 20,900' },
        { employee: 'Maria Santos', basic: '₱ 32,500', overtime: '₱ 0', deductions: '₱ 4,350', net: '₱ 28,150' },
        { employee: 'Jose Rizal', basic: '₱ 19,000', overtime: '₱ 0', deductions: '₱ 1,975', net: '₱ 17,025' },
        { employee: 'Ana Reyes', basic: '₱ 21,000', overtime: '₱ 800', deductions: '₱ 2,500', net: '₱ 19,300' },
        { employee: 'Pedro Santos', basic: '₱ 29,000', overtime: '₱ 1,500', deductions: '₱ 3,725', net: '₱ 26,775' },
      ]
    },
    leave: {
      title: 'Leave Summary Report',
      icon: <Calendar size={32} />,
      summary: 'Total Leave Requests: 8 | Approved: 3 | Pending: 4 | Rejected: 1 | Total Days: 21',
      headers: ['Employee', 'Type', 'Days', 'From', 'To', 'Status'],
      data: [
        { employee: 'Juan Dela Cruz', type: 'Sick Leave', days: 3, from: '2026-03-10', to: '2026-03-12', status: 'Approved' },
        { employee: 'Maria Santos', type: 'Vacation Leave', days: 5, from: '2026-03-20', to: '2026-03-25', status: 'Pending' },
        { employee: 'Jose Rizal', type: 'Emergency Leave', days: 2, from: '2026-03-05', to: '2026-03-06', status: 'Approved' },
        { employee: 'Ana Reyes', type: 'Sick Leave', days: 2, from: '2026-03-15', to: '2026-03-16', status: 'Pending' },
        { employee: 'Pedro Santos', type: 'Vacation Leave', days: 4, from: '2026-03-25', to: '2026-03-28', status: 'Pending' },
      ]
    },
    directory: {
      title: 'Employee Directory Report',
      icon: <Users size={32} />,
      summary: 'Total Employees: 156 | Active: 142 | On Probation: 10 | Resigned: 4',
      headers: ['Employee ID', 'Name', 'Department', 'Position', 'Status', 'Hired'],
      data: [
        { id: 'EMP-001', name: 'Juan Dela Cruz', dept: 'IT', pos: 'Software Developer', status: 'Active', hired: '2024-03-01' },
        { id: 'EMP-002', name: 'Maria Santos', dept: 'HR', pos: 'HR Manager', status: 'Active', hired: '2025-01-10' },
        { id: 'EMP-003', name: 'Jose Rizal', dept: 'Finance', pos: 'Accountant', status: 'Probation', hired: '2024-03-01' },
        { id: 'EMP-004', name: 'Ana Reyes', dept: 'Marketing', pos: 'Marketing Specialist', status: 'Active', hired: '2024-09-20' },
        { id: 'EMP-005', name: 'Pedro Santos', dept: 'Operations', pos: 'Operations Manager', status: 'Active', hired: '2023-11-05' },
      ]
    }
  };

  const currentReport = reports[activeReport];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-[#f39c12] transition-colors font-bold group"
      >
        <div className="bg-[#f39c12] p-2 rounded-full text-white group-hover:scale-110 transition-transform shadow-md">
          <ArrowLeft size={18} />
        </div>
        <span>Back to Dashboard</span>
      </button>

      <h1 className="text-5xl font-black text-[#2c3e50] tracking-tight">Reports & Analytics</h1>

      {/* Filters Section */}
      <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100">
        <div className="grid grid-cols-4 gap-10 items-end">
          <div className="space-y-4">
            <label className="text-sm font-black text-[#34495e] uppercase tracking-widest ml-1">Date Range</label>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <input type="date" className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50 font-bold text-sm outline-none focus:ring-2 focus:ring-[#f39c12] transition-all" defaultValue="2026-03-21" />
              </div>
              <span className="text-gray-400 font-black">To</span>
              <div className="relative flex-1">
                <input type="date" className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50 font-bold text-sm outline-none focus:ring-2 focus:ring-[#f39c12] transition-all" defaultValue="2026-03-21" />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <label className="text-sm font-black text-[#34495e] uppercase tracking-widest ml-1">Department</label>
            <div className="relative">
              <select className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                <option>All Departments</option>
                {departments.map(d => <option key={d}>{d}</option>)}
              </select>
              <ChevronDown size={20} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="space-y-4">
            <label className="text-sm font-black text-[#34495e] uppercase tracking-widest ml-1">Status</label>
            <div className="relative">
              <select className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                <option>All Status</option>
                <option>Active</option>
                <option>Probation</option>
                <option>Resigned</option>
              </select>
              <ChevronDown size={20} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="flex gap-4">
            <button className="flex-1 bg-[#34495e] text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-[#2c3e50] transition-all shadow-lg">
              <Filter size={18} className="fill-white" />
              Apply Filter
            </button>
            <button className="px-6 bg-gray-100 text-gray-600 py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-gray-200 transition-all">
              <RotateCcw size={18} />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-4 gap-8">
        {Object.entries(reports).map(([key, report]) => (
          <button
            key={key}
            onClick={() => setActiveReport(key)}
            className="p-10 rounded-[2.5rem] shadow-xl border border-gray-100 bg-white flex flex-col items-center justify-center gap-6 text-center transition-all duration-300 group hover:border-[#f39c12] hover:-translate-y-2"
          >
            <div className="p-5 rounded-2xl transition-all duration-300 bg-gray-50 text-[#34495e] group-hover:bg-[#34495e] group-hover:text-white">
              {report.icon}
            </div>
            <div>
              <div className="font-extrabold text-2xl text-[#2c3e50]">{report.title}</div>
              <div className="text-sm text-gray-500 font-bold mt-2">Summary of {key} records</div>
            </div>
          </button>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-2 gap-10">
        <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100 space-y-8">
          <div className="flex items-center gap-4">
            <BarChart2 className="text-[#f39c12]" size={36} />
            <h2 className="font-black text-3xl text-[#2c3e50]">Absenteeism Rate</h2>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={absenteeismData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 14, fontWeight: 800}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 14, fontWeight: 800}} dx={-15} />
                <Tooltip contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)', padding: '20px'}} />
                <Line type="monotone" dataKey="rate" stroke="#e74c3c" strokeWidth={6} dot={{r: 8, fill: '#e74c3c', strokeWidth: 4, stroke: '#fff'}} activeDot={{r: 12}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100 space-y-8">
          <div className="flex items-center gap-4">
            <Receipt className="text-[#f39c12]" size={36} />
            <h2 className="font-black text-3xl text-[#2c3e50]">Payroll Cost Overview</h2>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={payrollCostData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 14, fontWeight: 800}} dy={15} />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 14, fontWeight: 800}} 
                  tickFormatter={(v) => `${(v/1000).toFixed(0)}K`}
                  dx={-15}
                />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)', padding: '20px'}} />
                <Bar dataKey="cost" fill="#f39c12" radius={[12, 12, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Dynamic Report Table */}
      <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden min-h-[400px] flex flex-col">
        {activeReport ? (
          <div className="p-12 space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-start">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-orange-100 rounded-2xl text-[#f39c12]">
                    {currentReport.icon}
                  </div>
                  <h2 className="font-black text-4xl text-[#2c3e50] tracking-tight">{currentReport.title}</h2>
                </div>
                <div className="space-y-1 ml-1">
                  <div className="text-lg font-bold text-[#2c3e50]">Period: <span className="text-gray-500">2026-01-01 to 2026-03-31</span></div>
                  <div className="text-lg font-bold text-[#2c3e50]">Department: <span className="text-gray-500">All Departments</span></div>
                  <div className="text-lg font-bold text-[#2c3e50]">Generated: <span className="text-gray-500">3/24/2026, 9:26:48 AM</span></div>
                  <div className="text-lg font-black text-[#2c3e50] pt-2">Summary: <span className="text-[#34495e] uppercase tracking-wide">{currentReport.summary}</span></div>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/80">
                    {currentReport.headers.map((header, i) => (
                      <th key={i} className={`py-8 px-10 text-[#64748b] font-black text-sm uppercase tracking-[0.2em] first:rounded-l-[2rem] last:rounded-r-[2rem] ${i > 0 ? 'text-center' : ''}`}>
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {currentReport.data.map((row, i) => (
                    <tr key={i} className="group hover:bg-gray-50/50 transition-all duration-300">
                      {Object.values(row).map((val, j) => (
                        <td key={j} className={`py-10 px-10 ${j === 0 ? 'font-black text-[#2c3e50] text-xl' : 'text-center font-bold text-[#64748b] text-lg'}`}>
                          {j === 5 && activeReport === 'leave' ? (
                            <span className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm ${
                              val === 'Approved' ? 'bg-teal-100 text-teal-700' : 
                              val === 'Pending' ? 'bg-orange-100 text-orange-700' : 
                              'bg-red-100 text-red-700'
                            }`}>
                              {val}
                            </span>
                          ) : j === 4 && activeReport === 'directory' ? (
                            <span className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm ${
                              val === 'Active' ? 'bg-teal-100 text-teal-700' : 
                              'bg-orange-100 text-orange-700'
                            }`}>
                              {val}
                            </span>
                          ) : val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end gap-6 pt-8 border-t border-gray-100">
              <button className="flex items-center gap-3 px-10 py-5 bg-white border-2 border-gray-100 rounded-2xl font-black uppercase tracking-widest text-sm text-[#34495e] hover:bg-gray-50 transition-all shadow-lg group">
                <Download size={24} className="text-[#f39c12] group-hover:scale-110 transition-transform" />
                Export as PDF
              </button>
              <button className="flex items-center gap-3 px-10 py-5 bg-white border-2 border-gray-100 rounded-2xl font-black uppercase tracking-widest text-sm text-[#34495e] hover:bg-gray-50 transition-all shadow-lg group">
                <Download size={24} className="text-[#f39c12] group-hover:scale-110 transition-transform" />
                Export as Excel
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-20 text-center space-y-6">
            <div className="bg-gray-50 p-8 rounded-[2.5rem] text-gray-200">
              <FileText size={120} />
            </div>
            <div className="space-y-2">
              <h2 className="text-4xl font-black text-[#2c3e50]">Report Preview</h2>
              <p className="text-xl font-bold text-gray-400">Click on any report card to generate and preview</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const AssignGoalModal = ({ isOpen, onClose }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setProgress(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-10 border-b border-gray-100 relative">
          <h2 className="text-3xl font-extrabold text-[#2c3e50]">Assign New Goal</h2>
          <button onClick={onClose} className="absolute top-10 right-10 text-gray-400 hover:text-[#f39c12] transition-colors">
            <X size={28} />
          </button>
        </div>
        <div className="p-10 space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Employee</label>
            <div className="relative">
              <select className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                <option>Select Employee</option>
                <option>Juan Dela Cruz</option>
                <option>Maria Santos</option>
                <option>Jose Rizal</option>
                <option>Ana Reyes</option>
              </select>
              <ChevronDown size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Goal Title</label>
            <input 
              type="text" 
              className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold"
              placeholder="Enter Goal Title"
            />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Description</label>
            <textarea 
              className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold min-h-[120px]"
              placeholder="Describe the goal......"
            ></textarea>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Due Date</label>
            <input 
              type="date" 
              className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold"
              defaultValue="2026-03-25"
            />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Progress (%)</label>
            <input 
              type="range" 
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#34495e]"
              min="0" max="100" 
              value={progress}
              onChange={(e) => setProgress(e.target.value)}
            />
            <div className="text-center font-bold text-[#2c3e50]">{progress}%</div>
          </div>
          <button 
            onClick={onClose}
            className="w-full bg-[#34495e] text-white py-4 rounded-xl text-lg font-bold hover:bg-[#2c3e50] transition-all shadow-lg"
          >
            Assign Goal
          </button>
        </div>
      </div>
    </div>
  );
};

const DeleteGoalModal = ({ isOpen, onClose, goal }) => {
  if (!isOpen || !goal) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-10 border-b border-gray-100 relative">
          <h2 className="text-3xl font-extrabold text-[#2c3e50]">Delete Goal</h2>
          <button onClick={onClose} className="absolute top-10 right-10 text-gray-400 hover:text-[#f39c12] transition-colors">
            <X size={28} />
          </button>
        </div>
        <div className="p-10 space-y-8">
          <p className="text-2xl font-bold text-gray-600">Delete this goal: <span className="text-[#2c3e50]">"{goal.title}"</span>?</p>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={onClose}
              className="w-full bg-[#34495e] text-white py-4 rounded-xl text-lg font-bold hover:bg-[#2c3e50] transition-all shadow-lg"
            >
              Yes
            </button>
            <button 
              onClick={onClose}
              className="w-full bg-white text-[#34495e] border-2 border-gray-100 py-4 rounded-xl text-lg font-bold hover:bg-gray-50 transition-all shadow-lg"
            >
              No
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const AddFeedbackModal = ({ isOpen, onClose, goal }) => {
  if (!isOpen || !goal) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-10 border-b border-gray-100 relative">
          <h2 className="text-3xl font-extrabold text-[#2c3e50]">Add Feedback Message</h2>
          <p className="text-gray-400 font-bold mt-2">Goal: {goal.title}</p>
          <button onClick={onClose} className="absolute top-10 right-10 text-gray-400 hover:text-[#f39c12] transition-colors">
            <X size={28} />
          </button>
        </div>
        <div className="p-10 space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Feedback Message</label>
            <textarea 
              className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold min-h-[200px]"
              placeholder="Write your feedback here...."
            ></textarea>
          </div>
          <button 
            onClick={onClose}
            className="w-full bg-[#34495e] text-white py-4 rounded-xl text-lg font-bold hover:bg-[#2c3e50] transition-all shadow-lg"
          >
            Submit Feedback
          </button>
        </div>
      </div>
    </div>
  );
};

const AssignEvaluationModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-10 border-b border-gray-100 relative">
          <h2 className="text-3xl font-extrabold text-[#2c3e50]">New Performance Evaluation</h2>
          <button onClick={onClose} className="absolute top-10 right-10 text-gray-400 hover:text-[#f39c12] transition-colors">
            <X size={28} />
          </button>
        </div>
        <div className="p-10 space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Employee</label>
            <div className="relative">
              <select className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                <option>Select Employee</option>
                <option>Juan Dela Cruz</option>
                <option>Maria Santos</option>
                <option>Jose Rizal</option>
                <option>Ana Reyes</option>
              </select>
              <ChevronDown size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              { label: 'Attendance & Punctuality', key: 'attendance' },
              { label: 'Work Quality', key: 'workQuality' },
              { label: 'Productivity', key: 'productivity' },
              { label: 'Teamwork', key: 'teamwork' },
              { label: 'Communication', key: 'communication' },
              { label: 'Initiative', key: 'initiative' }
            ].map((metric) => (
              <div key={metric.key} className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">{metric.label}</label>
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <input 
                    type="number" 
                    className="w-full bg-transparent outline-none text-[#2c3e50] font-bold text-sm"
                    min="1" max="5" defaultValue="5"
                  />
                  <Star size={16} className="text-[#f39c12] fill-[#f39c12]" />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-600 ml-1">Overall Rating (1-5)</label>
              <input 
                type="number" 
                className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold"
                placeholder="e.g. 4.5"
                min="0" max="5" step="0.1"
              />
            </div>
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-600 ml-1">Result Status</label>
              <select className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                <option>POOR</option>
                <option>FAIR</option>
                <option selected>GOOD</option>
                <option>EXCELLENT</option>
              </select>
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Comments</label>
            <textarea 
              className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold min-h-[150px]"
              placeholder="Enter evaluation details......"
            ></textarea>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Evaluation Date</label>
            <input 
              type="date" 
              className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold"
            />
          </div>
          <button 
            onClick={onClose}
            className="w-full bg-[#34495e] text-white py-4 rounded-xl text-lg font-bold hover:bg-[#2c3e50] transition-all shadow-lg"
          >
            Submit Evaluation
          </button>
        </div>
      </div>
    </div>
  );
};

const EditEvaluationModal = ({ isOpen, onClose, evaluation }) => {
  const [rating, setRating] = useState(0);

  useEffect(() => {
    if (evaluation && isOpen) {
      setRating(evaluation.rating);
    }
  }, [evaluation, isOpen]);

  if (!isOpen || !evaluation) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-10 border-b border-gray-100 relative">
          <h2 className="text-3xl font-extrabold text-[#2c3e50]">Edit Performance Evaluation</h2>
          <p className="text-gray-400 font-bold mt-2">Employee: {evaluation.employee}</p>
          <button onClick={onClose} className="absolute top-10 right-10 text-gray-400 hover:text-[#f39c12] transition-colors">
            <X size={28} />
          </button>
        </div>
        <div className="p-10 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {[
              { label: 'Attendance & Punctuality', key: 'attendance' },
              { label: 'Work Quality', key: 'workQuality' },
              { label: 'Productivity', key: 'productivity' },
              { label: 'Teamwork', key: 'teamwork' },
              { label: 'Communication', key: 'communication' },
              { label: 'Initiative', key: 'initiative' }
            ].map((metric) => (
              <div key={metric.key} className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">{metric.label}</label>
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <input 
                    type="number" 
                    className="w-full bg-transparent outline-none text-[#2c3e50] font-bold text-sm"
                    min="1" max="5" defaultValue={evaluation.metrics?.[metric.key] || 5}
                  />
                  <Star size={16} className="text-[#f39c12] fill-[#f39c12]" />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-600 ml-1">Overall Rating (1-5)</label>
              <div className="flex gap-4 items-center">
                <input 
                  type="range" 
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#f39c12]"
                  min="0" max="5" step="0.1"
                  value={rating}
                  onChange={(e) => setRating(parseFloat(e.target.value))}
                />
                <div className="text-2xl font-black text-[#f39c12] min-w-[50px] flex items-center gap-1">
                  {rating} <Star size={20} className="fill-[#f39c12]" />
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-600 ml-1">Result Status</label>
              <select className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                <option selected={evaluation.result === 'POOR'}>POOR</option>
                <option selected={evaluation.result === 'FAIR'}>FAIR</option>
                <option selected={evaluation.result === 'GOOD'}>GOOD</option>
                <option selected={evaluation.result === 'EXCELLENT'}>EXCELLENT</option>
              </select>
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Evaluation Comments</label>
            <textarea 
              className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold min-h-[150px]"
              defaultValue={evaluation.comments}
              placeholder="Enter evaluation feedback..."
            ></textarea>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-600 ml-1">Status</label>
              <select className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer">
                <option selected={evaluation.status === 'Completed'}>Completed</option>
                <option selected={evaluation.status === 'Pending'}>Pending</option>
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-600 ml-1">Date</label>
              <input 
                type="date" 
                className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold"
                defaultValue={evaluation.date !== '---' && evaluation.date ? new Date(evaluation.date).toISOString().split('T')[0] : ''}
              />
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-full bg-[#34495e] text-white py-4 rounded-xl text-lg font-bold hover:bg-[#2c3e50] transition-all shadow-lg"
          >
            Save Evaluation
          </button>
        </div>
      </div>
    </div>
  );
};

const DeleteEvaluationModal = ({ isOpen, onClose, evaluation }) => {
  if (!isOpen || !evaluation) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-10 border-b border-gray-100 relative">
          <h2 className="text-3xl font-extrabold text-[#2c3e50]">Delete Evaluation</h2>
          <button onClick={onClose} className="absolute top-10 right-10 text-gray-400 hover:text-[#f39c12] transition-colors">
            <X size={28} />
          </button>
        </div>
        <div className="p-10 space-y-8">
          <p className="text-2xl font-bold text-gray-600">Delete evaluation for: <span className="text-[#2c3e50]">"{evaluation.employee}"</span>?</p>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={onClose}
              className="w-full bg-[#34495e] text-white py-4 rounded-xl text-lg font-bold hover:bg-[#2c3e50] transition-all shadow-lg"
            >
              Yes
            </button>
            <button 
              onClick={onClose}
              className="w-full bg-gray-100 text-[#34495e] py-4 rounded-xl text-lg font-bold hover:bg-gray-200 transition-all shadow-lg"
            >
              No
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const EditGoalModal = ({ isOpen, onClose, goal }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (goal && isOpen) {
      setProgress(goal.progress);
    }
  }, [goal, isOpen]);

  if (!isOpen || !goal) return null;
  
  // Format date for input type="date"
  const formatDateForInput = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) {
      // Handle "Apr 15, 2026" format
      const months = { Apr: '04', Mar: '03', May: '05' };
      const parts = dateStr.replace(',', '').split(' ');
      if (parts.length === 3) {
        return `${parts[2]}-${months[parts[0]] || '01'}-${parts[1].padStart(2, '0')}`;
      }
      return '';
    }
    return date.toISOString().split('T')[0];
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-10 border-b border-gray-100 relative">
          <h2 className="text-3xl font-extrabold text-[#2c3e50]">Edit Goal</h2>
          <p className="text-gray-400 font-bold mt-2">Employee: {goal.employee}</p>
          <button onClick={onClose} className="absolute top-10 right-10 text-gray-400 hover:text-[#f39c12] transition-colors">
            <X size={28} />
          </button>
        </div>
        <div className="p-10 space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Goal Title</label>
            <input 
              type="text" 
              className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold"
              defaultValue={goal.title}
            />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Description</label>
            <textarea 
              className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold min-h-[120px]"
              defaultValue={goal.desc}
            ></textarea>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Due Date</label>
            <input 
              type="date" 
              className="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold"
              defaultValue={formatDateForInput(goal.date)}
            />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-600 ml-1">Progress (%)</label>
            <input 
              type="range" 
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#34495e]"
              min="0" max="100" 
              value={progress}
              onChange={(e) => setProgress(e.target.value)}
            />
            <div className="text-center font-bold text-[#2c3e50]">{progress}%</div>
          </div>
          <button 
            onClick={onClose}
            className="w-full bg-[#34495e] text-white py-4 rounded-xl text-lg font-bold hover:bg-[#2c3e50] transition-all shadow-lg"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

const PerformanceGoals = ({ onBack }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showEditEvalModal, setShowEditEvalModal] = useState(false);
  const [showAddEvalModal, setShowAddEvalModal] = useState(false);
  const [showDeleteEvalModal, setShowDeleteEvalModal] = useState(false);
  const [activeTab, setActiveTab] = useState('goals');
  
  const initialGoals = [
    { id: 1, employee: 'Juan Dela Cruz', title: 'Complete API Integration', desc: 'Integrate all RESTful APIs for the new customer portal', date: 'Apr 15, 2026', progress: 75, status: 'In Progress', doc: 'API_Docs.pdf' },
    { id: 2, employee: 'Maria Santos', title: 'Reduce Bug Count by 30%', desc: 'Implement better testing and code review processes', date: 'Apr 15, 2026', progress: 90, status: 'In Progress', doc: null },
    { id: 3, employee: 'Jose Rizal', title: 'Complete HR Certification', desc: 'Finish Advanced HR certification course...', date: 'Apr 20, 2026', progress: 60, status: 'In Progress', doc: 'Certificate.pdf' },
    { id: 4, employee: 'Ana Reyes', title: 'Implement New HR System', desc: 'Roll out new HR management platform...', date: 'Mar 30, 2026', progress: 45, status: 'In Progress', doc: null },
    { id: 5, employee: 'Benjo Tibalan', title: 'Complete Financial Audit', desc: 'Lead the Q1 financial audit...', date: 'Mar 25, 2026', progress: 100, status: 'Completed', doc: 'Audit_Report.pdf' },
    { id: 6, employee: 'Pedro Santos', title: 'Complete Financial Audit', desc: 'Lead the Q1 financial audit...', date: 'Mar 15, 2026', progress: 30, status: 'Overdue', doc: null },
  ];

  const initialEvaluations = [
    { 
      id: 1, 
      employee: 'Juan Dela Cruz', 
      rating: 4.3, 
      result: 'GOOD',
      comments: 'Juan has shown consistent performance in API documentation. He is proactive in addressing potential issues and collaborates well with the front-end team.', 
      status: 'Completed', 
      date: 'Apr 10, 2026', 
      evaluator: 'OH Admin',
      metrics: {
        attendance: 4,
        productivity: 4,
        communication: 4,
        workQuality: 5,
        teamwork: 5,
        initiative: 4
      }
    },
    { 
      id: 2, 
      employee: 'Maria Santos', 
      rating: 4.0, 
      result: 'GOOD',
      comments: 'Good progress in bug reduction. Testing processes improved significantly.', 
      status: 'Completed', 
      date: 'Apr 12, 2026', 
      evaluator: 'OH Admin',
      metrics: {
        attendance: 4,
        productivity: 4,
        communication: 4,
        workQuality: 4,
        teamwork: 4,
        initiative: 4
      }
    },
    { 
      id: 3, 
      employee: 'Jose Rizal', 
      rating: 0, 
      result: '---',
      comments: 'Awaiting HR certification completion for final evaluation.', 
      status: 'Pending', 
      date: '---', 
      evaluator: '---',
      metrics: {
        attendance: 0,
        productivity: 0,
        communication: 0,
        workQuality: 0,
        teamwork: 0,
        initiative: 0
      }
    },
    { 
      id: 4, 
      employee: 'Benjo Tibalan', 
      rating: 5.0, 
      result: 'EXCELLENT',
      comments: 'Exceptional work on the financial audit. Highly meticulous and accurate.', 
      status: 'Completed', 
      date: 'Mar 28, 2026', 
      evaluator: 'OH Admin',
      metrics: {
        attendance: 5,
        productivity: 5,
        communication: 5,
        workQuality: 5,
        teamwork: 5,
        initiative: 5
      }
    },
  ];

  const [goals, setGoals] = useState(initialGoals);
  const [filterEmployee, setFilterEmployee] = useState('All Employees');
  const [filterStatus, setFilterStatus] = useState('All Status');
  const [filterDate, setFilterDate] = useState('');
  const [selectedGoal, setSelectedGoal] = useState(initialGoals[1]);
  const [selectedEvaluation, setSelectedEvaluation] = useState(initialEvaluations[0]);

  const handleApplyFilter = () => {
    let filtered = initialGoals;
    
    if (filterEmployee !== 'All Employees') {
      filtered = filtered.filter(g => g.employee === filterEmployee);
    }
    
    if (filterStatus !== 'All Status') {
      filtered = filtered.filter(g => g.status === filterStatus);
    }
    
    if (filterDate) {
      // Basic date comparison - converting 'Apr 15, 2026' to YYYY-MM-DD
      const formatGoalDate = (dateStr) => {
        const d = new Date(dateStr);
        return d.toISOString().split('T')[0];
      };
      filtered = filtered.filter(g => formatGoalDate(g.date) === filterDate);
    }
    
    setGoals(filtered);
  };

  const handleReset = () => {
    setFilterEmployee('All Employees');
    setFilterStatus('All Status');
    setFilterDate('');
    setGoals(initialGoals);
  };

  const goalStats = [
    { label: 'Total Goals', value: initialGoals.length, icon: <BarChart2 size={24} />, color: 'bg-white' },
    { label: 'In Progress', value: initialGoals.filter(g => g.status === 'In Progress').length, icon: <Clock size={24} />, color: 'bg-white' },
    { label: 'Completed', value: initialGoals.filter(g => g.status === 'Completed').length, icon: <CheckCircle size={24} />, color: 'bg-white' },
    { label: 'Overdue', value: initialGoals.filter(g => g.status === 'Overdue').length, icon: <AlertTriangle size={24} />, color: 'bg-white' },
  ];

  const evalStats = [
    { label: 'Total Evaluations', value: initialEvaluations.length, icon: <FileCheck size={24} />, color: 'bg-white' },
    { label: 'Avg Rating', value: (initialEvaluations.reduce((acc, curr) => acc + curr.rating, 0) / initialEvaluations.filter(e => e.rating > 0).length).toFixed(1), icon: <Star size={24} />, color: 'bg-white' },
    { label: 'Completed', value: initialEvaluations.filter(e => e.status === 'Completed').length, icon: <CheckCircle size={24} />, color: 'bg-white' },
    { label: 'Pending', value: initialEvaluations.filter(e => e.status === 'Pending').length, icon: <Clock size={24} />, color: 'bg-white' },
  ];

  const stats = activeTab === 'goals' ? goalStats : evalStats;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-[#f39c12] transition-colors font-bold group"
      >
        <div className="bg-[#f39c12] p-2 rounded-full text-white group-hover:scale-110 transition-transform shadow-md">
          <ArrowLeft size={18} />
        </div>
        <span>Back to Dashboard</span>
      </button>

      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-black text-[#2c3e50] tracking-tight">Employee Performance</h1>
          <div className="bg-white p-1.5 rounded-2xl shadow-md border border-gray-100 flex gap-1">
            <button 
              onClick={() => setActiveTab('goals')}
              className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                activeTab === 'goals' ? 'bg-[#34495e] text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50'
              }`}
            >
              Performance Goals
            </button>
            <button 
              onClick={() => setActiveTab('evaluations')}
              className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                activeTab === 'evaluations' ? 'bg-[#34495e] text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50'
              }`}
            >
              Performance Evaluation
            </button>
          </div>
        </div>
        
        <div className="flex gap-4">
          <button className="bg-[#34495e] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-3 hover:bg-[#2c3e50] transition-all shadow-lg">
            <Download size={20} className="text-[#f39c12]" />
            Export Report
          </button>
          {activeTab === 'goals' ? (
            <button 
              onClick={() => setShowAssignModal(true)}
              className="bg-[#34495e] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-3 hover:bg-[#2c3e50] transition-all shadow-lg"
            >
              <Plus size={20} className="text-[#f39c12]" />
              Assign New Goal
            </button>
          ) : (
            <button 
              onClick={() => setShowAddEvalModal(true)}
              className="bg-[#34495e] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-3 hover:bg-[#2c3e50] transition-all shadow-lg"
            >
              <Star size={20} className="text-[#f39c12]" />
              New Evaluation
            </button>
          )}
        </div>

        <div className="grid grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center justify-center gap-2 group hover:shadow-xl transition-all duration-300">
              <div className="bg-gray-50 p-3 rounded-xl text-[#f39c12] group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div className="text-4xl font-black text-[#2c3e50]">{stat.value}</div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-[2rem] shadow-lg border border-gray-100">
          <div className="grid grid-cols-12 gap-6 items-end">
            <div className="col-span-3 space-y-3">
              <label className="text-sm font-bold text-gray-600 ml-1">Employee</label>
              <div className="relative">
                <select 
                  value={filterEmployee}
                  onChange={(e) => setFilterEmployee(e.target.value)}
                  className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer"
                >
                  <option>All Employees</option>
                  <option>Juan Dela Cruz</option>
                  <option>Maria Santos</option>
                  <option>Jose Rizal</option>
                  <option>Ana Reyes</option>
                </select>
                <ChevronDown size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div className="col-span-3 space-y-3">
              <label className="text-sm font-bold text-gray-600 ml-1">Status</label>
              <div className="relative">
                <select 
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold appearance-none cursor-pointer"
                >
                  <option>All Status</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                  <option>Overdue</option>
                </select>
                <ChevronDown size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div className="col-span-3 space-y-3">
              <label className="text-sm font-bold text-gray-600 ml-1">Due Date</label>
              <div className="relative">
                <input 
                  type="date" 
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="w-full px-5 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#f39c12] transition-all outline-none text-[#2c3e50] font-bold" 
                />
              </div>
            </div>
            <div className="col-span-3 flex gap-3">
              <button 
                onClick={handleApplyFilter}
                className="flex-1 bg-[#34495e] text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-[#2c3e50] transition-all shadow-md"
              >
                <Filter size={16} />
                Apply Filter
              </button>
              <button 
                onClick={handleReset}
                className="px-5 bg-gray-100 text-gray-600 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-gray-200 transition-all"
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-8">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[#94a3b8] font-black text-xs uppercase tracking-[0.2em] border-b border-gray-100">
                  <th className="pb-8 px-6">Employee</th>
                  {activeTab === 'goals' ? (
                    <>
                      <th className="pb-8 px-6">Goal Title</th>
                      <th className="pb-8 px-6">Due Date</th>
                      <th className="pb-8 px-6">Progress</th>
                      <th className="pb-8 px-6">Status</th>
                      <th className="pb-8 px-6">Documents</th>
                    </>
                  ) : (
                    <>
                      <th className="pb-8 px-6">Rating</th>
                      <th className="pb-8 px-6">Comments</th>
                      <th className="pb-8 px-6">Status</th>
                      <th className="pb-8 px-6">Date</th>
                      <th className="pb-8 px-6">Evaluator</th>
                    </>
                  )}
                  <th className="pb-8 px-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {activeTab === 'goals' ? (
                  goals.map((goal) => (
                    <tr 
                      key={goal.id} 
                      onClick={() => setSelectedGoal(goal)}
                      className={`group hover:bg-gray-50/50 transition-all duration-300 cursor-pointer ${
                        selectedGoal?.id === goal.id ? 'bg-gray-50' : ''
                      }`}
                    >
                      <td className="py-8 px-6 font-bold text-[#2c3e50]">{goal.employee}</td>
                      <td className="py-8 px-6">
                        <div className="font-bold text-[#2c3e50]">{goal.title}</div>
                        <div className="text-xs text-gray-400 font-bold max-w-[200px] truncate">{goal.desc}</div>
                      </td>
                      <td className="py-8 px-6 text-gray-600 font-bold">{goal.date}</td>
                      <td className="py-8 px-6">
                        <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              goal.progress >= 75 ? 'bg-teal-500' : 'bg-orange-500'
                            }`}
                            style={{ width: `${goal.progress}%` }}
                          ></div>
                        </div>
                        <div className="text-[10px] font-black text-gray-400 mt-2 uppercase tracking-tighter">{goal.progress}%</div>
                      </td>
                      <td className="py-8 px-6">
                        <span className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm ${
                          goal.status === 'Completed' ? 'bg-teal-100 text-teal-700' : 
                          goal.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {goal.status}
                        </span>
                      </td>
                      <td className="py-8 px-6">
                        {goal.doc ? (
                          <div className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-lg w-fit">
                            <FileText size={14} className="text-gray-400" />
                            <span className="text-[10px] font-bold text-gray-600 truncate max-w-[80px]">{goal.doc}</span>
                          </div>
                        ) : (
                          <span className="text-xs font-bold text-gray-400">No docs</span>
                        )}
                      </td>
                      <td className="py-8 px-6">
                        <div className="flex items-center justify-center gap-2">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedGoal(goal);
                              setShowEditModal(true);
                            }}
                            className="p-2 bg-gray-50 text-gray-400 hover:text-[#34495e] hover:bg-gray-100 rounded-lg transition-all"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedGoal(goal);
                              setShowFeedbackModal(true);
                            }}
                            className="p-2 bg-gray-50 text-gray-400 hover:text-[#34495e] hover:bg-gray-100 rounded-lg transition-all"
                          >
                            <Star size={16} />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedGoal(goal);
                              setShowDeleteModal(true);
                            }}
                            className="p-2 bg-gray-50 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  initialEvaluations.map((evalItem) => (
                    <tr 
                      key={evalItem.id} 
                      onClick={() => setSelectedEvaluation(evalItem)}
                      className={`group hover:bg-gray-50/50 transition-all duration-300 cursor-pointer ${
                        selectedEvaluation?.id === evalItem.id ? 'bg-gray-50' : ''
                      }`}
                    >
                      <td className="py-8 px-6 font-bold text-[#2c3e50]">{evalItem.employee}</td>
                      <td className="py-8 px-6">
                        <div className="flex items-center gap-1">
                          <span className="font-black text-[#2c3e50]">{evalItem.rating}</span>
                          <Star size={14} className={evalItem.rating > 0 ? "text-[#f39c12] fill-[#f39c12]" : "text-gray-200"} />
                        </div>
                      </td>
                      <td className="py-8 px-6 text-gray-600 font-bold max-w-[200px] truncate">{evalItem.comments}</td>
                      <td className="py-8 px-6">
                        <span className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm ${
                          evalItem.status === 'Completed' ? 'bg-teal-100 text-teal-700' : 'bg-orange-100 text-orange-700'
                        }`}>
                          {evalItem.status}
                        </span>
                      </td>
                      <td className="py-8 px-6 text-gray-600 font-bold">{evalItem.date}</td>
                      <td className="py-8 px-6 text-gray-600 font-bold">{evalItem.evaluator}</td>
                      <td className="py-8 px-6">
                        <div className="flex items-center justify-center gap-2">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedEvaluation(evalItem);
                              setShowEditEvalModal(true);
                            }}
                            className="p-2 bg-gray-50 text-gray-400 hover:text-[#34495e] hover:bg-gray-100 rounded-lg transition-all"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedEvaluation(evalItem);
                              setShowDeleteEvalModal(true);
                            }}
                            className="p-2 bg-gray-50 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {activeTab === 'goals' && selectedGoal && (
          <div className="space-y-8 animate-in fade-in duration-700 delay-300">
            <h2 className="text-3xl font-black text-[#2c3e50] tracking-tight">Goal Details: {selectedGoal.title}</h2>
            
            <div className="grid grid-cols-12 gap-10">
              <div className="col-span-7 space-y-8 bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-50">
                <button 
                  onClick={() => setShowFeedbackModal(true)}
                  className="bg-[#34495e] text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-[#2c3e50] transition-all shadow-lg group"
                >
                  <Star size={20} className="text-[#f39c12] group-hover:rotate-12 transition-transform" />
                  Add Feedback
                </button>

                <div className="space-y-10">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-black text-[#2c3e50]">Goal Information</h3>
                    <div className="space-y-2">
                      <div className="text-lg font-bold text-gray-400">Employee</div>
                      <div className="text-2xl font-black text-[#2c3e50]">{selectedGoal.employee} (EMP-00{selectedGoal.id})</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-lg font-bold text-gray-400">Description</div>
                      <div className="text-2xl font-black text-[#2c3e50] leading-relaxed">{selectedGoal.desc}</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-lg font-bold text-gray-400">Due Date</div>
                      <div className="text-2xl font-black text-[#2c3e50]">{selectedGoal.date}</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="text-lg font-bold text-gray-400">Progress</div>
                    <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          selectedGoal.progress >= 75 ? 'bg-teal-500' : 'bg-orange-500'
                        }`}
                        style={{ width: `${selectedGoal.progress}%` }}
                      ></div>
                    </div>
                    <div className="text-xl font-bold text-gray-400">{selectedGoal.progress}% Complete</div>
                  </div>
                </div>
              </div>

              <div className="col-span-5 space-y-6">
                <h2 className="text-3xl font-black text-[#2c3e50] tracking-tight">Feedback</h2>
                <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-50 min-h-[400px]">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center font-bold text-[#34495e]">AD</div>
                      <div className="flex-1 space-y-4">
                        <div className="font-black text-2xl text-[#2c3e50]">Admin</div>
                        <p className="text-2xl font-bold text-gray-400 leading-relaxed italic">
                          "Great progress so far! Keep up the good work. Please ensure all endpoints are documented."
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'evaluations' && selectedEvaluation && (
          <div className="space-y-8 animate-in fade-in duration-700 delay-300">
            <h2 className="text-3xl font-black text-[#2c3e50] tracking-tight">Evaluation Details: {selectedEvaluation.employee}</h2>
            
            <div className="grid grid-cols-12 gap-10">
              <div className="col-span-7 space-y-8 bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-50">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="bg-[#f39c12]/10 p-4 rounded-2xl">
                      <Star size={32} className="text-[#f39c12] fill-[#f39c12]" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">Overall Rating</div>
                      <div className="text-4xl font-black text-[#2c3e50]">{selectedEvaluation.rating} / 5.0</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowEditEvalModal(true)}
                    className="bg-[#34495e] text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-[#2c3e50] transition-all shadow-lg group"
                  >
                    <Edit2 size={20} className="text-[#f39c12] group-hover:scale-110 transition-transform" />
                    Edit Evaluation
                  </button>
                </div>

                <div className="space-y-10">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-black text-[#2c3e50]">Evaluation Summary</h3>
                    <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                      <p className="text-2xl font-bold text-[#34495e] leading-relaxed italic">
                        "{selectedEvaluation.comments}"
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <div className="text-lg font-bold text-gray-400">Status</div>
                      <div className={`text-2xl font-black ${selectedEvaluation.status === 'Completed' ? 'text-teal-600' : 'text-orange-600'}`}>
                        {selectedEvaluation.status}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-lg font-bold text-gray-400">Evaluation Date</div>
                      <div className="text-2xl font-black text-[#2c3e50]">{selectedEvaluation.date}</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-lg font-bold text-gray-400">Evaluator</div>
                      <div className="text-2xl font-black text-[#2c3e50]">{selectedEvaluation.evaluator}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-span-5 space-y-6">
                <h2 className="text-3xl font-black text-[#2c3e50] tracking-tight">Rating Breakdown</h2>
                <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-50">
                  <div className="space-y-8">
                    {[
                      { label: 'Technical Skills', value: 90 },
                      { label: 'Communication', value: 85 },
                      { label: 'Punctuality', value: 95 },
                      { label: 'Teamwork', value: 80 },
                    ].map((item, i) => (
                      <div key={i} className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-[#34495e]">{item.label}</span>
                          <span className="text-lg font-black text-[#f39c12]">{item.value}%</span>
                        </div>
                        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-[#f39c12] rounded-full"
                            style={{ width: `${item.value}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <DeleteGoalModal 
        isOpen={showDeleteModal} 
        onClose={() => setShowDeleteModal(false)} 
        goal={selectedGoal}
      />
      <EditGoalModal 
        isOpen={showEditModal} 
        onClose={() => setShowEditModal(false)} 
        goal={selectedGoal}
      />
      <AddFeedbackModal 
        isOpen={showFeedbackModal} 
        onClose={() => setShowFeedbackModal(false)} 
        goal={selectedGoal}
      />
      <AssignGoalModal
        isOpen={showAssignModal}
        onClose={() => setShowAssignModal(false)}
      />
      <AssignEvaluationModal
        isOpen={showAddEvalModal}
        onClose={() => setShowAddEvalModal(false)}
      />
      <EditEvaluationModal
        isOpen={showEditEvalModal}
        onClose={() => setShowEditEvalModal(false)}
        evaluation={selectedEvaluation}
      />
      <DeleteEvaluationModal
        isOpen={showDeleteEvalModal}
        onClose={() => setShowDeleteEvalModal(false)}
        evaluation={selectedEvaluation}
      />
    </div>
  );
};

const App = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [companyLogo, setCompanyLogo] = useState(null);
  const [showAddEmployeeModal, setShowAddEmployeeModal] = useState(false);
  const [showRunPayrollModal, setShowRunPayrollModal] = useState(false);
  const [showApproveLeavesModal, setShowApproveLeavesModal] = useState(false);
  const [showComplianceReportsModal, setShowComplianceReportsModal] = useState(false);
  const [showAuditLogsModal, setShowAuditLogsModal] = useState(false);
  const [activeMainAction, setActiveMainAction] = useState(null);

  const [leaveRequests, setLeaveRequests] = useState([
    { name: 'Juan Dela Cruz', type: 'Vacation Leave', days: 5, action: 'Approved' },
    { name: 'Maria Santos', type: 'Emergency Leave', days: 5, action: 'Approved' },
  ]);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    birthdate: '',
    department: 'IT',
    position: '',
    salary: '',
    employmentType: 'Regular',
    dateHired: '',
    sssNumber: '',
    philHealthNumber: '',
    pagIbigNumber: '',
    tin: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();
    console.log('Employee Added:', formData);
    setShowAddEmployeeModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-10">
      {/* Navbar */}
      <nav className="bg-[#34495e] text-white px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-2">
          {companyLogo ? (
            <img src={companyLogo} alt="Company Logo" className="h-10 w-10 object-contain rounded-lg bg-white p-1 shadow-sm" />
          ) : (
            <span className="text-xl font-bold text-gray-300">Logo</span>
          )}
          <span className="text-2xl font-semibold tracking-wide">Altivra HR</span>
        </div>
        <div className="flex items-center gap-8">
          <button className="relative p-2 hover:bg-white/10 rounded-full transition">
            <Bell size={24} className="text-[#f1c40f] fill-[#f1c40f]" />
            <span className="absolute top-2 right-2 bg-red-500 w-2.5 h-2.5 rounded-full border-2 border-[#34495e]"></span>
          </button>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#f39c12] rounded-full flex items-center justify-center font-bold text-gray-800 text-lg shadow-inner">
              JD
            </div>
            <div className="text-sm">
              <div className="font-bold text-lg leading-tight">Juan Dela Cruz</div>
              <div className="text-xs text-gray-300 font-medium">Administrator</div>
            </div>
          </div>
          <button className="flex items-center gap-2 bg-[#2c3e50] border border-gray-600 px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition font-bold shadow-sm">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      <div className="max-w-[1600px] mx-auto px-8 py-8 space-y-8">
        <WelcomeHeader />

        {currentView === 'dashboard' && (
          <>

        {/* Stats Row */}
        <div className="grid grid-cols-5 gap-6">
          {[
            { label: 'Total Employees', value: '156', icon: <Users size={32} />, color: 'bg-[#fce9d1] text-[#e67e22]', badge: '+5' },
            { label: 'Active Employees', value: '156', icon: <User size={32} />, color: 'bg-[#d6eaf8] text-[#2980b9]', badge: '95%', badgeColor: 'text-green-500 bg-green-50' },
            { label: 'Late Today', value: '156', icon: <Clock size={32} />, color: 'bg-[#ebedef] text-[#34495e]' },
            { label: 'On Leave Today', value: '8', icon: <Umbrella size={32} />, color: 'bg-[#fce9d1] text-[#e67e22]' },
            { label: 'Absent Today', value: '8', icon: <User size={32} />, color: 'bg-[#d6eaf8] text-[#2980b9]' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start justify-between group hover:shadow-md transition duration-300">
              <div className="space-y-3">
                <div className={`${stat.color} p-4 rounded-2xl shadow-sm`}>{stat.icon}</div>
                <div className="text-4xl font-extrabold text-[#2c3e50] tracking-tight">{stat.value}</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-[0.1em] font-bold">{stat.label}</div>
              </div>
              {stat.badge && (
                <div className={`px-2.5 py-1 rounded-xl text-xs font-black ${stat.badgeColor || 'bg-green-100 text-green-600'} flex items-center gap-1 shadow-sm`}>
                  {stat.badge.startsWith('+') && <ArrowUpRight size={14} />}
                  {stat.badge}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 space-y-6">
          <h2 className="font-extrabold text-2xl text-[#2c3e50]">Quick Actions</h2>
          <div className="grid grid-cols-7 gap-6">
            {[
              { label: 'Employees', icon: <Users size={28} />, view: 'employees' },
              { label: 'Attendance', icon: <Clock size={28} />, view: 'attendance' },
              { label: 'Payroll', icon: <Receipt size={28} />, view: 'payroll' },
              { label: 'Leave Request', icon: <Calendar size={28} />, view: 'leave_requests' },
              { label: 'Reports', icon: <BarChart2 size={28} />, view: 'reports' },
              { label: 'Performance Goal', icon: <Target size={28} />, view: 'performance_goals' },
              { label: 'Settings', icon: <Settings size={28} />, view: 'settings' },
            ].map((action, i) => (
              <button 
                key={i} 
                onClick={() => action.view && setCurrentView(action.view)}
                className="flex flex-col items-center justify-center gap-4 p-6 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-[#34495e] hover:text-white transition-all duration-300 group shadow-sm hover:shadow-xl hover:-translate-y-1 w-full"
              >
                <div className="p-4 bg-white rounded-xl text-[#34495e] group-hover:bg-[#2c3e50] group-hover:text-white shadow-md transition-colors">
                  {action.icon}
                </div>
                <span className="text-xs font-black uppercase tracking-[0.15em] text-[#34495e] group-hover:text-white transition-colors">{action.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Action Buttons */}
        <div className="grid grid-cols-3 gap-8">
          <button 
            onClick={() => {
              setShowAddEmployeeModal(true);
            }}
            className="bg-white text-[#34495e] border-2 border-gray-100 hover:bg-[#f39c12] hover:text-white hover:border-[#f39c12] py-6 px-10 rounded-2xl flex items-center justify-center gap-4 text-xl font-bold transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-1 group"
          >
            <Plus size={24} className="text-[#f39c12] group-hover:text-white transition-colors" />
            <span>Add Employee</span>
          </button>
          <button 
            onClick={() => {
              setShowRunPayrollModal(true);
            }}
            className="bg-white text-[#34495e] border-2 border-gray-100 hover:bg-[#f39c12] hover:text-white hover:border-[#f39c12] py-6 px-10 rounded-2xl flex items-center justify-center gap-4 text-xl font-bold transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-1 group"
          >
            <Play size={24} className="text-[#f39c12] fill-[#f39c12] group-hover:text-white group-hover:fill-white transition-colors" />
            <span>Run Payroll</span>
          </button>
          <button 
            onClick={() => {
              setCurrentView('leave_requests');
            }}
            className="bg-white text-[#34495e] border-2 border-gray-100 hover:bg-[#f39c12] hover:text-white hover:border-[#f39c12] py-6 px-10 rounded-2xl flex items-center justify-center gap-4 text-xl font-bold transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-1 group"
          >
            <CheckCircle size={24} className="text-[#f39c12] group-hover:text-white transition-colors" />
            <span>Approve Leaves</span>
          </button>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Attendance Trend */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Calendar className="text-[#f39c12]" size={28} />
                <h2 className="font-extrabold text-xl text-[#2c3e50]">Attendance Trend</h2>
              </div>
              <div className="flex bg-gray-100 p-1 rounded-xl shadow-inner">
                <button className="px-4 py-1.5 bg-[#f39c12] text-white text-xs rounded-lg font-black shadow-md">Weekly</button>
                <button className="px-4 py-1.5 text-gray-500 text-xs rounded-lg font-black hover:bg-gray-200 transition">Monthly</button>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} dx={-10} />
                  <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                  <Legend verticalAlign="top" align="center" iconType="circle" wrapperStyle={{paddingBottom: '20px'}} />
                  <Line type="monotone" dataKey="present" stroke="#27ae60" strokeWidth={4} dot={{r: 4, fill: '#27ae60', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} />
                  <Line type="monotone" dataKey="late" stroke="#f39c12" strokeWidth={4} dot={{r: 4, fill: '#f39c12', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Payroll Cost Overview */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 space-y-6">
            <div className="flex items-center gap-3">
              <Receipt className="text-[#f39c12]" size={28} />
              <h2 className="font-extrabold text-xl text-[#2c3e50]">Payroll Cost Overview</h2>
            </div>
            <div className="text-right text-[10px] font-black text-[#94a3b8] flex items-center justify-end gap-3 tracking-widest uppercase">
              <div className="w-5 h-2.5 bg-[#f39c12] rounded-sm shadow-sm"></div>
              PAYROLL COST (₱)
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={payrollData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} dy={10} />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} 
                    tickFormatter={(v) => `${(v/1000).toFixed(0)}K`}
                    dx={-10}
                  />
                  <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                  <Bar dataKey="cost" fill="#f39c12" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Tables Section */}
        <div className="grid grid-cols-2 gap-6">
          {/* Recent Attendance Logs */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-8 flex justify-between items-center border-b border-gray-50 bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border-4 border-[#f39c12] border-t-transparent animate-spin-slow"></div>
                <h2 className="font-extrabold text-xl text-[#2c3e50]">Recent Attendance Logs</h2>
              </div>
              <button 
                onClick={() => setCurrentView('attendance')}
                className="text-sm text-[#94a3b8] font-black uppercase tracking-widest hover:text-[#f39c12] transition-colors"
              >
                View All
              </button>
            </div>
            <div className="p-8">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[#94a3b8] font-black text-xs uppercase tracking-[0.2em] border-b border-gray-100">
                    <th className="pb-6 px-4">Employee</th>
                    <th className="pb-6 px-4 text-center">Time</th>
                    <th className="pb-6 px-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {attendanceLogs.map((log, i) => (
                    <tr key={i} className="group hover:bg-gray-50 transition-colors">
                      <td className="py-5 px-4 font-bold text-[#34495e]">{log.name}</td>
                      <td className="py-5 px-4 text-center text-[#94a3b8] font-semibold">{log.time}</td>
                      <td className="py-5 px-4 text-center">
                        <span className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${log.color}`}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pending Leave Requests */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-8 flex justify-between items-center border-b border-gray-50 bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="bg-[#f39c12] p-2 rounded-xl text-white shadow-md">
                  <Play size={20} className="rotate-[-90deg] fill-white" />
                </div>
                <h2 className="font-extrabold text-xl text-[#2c3e50]">Pending Leave Requests</h2>
              </div>
              <button 
                onClick={() => setShowApproveLeavesModal(true)}
                className="text-sm text-[#94a3b8] font-black uppercase tracking-widest hover:text-[#f39c12] transition-colors"
              >
                View All
              </button>
            </div>
            <div className="p-8">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[#94a3b8] font-black text-xs uppercase tracking-[0.2em] border-b border-gray-100">
                    <th className="pb-6 px-4">Employee</th>
                    <th className="pb-6 px-4">Type</th>
                    <th className="pb-6 px-4 text-center">Days</th>
                    <th className="pb-6 px-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {leaveRequests.map((leave, i) => (
                    <tr key={i} className="group hover:bg-gray-50 transition-colors">
                      <td className="py-5 px-4 font-bold text-[#34495e]">{leave.name}</td>
                      <td className="py-5 px-4 text-[#94a3b8] font-semibold">{leave.type}</td>
                      <td className="py-5 px-4 text-center text-[#34495e] font-bold">{leave.days}</td>
                      <td className="py-5 px-4 text-center">
                        {leave.action === 'Approved' ? (
                          <button className="bg-[#27ae60] text-white px-8 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-md">
                            Approved
                          </button>
                        ) : leave.action === 'Rejected' ? (
                          <button className="bg-[#e74c3c] text-white px-8 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-md">
                            Rejected
                          </button>
                        ) : (
                          <div className="flex items-center justify-center gap-2">
                            <button 
                              onClick={() => {
                                const updated = [...leaveRequests];
                                updated[i].action = 'Approved';
                                setLeaveRequests(updated);
                              }}
                              className="bg-[#27ae60] text-white p-2 rounded-lg hover:bg-[#219150] shadow-md transition-all"
                            >
                              <CheckCircle size={14} />
                            </button>
                            <button 
                              onClick={() => {
                                const updated = [...leaveRequests];
                                updated[i].action = 'Rejected';
                                setLeaveRequests(updated);
                              }}
                              className="bg-[#e74c3c] text-white p-2 rounded-lg hover:bg-[#c0392b] shadow-md transition-all"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Activity and Bottom Cards Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity (Labled as Recent Attendance Logs in image) */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-8 flex justify-between items-center border-b border-gray-50 bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border-4 border-[#f39c12] border-t-transparent"></div>
                <h2 className="font-extrabold text-xl text-[#2c3e50]">Recent Attendance Logs</h2>
              </div>
              <button 
                onClick={() => setCurrentView('attendance')}
                className="text-sm text-[#94a3b8] font-black uppercase tracking-widest hover:text-[#f39c12] transition-colors"
              >
                View All
              </button>
            </div>
            <div className="p-8 space-y-0">
              {activities.map((act, i) => (
                <div key={i} className="flex items-start gap-6 py-6 group hover:bg-gray-50 px-4 rounded-xl transition-colors border-b border-gray-50 last:border-0">
                  <div className="p-3 bg-slate-100 rounded-xl text-[#34495e] shadow-sm group-hover:bg-[#34495e] group-hover:text-white transition-colors">
                    {act.icon}
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-[#2c3e50] text-lg">{act.text}</div>
                    <div className="text-sm text-[#94a3b8] font-medium mt-1">
                      {act.time} <span className="mx-2">•</span> by <span className="text-[#34495e] font-bold">{act.user}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Cards Grid */}
          <div className="grid grid-cols-2 gap-8">
            {[
              { title: 'Compliance Reports', desc: 'PH statutory compliance', icon: <FileCheck size={32} />, onClick: () => setShowComplianceReportsModal(true) },
              { title: 'Audit Logs', desc: 'Track system changes', icon: <History size={32} />, onClick: () => setShowAuditLogsModal(true) },
              { title: 'System Settings', desc: 'Manage preferences', icon: <Settings size={32} />, onClick: () => setCurrentView('settings') },
              { title: 'User Management', desc: 'Manage admin accounts', icon: <UserCog size={32} />, onClick: () => setCurrentView('settings') },
            ].map((card, i) => (
              <div 
                key={i} 
                onClick={card.onClick}
                className="bg-white p-10 rounded-2xl shadow-lg flex flex-col items-center justify-center gap-6 text-center group hover:bg-[#34495e] transition-all duration-300 border border-gray-100 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
              >
                <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center text-[#34495e] group-hover:bg-white group-hover:text-[#f39c12] shadow-md transition-all duration-300 group-hover:rotate-6">
                  {card.icon}
                </div>
                <div>
                  <div className="font-extrabold text-xl text-[#2c3e50] group-hover:text-white transition-colors">{card.title}</div>
                  <div className="text-sm text-[#94a3b8] group-hover:text-gray-300 transition-colors mt-2 font-medium">{card.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
          </>
        )}

        {currentView === 'attendance' && (
          <AttendanceMonitoring onBack={() => setCurrentView('dashboard')} />
        )}

        {currentView === 'employees' && (
          <EmployeeManagement 
            onBack={() => setCurrentView('dashboard')} 
            onAddEmployee={() => setShowAddEmployeeModal(true)} 
          />
        )}

        {currentView === 'payroll' && (
          <PayrollManagement 
            onBack={() => setCurrentView('dashboard')} 
            onRunPayroll={() => setShowRunPayrollModal(true)} 
          />
        )}

        {currentView === 'leave_requests' && (
          <LeaveRequestsManagement 
            onBack={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'reports' && (
          <ReportsAnalytics 
            onBack={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'settings' && (
          <SystemSettings 
            onBack={() => setCurrentView('dashboard')}
            companyLogo={companyLogo}
            setCompanyLogo={setCompanyLogo}
          />
        )}

        {currentView === 'performance_goals' && (
          <PerformanceGoals 
            onBack={() => setCurrentView('dashboard')}
          />
        )}
      </div>
      
      <AddEmployeeModal 
        isOpen={showAddEmployeeModal}
        onClose={() => setShowAddEmployeeModal(false)}
        formData={formData}
        handleInputChange={handleInputChange}
        handleSubmit={handleAddEmployee}
      />

      <RunPayrollModal 
        isOpen={showRunPayrollModal}
        onClose={() => setShowRunPayrollModal(false)}
      />

      <ApproveLeavesModal 
        isOpen={showApproveLeavesModal}
        onClose={() => setShowApproveLeavesModal(false)}
        leaveRequests={leaveRequests}
        setLeaveRequests={setLeaveRequests}
      />

      <ComplianceReportsModal 
        isOpen={showComplianceReportsModal}
        onClose={() => setShowComplianceReportsModal(false)}
      />

      <ComingSoonModal 
        isOpen={showAuditLogsModal}
        onClose={() => setShowAuditLogsModal(false)}
        title="Audit Logs"
        icon={History}
      />
    </div>
  );
};

export default App;