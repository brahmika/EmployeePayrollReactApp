import { useState, useMemo } from "react";

const AVATAR_URLS = [
  "https://i.pravatar.cc/150?img=47",
  "https://i.pravatar.cc/150?img=12",
  "https://i.pravatar.cc/150?img=32",
  "https://i.pravatar.cc/150?img=53",
];

const SALARY_OPTIONS = [
  "₹ 10,000", "₹ 25,000", "₹ 50,000", "₹ 75,000",
  "₹ 1,00,000", "₹ 1,50,000", "₹ 2,00,000",
];

const DEPARTMENTS = ["HR", "Sales", "Finance", "Engineer", "Others"];

const DEPT_COLORS = {
  HR: "#c6f135",
  Sales: "#c6f135",
  Finance: "#c6f135",
  Engineer: "#c6f135",
  Others: "#c6f135",
};

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const YEARS = Array.from({ length: 30 }, (_, i) => 2000 + i);

const initialEmployees = [
  { id: 1, name: "Amarpa Shashanka Keerthi Kumar", gender: "Female", departments: ["Sales","HR","Finance"], salary: "₹ 10,000", startDate: "29 Oct 2019", avatar: AVATAR_URLS[0] },
  { id: 2, name: "Mohammad Salman Iqbal Shaikh", gender: "Female", departments: ["Sales","HR","Finance"], salary: "₹ 10,000", startDate: "29 Oct 2019", avatar: AVATAR_URLS[1] },
  { id: 3, name: "Bubere Qais Mohammad Muzaffar", gender: "Male", departments: ["Sales","HR","Finance"], salary: "₹ 10,000", startDate: "29 Oct 2019", avatar: AVATAR_URLS[2] },
  { id: 4, name: "Amarpa Shashanka Keerthi Kumar", gender: "Male", departments: ["Sales","HR","Finance"], salary: "₹ 10,000", startDate: "29 Oct 2019", avatar: AVATAR_URLS[3] },
  { id: 5, name: "Mohammad Salman Iqbal Shaikh", gender: "Female", departments: ["Sales","HR","Finance"], salary: "₹ 10,000", startDate: "29 Oct 2019", avatar: AVATAR_URLS[0] },
  { id: 6, name: "Bubere Qais Mohammad Muzaffar", gender: "Male", departments: ["Sales","HR","Finance"], salary: "₹ 10,000", startDate: "29 Oct 2019", avatar: AVATAR_URLS[1] },
];

const emptyForm = {
  name: "", avatar: "", gender: "", departments: [],
  salary: "", day: "", month: "", year: "", notes: "",
};

function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "18px 28px" }}>
      <div style={{
        width: 42, height: 42, background: "#f0f7e6", border: "2px solid #c6f135",
        borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5a7a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="12.01"/>
        </svg>
      </div>
      <div style={{ lineHeight: 1.1 }}>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 800, fontSize: 13, color: "#c6f135", letterSpacing: 2 }}>EMPLOYEE</div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 800, fontSize: 13, color: "#2d3748", letterSpacing: 2 }}>PAYROLL</div>
      </div>
    </div>
  );
}

function DeptBadge({ dept }) {
  return (
    <span style={{
      background: "#c6f135", color: "#2d3748", borderRadius: 4,
      padding: "2px 8px", fontSize: 11, fontWeight: 700,
      fontFamily: "'DM Sans', sans-serif", marginRight: 4,
    }}>{dept}</span>
  );
}

