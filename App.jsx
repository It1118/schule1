import React, { useState } from 'react';
import './App.css';

const ElternPlattform = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  const adminCredentials = {
    username: 'Noah',
    password: 'Noih-1904–X!'
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === adminCredentials.username && password === adminCredentials.password) {
      setIsLoggedIn(true);
      setLoginError('');
      setUsername('');
      setPassword('');
    } else {
      setLoginError('Ungültige Anmeldedaten');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('dashboard');
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, {
        id: Date.now(),
        text: newMessage,
        sender: 'Admin',
        time: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
      }]);
      setNewMessage('');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="login-icon">🏫</div>
            <h1>ElternPortal</h1>
            <p>Schulverbindungsplattform</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Benutzername</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Benutzername eingeben"
              />
            </div>

            <div className="form-group">
              <label>Passwort</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Passwort eingeben"
              />
            </div>

            {loginError && (
              <div className="error-message">
                {loginError}
              </div>
            )}

            <button type="submit" className="login-button">
              🔓 Anmelden
            </button>
          </form>

          <div className="login-footer">
            <p><strong>Demo Admin Zugang:</strong></p>
            <p>Benutzer: Noah</p>
            <p>Passwort: Noih-1904–X!</p>
          </div>
        </div>
      </div>
    );
  }

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'schueler', label: 'Schüler', icon: '👥' },
    { id: 'noten', label: 'Noten', icon: '📈' },
    { id: 'nachrichten', label: 'Nachrichten', icon: '💬' },
    { id: 'announcements', label: 'Ankündigungen', icon: '📣' },
    { id: 'einstellungen', label: 'Einstellungen', icon: '⚙️' }
  ];

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="user-avatar">N</div>
          <div className="user-info">
            <p className="user-name">Noah</p>
            <p className="user-role">Admin</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`nav-button ${currentPage === item.id ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <button onClick={handleLogout} className="logout-button">
          🚪 Abmelden
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Dashboard Page */}
        {currentPage === 'dashboard' && (
          <div className="page-content">
            <h1>Dashboard</h1>

            <div className="stats-grid">
              {[
                { label: 'Schüler insgesamt', value: '45', icon: '👥' },
                { label: 'Nachrichten', value: '12', icon: '💬' },
                { label: 'Durchschn. Note', value: '2,3', icon: '📈' },
                { label: 'Anwesend heute', value: '44', icon: '✅' }
              ].map((card, idx) => (
                <div key={idx} className="stat-card">
                  <div>
                    <p className="stat-label">{card.label}</p>
                    <p className="stat-value">{card.value}</p>
                  </div>
                  <div className="stat-icon">{card.icon}</div>
                </div>
              ))}
            </div>

            <div className="events-card">
              <h2>Nächste Ereignisse</h2>
              <div className="events-list">
                {[
                  { title: 'Elternsprechtag', date: '15. November 2024', icon: '📅' },
                  { title: 'Schulausflug', date: '22. November 2024', icon: '📍' },
                  { title: 'Zwischenzeugnisse', date: '30. November 2024', icon: '📄' }
                ].map((event, idx) => (
                  <div key={idx} className="event-item">
                    <span className="event-icon">{event.icon}</span>
                    <div className="event-details">
                      <p className="event-title">{event.title}</p>
                      <p className="event-date">{event.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Schüler Page */}
        {currentPage === 'schueler' && (
          <div className="page-content">
            <h1>Schüler</h1>
            <div className="students-grid">
              {[
                { name: 'Max Mustermann', klasse: '10A', note: 'Gut', icon: 'MU' },
                { name: 'Lisa Schmidt', klasse: '10A', note: 'Sehr gut', icon: 'LS' },
                { name: 'Tom Bauer', klasse: '10B', note: 'Befriedigend', icon: 'TB' },
                { name: 'Anna Meyer', klasse: '10B', note: 'Gut', icon: 'AM' },
                { name: 'Jonas Wolf', klasse: '10A', note: 'Sehr gut', icon: 'JW' },
                { name: 'Sophie Klein', klasse: '10C', note: 'Gut', icon: 'SK' }
              ].map((student, idx) => (
                <div key={idx} className="student-card">
                  <div className="student-avatar">{student.icon}</div>
                  <p className="student-name">{student.name}</p>
                  <p className="student-class">Klasse {student.klasse}</p>
                  <div className="student-badge">
                    {student.note}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Noten Page */}
        {currentPage === 'noten' && (
          <div className="page-content">
            <h1>Noten</h1>
            <div className="table-card">
              <table className="grades-table">
                <thead>
                  <tr>
                    <th>Schüler</th>
                    <th>Fach</th>
                    <th>1. Halbjahr</th>
                    <th>2. Halbjahr</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Max Mustermann', fach: 'Mathematik', h1: '2', h2: '2' },
                    { name: 'Max Mustermann', fach: 'Deutsch', h1: '1', h2: '2' },
                    { name: 'Lisa Schmidt', fach: 'Mathematik', h1: '1', h2: '1' },
                    { name: 'Lisa Schmidt', fach: 'Englisch', h1: '1', h2: '1' },
                    { name: 'Tom Bauer', fach: 'Mathematik', h1: '3', h2: '3' }
                  ].map((row, idx) => (
                    <tr key={idx}>
                      <td>{row.name}</td>
                      <td>{row.fach}</td>
                      <td className="grade-cell">{row.h1}</td>
                      <td className="grade-cell">{row.h2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Nachrichten Page */}
        {currentPage === 'nachrichten' && (
          <div className="page-content">
            <h1>Nachrichten</h1>
            <div className="chat-container">
              {/* Contact List */}
              <div className="contact-list">
                <div className="contact-header">
                  <h2>Kontakte</h2>
                </div>
                <div className="contacts">
                  {[
                    { name: 'Schulleitung', role: 'Direktor' },
                    { name: 'Klassenlehrer', role: '10A' },
                    { name: 'Elternbeirat', role: 'Vorsitz' },
                    { name: 'Sekretariat', role: 'Verwaltung' }
                  ].map((contact, idx) => (
                    <div key={idx} className="contact-item">
                      <p className="contact-name">{contact.name}</p>
                      <p className="contact-role">{contact.role}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat Area */}
              <div className="chat-area">
                <div className="chat-header">
                  <h2>Schulleitung</h2>
                </div>

                <div className="chat-messages">
                  {messages.length === 0 ? (
                    <div className="no-messages">
                      <p>Keine Nachrichten vorhanden</p>
                    </div>
                  ) : (
                    messages.map(msg => (
                      <div key={msg.id} className="message">
                        <p className="message-text">{msg.text}</p>
                        <p className="message-time">{msg.time}</p>
                      </div>
                    ))
                  )}
                </div>

                <div className="chat-input-area">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Nachricht eingeben..."
                    className="chat-input"
                  />
                  <button onClick={sendMessage} className="send-button">
                    ✈️
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Ankündigungen Page */}
        {currentPage === 'announcements' && (
          <div className="page-content">
            <h1>Ankündigungen</h1>
            <div className="announcements-list">
              {[
                { title: 'Schuljahresstart 2024/2025', content: 'Das neue Schuljahr startet am 1. September mit einer Willkommensveranstaltung für alle Schüler.', date: '25.08.2024', priority: 'high' },
                { title: 'Neue Pausenregelung', content: 'Ab sofort gelten neue Pausenzeiten. Bitte beachten Sie den aktualisierten Stundenplan.', date: '20.08.2024', priority: 'medium' },
                { title: 'Elternabend', content: 'Der erste Elternabend des Schuljahres findet am 15. September um 19:30 Uhr statt.', date: '18.08.2024', priority: 'medium' },
                { title: 'Schultausch Programm', content: 'Interessierte Schüler können sich bis 31. August für unser Schultausch Programm mit der Partnerschule anmelden.', date: '10.08.2024', priority: 'low' }
              ].map((announcement, idx) => (
                <div key={idx} className={`announcement-card priority-${announcement.priority}`}>
                  <div className="announcement-header">
                    <h2>{announcement.title}</h2>
                    <span className={`priority-badge priority-${announcement.priority}`}>
                      {announcement.priority === 'high' ? 'Wichtig' : announcement.priority === 'medium' ? 'Mittel' : 'Standard'}
                    </span>
                  </div>
                  <p className="announcement-content">{announcement.content}</p>
                  <p className="announcement-date">📅 {announcement.date}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Einstellungen Page */}
        {currentPage === 'einstellungen' && (
          <div className="page-content">
            <h1>Einstellungen</h1>
            <div className="settings-container">
              {/* Profil */}
              <div className="settings-card">
                <h2>Profil</h2>
                <div className="settings-form">
                  <div className="form-group">
                    <label>Name</label>
                    <input type="text" defaultValue="Noah" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" defaultValue="noah@example.com" />
                  </div>
                </div>
              </div>

              {/* Benachrichtigungen */}
              <div className="settings-card">
                <h2>Benachrichtigungen</h2>
                <div className="notifications-list">
                  {[
                    { label: 'Email Benachrichtigungen', enabled: true },
                    { label: 'Noten Benachrichtigungen', enabled: true },
                    { label: 'Ankündigungs Benachrichtigungen', enabled: false }
                  ].map((item, idx) => (
                    <div key={idx} className="notification-item">
                      <label>{item.label}</label>
                      <input type="checkbox" defaultChecked={item.enabled} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ElternPlattform;
