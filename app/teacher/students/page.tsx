'use client';

import { useEffect, useState } from 'react';

type Student = {
  id: string;
  student_id: string;
  name_km: string;
  name_en: string;
  grade: string;
  class_name: string;
  active: boolean;
};

export default function TeacherStudentsPage() {
  const [code, setCode] = useState('');
  const [students, setStudents] = useState<Student[]>([]);
  const [message, setMessage] = useState('');

  const [form, setForm] = useState({
    student_id: '',
    name_km: '',
    name_en: '',
    grade: '',
    class_name: '',
    pin: ''
  });

  async function loadStudents(teacherCode: string) {
    const res = await fetch(
      '/api/teacher/students?code=' + encodeURIComponent(teacherCode)
    );

    if (!res.ok) {
      setMessage('លេខកូដគ្រូមិនត្រឹមត្រូវ');
      return;
    }

    const data = await res.json();
    setStudents(data.items || []);
    setMessage('');
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const c = params.get('code') || '';

    setCode(c);

    if (c) {
      loadStudents(c);
    }
  }, []);

  async function addStudent() {
    setMessage('');

    const res = await fetch('/api/teacher/students', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        code,
        ...form
      })
    });

    const data = await res.json();

    if (!res.ok) {
      setMessage(data.error || 'មិនអាចបន្ថែមសិស្សបាន');
      return;
    }

    setMessage('បានបន្ថែមសិស្សជោគជ័យ ✅');

    setForm({
      student_id: '',
      name_km: '',
      name_en: '',
      grade: '',
      class_name: '',
      pin: ''
    });

    loadStudents(code);
  }

  async function resetPin(student: Student) {
    const pin = prompt(
      `បញ្ចូល PIN ថ្មីសម្រាប់ ${student.name_km || student.name_en}`
    );

    if (!pin) return;

    const res = await fetch('/api/teacher/students', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        code,
        id: student.id,
        pin
      })
    });

    if (res.ok) {
      alert('បានប្តូរ PIN ជោគជ័យ ✅');
    } else {
      alert('មិនអាចប្តូរ PIN បាន');
    }
  }

  async function toggleActive(student: Student) {
    const res = await fetch('/api/teacher/students', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        code,
        id: student.id,
        active: !student.active
      })
    });

    if (res.ok) {
      loadStudents(code);
    }
  }

  return (
    <main className="shell">
      <div className="top">
        <div>
          <div className="brand">EthicaGrow</div>
          <div className="sub">គ្រប់គ្រងសិស្ស</div>
        </div>
      </div>

      <div className="card">
        <h2>➕ បន្ថែមសិស្សថ្មី</h2>

        <div className="field">
          <label>Student ID</label>
          <input
            value={form.student_id}
            onChange={(e) =>
              setForm({ ...form, student_id: e.target.value })
            }
          />
        </div>

        <div className="field">
          <label>ឈ្មោះខ្មែរ</label>
          <input
            value={form.name_km}
            onChange={(e) =>
              setForm({ ...form, name_km: e.target.value })
            }
          />
        </div>

        <div className="field">
          <label>English Name</label>
          <input
            value={form.name_en}
            onChange={(e) =>
              setForm({ ...form, name_en: e.target.value })
            }
          />
        </div>

        <div className="field">
          <label>Grade</label>
          <input
            placeholder="Grade 7"
            value={form.grade}
            onChange={(e) =>
              setForm({ ...form, grade: e.target.value })
            }
          />
        </div>

        <div className="field">
          <label>Class</label>
          <input
            placeholder="A"
            value={form.class_name}
            onChange={(e) =>
              setForm({ ...form, class_name: e.target.value })
            }
          />
        </div>

        <div className="field">
          <label>PIN</label>
          <input
            type="password"
            value={form.pin}
            onChange={(e) =>
              setForm({ ...form, pin: e.target.value })
            }
          />
        </div>

        <button className="btn" onClick={addStudent}>
          រក្សាទុកសិស្ស
        </button>

        {message && (
          <div className="notice" style={{ marginTop: 12 }}>
            {message}
          </div>
        )}
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <h2>👥 បញ្ជីសិស្ស</h2>

        {!students.length ? (
          <div className="muted">មិនទាន់មានសិស្ស</div>
        ) : (
          <div className="tableWrap">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>ឈ្មោះ</th>
                  <th>English</th>
                  <th>ថ្នាក់</th>
                  <th>ស្ថានភាព</th>
                  <th>សកម្មភាព</th>
                </tr>
              </thead>

              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td>{s.student_id}</td>
                    <td>{s.name_km}</td>
                    <td>{s.name_en}</td>
                    <td>
                      {s.grade} {s.class_name}
                    </td>
                    <td>{s.active ? 'សកម្ម' : 'បិទ'}</td>
                    <td>
                      <button onClick={() => resetPin(s)}>
                        🔑 PIN
                      </button>

                      {' '}

                      <button onClick={() => toggleActive(s)}>
                        {s.active ? 'បិទ' : 'បើក'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