function EmployeeTable({ employees, onDelete, onEdit, search }) {
  const filtered = useMemo(() => {
    if (!search.trim()) return employees;
    return employees.filter(e =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.departments.some(d => d.toLowerCase().includes(search.toLowerCase()))
    );
  }, [employees, search]);

  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'DM Sans', sans-serif" }}>
      <thead>
        <tr style={{ background: "#2d3748" }}>
          {["NAME", "GENDER", "DEPARTMENT", "SALARY", "START DATE", "ACTIONS"].map(h => (
            <th key={h} style={{
              color: "#fff", padding: "13px 16px", fontSize: 12,
              fontWeight: 700, letterSpacing: 1.5, textAlign: "left",
            }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {filtered.map((emp, i) => (
          <tr key={emp.id} style={{
            background: i % 2 === 0 ? "#fff" : "#f9fbf5",
            borderBottom: "1px solid #eef2e6",
            transition: "background 0.15s",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "#f0f7e6"}
            onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? "#fff" : "#f9fbf5"}
          >
            <td style={{ padding: "11px 16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <img src={emp.avatar} alt="" style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover", border: "2px solid #c6f135" }} />
                <span style={{ fontSize: 14, fontWeight: 500, color: "#2d3748" }}>{emp.name}</span>
              </div>
            </td>
            <td style={{ padding: "11px 16px", fontSize: 14, color: "#4a5568" }}>{emp.gender}</td>
            <td style={{ padding: "11px 16px" }}>
              {emp.departments.map(d => <DeptBadge key={d} dept={d} />)}
            </td>
            <td style={{ padding: "11px 16px", fontSize: 14, color: "#4a5568" }}>{emp.salary}</td>
            <td style={{ padding: "11px 16px", fontSize: 14, color: "#4a5568" }}>{emp.startDate}</td>
            <td style={{ padding: "11px 16px" }}>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => onDelete(emp.id)} style={{
                  background: "none", border: "none", cursor: "pointer",
                  color: "#a0aec0", fontSize: 16, padding: 4,
                  borderRadius: 4, transition: "color 0.15s",
                }}
                  onMouseEnter={e => e.currentTarget.style.color = "#e53e3e"}
                  onMouseLeave={e => e.currentTarget.style.color = "#a0aec0"}
                  title="Delete"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                  </svg>
                </button>
                <button onClick={() => onEdit(emp)} style={{
                  background: "none", border: "none", cursor: "pointer",
                  color: "#a0aec0", fontSize: 16, padding: 4,
                  borderRadius: 4, transition: "color 0.15s",
                }}
                  onMouseEnter={e => e.currentTarget.style.color = "#48bb78"}
                  onMouseLeave={e => e.currentTarget.style.color = "#a0aec0"}
                  title="Edit"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                </button>
              </div>
            </td>
          </tr>
        ))}
        {filtered.length === 0 && (
          <tr><td colSpan={6} style={{ textAlign: "center", padding: 40, color: "#a0aec0", fontStyle: "italic" }}>
            No employees found.
          </td></tr>
        )}
      </tbody>
    </table>
  );
}

function FormModal({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial || emptyForm);
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const toggleDept = (d) => {
    set("departments", form.departments.includes(d)
      ? form.departments.filter(x => x !== d)
      : [...form.departments, d]
    );
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.avatar) e.avatar = "Select a profile image";
    if (!form.gender) e.gender = "Select gender";
    if (!form.departments.length) e.departments = "Select at least one department";
    if (!form.salary) e.salary = "Select salary";
    if (!form.day || !form.month || !form.year) e.startDate = "Complete the start date";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    const startDate = `${form.day} ${form.month} ${form.year}`;
    onSubmit({ ...form, startDate });
  };

  const inputStyle = {
    width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0",
    borderRadius: 8, fontSize: 14, fontFamily: "'DM Sans', sans-serif",
    outline: "none", boxSizing: "border-box", color: "#2d3748",
    transition: "border-color 0.2s",
  };

  const labelStyle = {
    fontFamily: "'DM Sans', sans-serif", fontSize: 14,
    fontWeight: 600, color: "#4a5568", minWidth: 120,
  };

  const errStyle = { color: "#e53e3e", fontSize: 12, marginTop: 4 };

  const selectStyle = {
    padding: "10px 14px", border: "1.5px solid #e2e8f0",
    borderRadius: 8, fontSize: 14, fontFamily: "'DM Sans', sans-serif",
    outline: "none", color: "#2d3748", background: "#fff", cursor: "pointer",
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100,
    }}>
      <div style={{
        background: "#fff", borderRadius: 16, padding: "36px 44px",
        width: 640, maxHeight: "90vh", overflowY: "auto",
        boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
        fontFamily: "'DM Sans', sans-serif",
      }}>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: "#2d3748", marginBottom: 28, marginTop: 0 }}>
          Employee Payroll Form
        </h2>

        {/* Name */}
        <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 20, gap: 16 }}>
          <span style={labelStyle}>Name</span>
          <div style={{ flex: 1 }}>
            <input value={form.name} onChange={e => set("name", e.target.value)}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "#c6f135"}
              onBlur={e => e.target.style.borderColor = "#e2e8f0"}
            />
            {errors.name && <div style={errStyle}>{errors.name}</div>}
          </div>
        </div>

        {/* Profile Image */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: 20, gap: 16 }}>
          <span style={labelStyle}>Profile image</span>
          <div style={{ display: "flex", gap: 16 }}>
            {AVATAR_URLS.map((url, i) => (
              <label key={i} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                <input type="radio" name="avatar" value={url}
                  checked={form.avatar === url}
                  onChange={() => set("avatar", url)}
                  style={{ accentColor: "#c6f135" }}
                />
                <img src={url} alt="" style={{
                  width: 42, height: 42, borderRadius: "50%", objectFit: "cover",
                  border: form.avatar === url ? "3px solid #c6f135" : "2px solid #e2e8f0",
                  transition: "border 0.15s",
                }} />
              </label>
            ))}
          </div>
          {errors.avatar && <div style={errStyle}>{errors.avatar}</div>}
        </div>

        {/* Gender */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: 20, gap: 16 }}>
          <span style={labelStyle}>Gender</span>
          <div style={{ display: "flex", gap: 24 }}>
            {["Male", "Female"].map(g => (
              <label key={g} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 14, color: "#4a5568" }}>
                <input type="radio" name="gender" value={g}
                  checked={form.gender === g}
                  onChange={() => set("gender", g)}
                  style={{ accentColor: "#c6f135" }}
                />
                {g}
              </label>
            ))}
          </div>
          {errors.gender && <div style={errStyle}>{errors.gender}</div>}
        </div>

        {/* Department */}
        <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 20, gap: 16 }}>
          <span style={labelStyle}>Department</span>
          <div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {DEPARTMENTS.map(d => (
                <label key={d} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 14, color: "#4a5568" }}>
                  <input type="checkbox"
                    checked={form.departments.includes(d)}
                    onChange={() => toggleDept(d)}
                    style={{ accentColor: "#c6f135" }}
                  />
                  {d}
                </label>
              ))}
            </div>
            {errors.departments && <div style={errStyle}>{errors.departments}</div>}
          </div>
        </div>

        {/* Salary */}
        <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 20, gap: 16 }}>
          <span style={labelStyle}>Salary</span>
          <div>
            <select value={form.salary} onChange={e => set("salary", e.target.value)} style={selectStyle}>
              <option value="">Select Salary</option>
              {SALARY_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.salary && <div style={errStyle}>{errors.salary}</div>}
          </div>
        </div>

        {/* Start Date */}
        <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 20, gap: 16 }}>
          <span style={labelStyle}>Start Date</span>
          <div>
            <div style={{ display: "flex", gap: 10 }}>
              <select value={form.day} onChange={e => set("day", e.target.value)} style={selectStyle}>
                <option value="">Day</option>
                {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              <select value={form.month} onChange={e => set("month", e.target.value)} style={selectStyle}>
                <option value="">Month</option>
                {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
              <select value={form.year} onChange={e => set("year", e.target.value)} style={selectStyle}>
                <option value="">Year</option>
                {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            {errors.startDate && <div style={errStyle}>{errors.startDate}</div>}
          </div>
        </div>

        {/* Notes */}
        <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 32, gap: 16 }}>
          <span style={labelStyle}>Notes</span>
          <textarea value={form.notes} onChange={e => set("notes", e.target.value)}
            rows={3} style={{ ...inputStyle, resize: "vertical" }}
            onFocus={e => e.target.style.borderColor = "#c6f135"}
            onBlur={e => e.target.style.borderColor = "#e2e8f0"}
          />
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button onClick={onCancel} style={{
            padding: "10px 28px", borderRadius: 8, border: "1.5px solid #e2e8f0",
            background: "#fff", color: "#4a5568", fontFamily: "'DM Sans', sans-serif",
            fontSize: 14, fontWeight: 600, cursor: "pointer",
            transition: "background 0.15s",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "#f7fafc"}
            onMouseLeave={e => e.currentTarget.style.background = "#fff"}
          >Cancel</button>
          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={() => setForm(initial || emptyForm)} style={{
              padding: "10px 28px", borderRadius: 8, border: "1.5px solid #e2e8f0",
              background: "#fff", color: "#4a5568", fontFamily: "'DM Sans', sans-serif",
              fontSize: 14, fontWeight: 600, cursor: "pointer",
            }}>Reset</button>
            <button onClick={handleSubmit} style={{
              padding: "10px 28px", borderRadius: 8, border: "none",
              background: "#c6f135", color: "#2d3748", fontFamily: "'DM Sans', sans-serif",
              fontSize: 14, fontWeight: 700, cursor: "pointer",
              boxShadow: "0 2px 8px rgba(198,241,53,0.4)",
              transition: "transform 0.1s, box-shadow 0.1s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(198,241,53,0.5)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 2px 8px rgba(198,241,53,0.4)"; }}
            >Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DeleteConfirm({ onConfirm, onCancel }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200,
    }}>
      <div style={{
        background: "#fff", borderRadius: 14, padding: "32px 40px",
        boxShadow: "0 12px 40px rgba(0,0,0,0.15)", textAlign: "center",
        fontFamily: "'DM Sans', sans-serif",
      }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
          </svg>
        </div>
        <h3 style={{ margin: "0 0 8px", color: "#2d3748", fontWeight: 800 }}>Delete Employee?</h3>
        <p style={{ color: "#718096", marginBottom: 24 }}>This action cannot be undone.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button onClick={onCancel} style={{
            padding: "10px 24px", borderRadius: 8, border: "1.5px solid #e2e8f0",
            background: "#fff", color: "#4a5568", fontWeight: 600, cursor: "pointer", fontSize: 14,
          }}>Cancel</button>
          <button onClick={onConfirm} style={{
            padding: "10px 24px", borderRadius: 8, border: "none",
            background: "#e53e3e", color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: 14,
          }}>Delete</button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [search, setSearch] = useState("");
  const [nextId, setNextId] = useState(initialEmployees.length + 1);

  const handleAdd = () => { setEditTarget(null); setShowForm(true); };

  const handleEdit = (emp) => {
    const [day, month, year] = emp.startDate.split(" ");
    setEditTarget({ ...emp, day, month, year });
    setShowForm(true);
  };

  const handleDelete = (id) => setDeleteId(id);

  const confirmDelete = () => {
    setEmployees(e => e.filter(x => x.id !== deleteId));
    setDeleteId(null);
  };

  const handleSubmit = (form) => {
    if (editTarget) {
      setEmployees(e => e.map(emp =>
        emp.id === editTarget.id ? { ...emp, ...form, id: editTarget.id } : emp
      ));
    } else {
      setEmployees(e => [...e, { ...form, id: nextId }]);
      setNextId(n => n + 1);
    }
    setShowForm(false);
    setEditTarget(null);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f4f7f0", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f4f7f0; }
        ::-webkit-scrollbar-thumb { background: #c6f135; border-radius: 4px; }
      `}</style>

      {/* Header */}
      <div style={{ background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
        <Logo />
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px" }}>
        {/* Toolbar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#2d3748" }}>Employee Details</h1>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {/* Search */}
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#a0aec0", display: "flex" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </span>
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search..."
                style={{
                  paddingLeft: 38, paddingRight: 14, paddingTop: 10, paddingBottom: 10,
                  border: "1.5px solid #e2e8f0", borderRadius: 8, fontSize: 14,
                  fontFamily: "'DM Sans', sans-serif", outline: "none",
                  color: "#2d3748", width: 200, transition: "border-color 0.2s",
                }}
                onFocus={e => e.target.style.borderColor = "#c6f135"}
                onBlur={e => e.target.style.borderColor = "#e2e8f0"}
              />
            </div>
            {/* Add User */}
            <button onClick={handleAdd} style={{
              background: "#c6f135", color: "#2d3748", border: "none",
              borderRadius: 8, padding: "10px 20px", fontFamily: "'DM Sans', sans-serif",
              fontSize: 14, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
              boxShadow: "0 2px 8px rgba(198,241,53,0.35)",
              transition: "transform 0.1s, box-shadow 0.1s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(198,241,53,0.5)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 2px 8px rgba(198,241,53,0.35)"; }}
            >
              <span style={{ fontSize: 18, lineHeight: 1 }}>+</span> Add User
            </button>
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
          {[
            { label: "Total Employees", value: employees.length, svg: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5a7a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
            { label: "Male", value: employees.filter(e => e.gender === "Male").length, svg: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5a7a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="10" cy="14" r="6"/><path d="M20 4l-6 6"/><path d="M15 4h5v5"/></svg> },
            { label: "Female", value: employees.filter(e => e.gender === "Female").length, svg: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5a7a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M12 14v7"/><path d="M9 18h6"/></svg> },
            { label: "Departments", value: [...new Set(employees.flatMap(e => e.departments))].length, svg: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5a7a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg> },
          ].map(stat => (
            <div key={stat.label} style={{
              flex: 1, background: "#fff", borderRadius: 12, padding: "16px 20px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)", display: "flex", alignItems: "center", gap: 14,
            }}>
              <div style={{ width: 40, height: 40, background: "#f0f7e6", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {stat.svg}
              </div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#2d3748" }}>{stat.value}</div>
                <div style={{ fontSize: 12, color: "#718096", fontWeight: 500 }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div style={{ background: "#fff", borderRadius: 14, overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.07)" }}>
          <EmployeeTable employees={employees} onDelete={handleDelete} onEdit={handleEdit} search={search} />
        </div>
        <div style={{ textAlign: "right", marginTop: 12, color: "#a0aec0", fontSize: 12 }}>
          {employees.length} employee{employees.length !== 1 ? "s" : ""} total
        </div>
      </div>

      {/* Modals */}
      {showForm && (
        <FormModal
          initial={editTarget}
          onSubmit={handleSubmit}
          onCancel={() => { setShowForm(false); setEditTarget(null); }}
        />
      )}
      {deleteId && (
        <DeleteConfirm
          onConfirm={confirmDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}