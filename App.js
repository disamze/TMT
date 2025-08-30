// App.js
import React, { useState, useEffect } from "react";
import "./App.css";

const sampleUsers = [
  { email: "tmtshashi@tmt.com", password: "Shashi@tmt12", role: "admin" },
  { email: "teach1@tmt.com", password: "teachfortmt@12", role: "teacher" },
  { email: "Sameer@tmt.com", password: "Sameer@123", role: "student" },
];

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    const user = sampleUsers.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      onLogin(user);
    } else {
      setError("Invalid credentials");
    }
  }

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoFocus
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      {error && <p className="error-msg">{error}</p>}
      <div className="sample-cred">
        <b>Sample Credentials:</b>
        <p>Admin: tmtshashi@tmt.com / Shashi@tmt12</p>
        <p>Teacher: teach1@tmt.com / teachfortmt@12</p>
        <p>Student: Sameer@tmt.com / Sameer@123</p>
      </div>
    </div>
  );
}

function Sidebar({ role, onLogout, toggleSidebar, sidebarOpen }) {
  return (
    <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
      <button className="toggle-btn" onClick={toggleSidebar}>
        {sidebarOpen ? "⬅" : "➡"}
      </button>
      <h3>Institute Portal</h3>
      <nav>
        {role === "admin" && (
          <>
            <a href="#admin-users">Manage Users</a>
            <a href="#admin-materials">Manage Materials</a>
          </>
        )}
        {role === "teacher" && (
          <>
            <a href="#teacher-materials">Materials</a>
            <a href="#teacher-students">Students</a>
          </>
        )}
        {role === "student" && <a href="#student-materials">Study Materials</a>}
      </nav>
      <button className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}

function AdminDashboard({ users, addUser, removeUser, materials, addMaterial, removeMaterial }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  function handleAddUser(e) {
    e.preventDefault();
    addUser({ email, password, role });
    setEmail("");
    setPassword("");
  }

  function handleAddMaterial(e) {
    e.preventDefault();
    const name = e.target.elements.materialName.value.trim();
    if (name) {
      addMaterial({ id: Date.now(), name, uploadedBy: "admin" });
      e.target.reset();
    }
  }

  return (
    <div className="dashboard">
      <section id="admin-users">
        <h2>User Management</h2>
        <form onSubmit={handleAddUser}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit">Add User</button>
        </form>

        <ul className="user-list">
          {users.map((u) => (
            <li key={u.email}>
              <b>{u.email}</b> ({u.role}){" "}
              <button onClick={() => removeUser(u.email)}>Remove</button>
            </li>
          ))}
        </ul>
      </section>

      <section id="admin-materials">
        <h2>Manage Materials</h2>
        <form onSubmit={handleAddMaterial}>
          <input type="text" name="materialName" placeholder="Material name" required />
          <button type="submit">Add Material</button>
        </form>
        <ul className="material-list">
          {materials.map((m) => (
            <li key={m.id}>
              {m.name} (uploaded by {m.uploadedBy})
              <button onClick={() => removeMaterial(m.id)}>Remove</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function TeacherDashboard({ materials, addMaterial, removeMaterial, students }) {
  function handleAddMaterial(e) {
    e.preventDefault();
    const name = e.target.elements.materialName.value.trim();
    if (name) {
      addMaterial({ id: Date.now(), name, uploadedBy: "teacher" });
      e.target.reset();
    }
  }
  return (
    <div className="dashboard">
      <section id="teacher-materials">
        <h2>Upload & Manage Materials</h2>
        <form onSubmit={handleAddMaterial}>
          <input type="text" name="materialName" placeholder="Material name" required />
          <button type="submit">Upload Material</button>
        </form>
        <ul className="material-list">
          {materials
            .filter((m) => m.uploadedBy === "teacher")
            .map((m) => (
              <li key={m.id}>
                {m.name}
                <button onClick={() => removeMaterial(m.id)}>Remove</button>
              </li>
            ))}
        </ul>
      </section>

      <section id="teacher-students">
        <h2>Students List</h2>
        <ul className="user-list">
          {students.map((s) => (
            <li key={s.email}>{s.email} ({s.role})</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function StudentDashboard({ materials }) {
  return (
    <div className="dashboard" id="student-materials">
      <h2>Study Materials</h2>
      <ul className="material-list">
        {materials.map((m) => (
          <li key={m.id}>
            {m.name} ({m.uploadedBy})
            <a href="#" onClick={(e) => e.preventDefault()}>
              Download
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Users state including admin, teachers, students
  const [users, setUsers] = useState(sampleUsers);

  // Materials uploaded by admin or teachers
  const [materials, setMaterials] = useState([
    { id: 1, name: "Math Notes Chapter 1", uploadedBy: "admin" },
    { id: 2, name: "Science Practice Questions", uploadedBy: "teacher" },
  ]);

  function addUser(newUser) {
    setUsers((prev) => [...prev, newUser]);
  }

  function removeUser(email) {
    if (email === user.email) {
      alert("Cannot remove your own account");
      return;
    }
    setUsers((prev) => prev.filter((u) => u.email !== email));
  }

  function addMaterial(material) {
    setMaterials((prev) => [...prev, material]);
  }

  function removeMaterial(id) {
    setMaterials((prev) => prev.filter((m) => m.id !== id));
  }

  function logout() {
    setUser(null);
  }

  function toggleSidebar() {
    setSidebarOpen((s) => !s);
  }

  if (!user) return <Login onLogin={setUser} />;

  const role = user.role;
  const teacherStudents = users.filter((u) => u.role === "student");

  return (
    <div className="app-container">
      <Sidebar
        role={role}
        onLogout={logout}
        toggleSidebar={toggleSidebar}
        sidebarOpen={sidebarOpen}
      />
      <main className={`main-content ${sidebarOpen ? "sidebar-open" : ""}`}>
        <h1>Welcome {user.email}</h1>
        {role === "admin" && (
          <AdminDashboard
            users={users}
            addUser={addUser}
            removeUser={removeUser}
            materials={materials}
            addMaterial={addMaterial}
            removeMaterial={removeMaterial}
          />
        )}
        {role === "teacher" && (
          <TeacherDashboard
            materials={materials}
            addMaterial={addMaterial}
            removeMaterial={removeMaterial}
            students={teacherStudents}
          />
        )}
        {role === "student" && <StudentDashboard materials={materials} />}
      </main>
    </div>
  );
}

export default App;
