import { useMemo, useRef, useState } from 'react'
import './App.css'
import AuthScreens from './AuthScreens'
import heroOrbit1 from './assets/profile/hero-orbit-1.svg'
import heroOrbit2 from './assets/profile/hero-orbit-2.svg'
import heroOrbit3 from './assets/profile/hero-orbit-3.svg'
import lowerNotebook from './assets/profile/lower-notebook.svg'
import upperNotebook from './assets/profile/upper-notebook.svg'
import studentBadge from './assets/profile/student-badge.svg'
import floatingAccents from './assets/profile/floating-accents.svg'
import avatarFrame from './assets/profile/avatar-frame.svg'
import avatarHair from './assets/profile/avatar-hair.svg'
import avatarShirt from './assets/profile/avatar-shirt.svg'
import avatarFace from './assets/profile/avatar-face.svg'
import avatarGlasses from './assets/profile/avatar-glasses.svg'
import avatarExpression from './assets/profile/avatar-expression.svg'
import studentRole from './assets/profile/student-role.svg'

const Icon = ({ name, size = 20 }) => {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    task: <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></>,
    plus: <><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 8v8M8 12h8"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    check: <><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></>,
    search: <><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></>,
    edit: <><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></>,
    trash: <><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/></>,
    chevron: <path d="m8 10 4 4 4-4"/>,
    previous: <path d="m15 18-6-6 6-6"/>,
    next: <path d="m9 18 6-6-6-6"/>,
    arrow: <path d="m9 18 6-6-6-6"/>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
    sliders: <><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="18" r="2"/></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3"/></>,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    save: <><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/></>,
    logout: <><path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const initialTasks = [
  { id: 1, title: 'Research Report', course: 'Marketing', date: 'Dec 08', dueDate: '2026-12-08', priority: 'High', status: 'Pending', description: '' },
  { id: 2, title: 'UX Case Study', course: 'UX Design', date: 'Dec 10', dueDate: '2026-12-10', priority: 'Medium', status: 'Pending', description: '' },
  { id: 3, title: 'Web Project', course: 'Frontend', date: 'Dec 12', dueDate: '2026-12-12', priority: 'High', status: 'Pending', description: '' },
  { id: 4, title: 'Presentation', course: 'Research', date: 'Dec 02', dueDate: '2026-12-02', priority: 'Low', status: 'Completed', description: '' },
  { id: 5, title: 'User Interview', course: 'UX Design', date: 'Nov 29', dueDate: '2026-11-29', priority: 'Medium', status: 'Completed', description: '' },
]

const courses = ['Marketing', 'UX Design', 'Frontend', 'Research', 'General']

function formatTaskDate(value) {
  if (!value) return ''
  const date = new Date(`${value}T12:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit' })
}

function Header({ title, subtitle, showAddAssignment, onAddAssignment, theme, onThemeChange }) {
  return (
    <header className="topbar">
      <div><h1>{title}</h1><p>{subtitle}</p></div>
      <div className="header-actions">
        {showAddAssignment && <button className="primary header-add" onClick={onAddAssignment}><span>＋</span> Add Assignment</button>}
        {onThemeChange && <div className="theme-switch" role="group" aria-label="Color theme">
          <button type="button" className={theme === 'dark' ? 'selected' : ''} aria-pressed={theme === 'dark'} onClick={() => onThemeChange('dark')}>Dark</button>
          <button type="button" className={theme === 'light' ? 'selected' : ''} aria-pressed={theme === 'light'} onClick={() => onThemeChange('light')}>Light</button>
        </div>}
        <button className="notification" aria-label="Notifications"><Icon name="bell"/><span/></button>
        <div className="avatar" aria-label="Student profile">S</div>
      </div>
    </header>
  )
}

function Sidebar({ page, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Icon name="task" size={22}/></div><strong>STUDORA</strong></div>
      <nav className="nav" aria-label="Main navigation">
        <button className={`nav-item ${page === 'dashboard' ? 'active' : ''}`} onClick={() => onNavigate('dashboard')}><Icon name="grid"/><span>Dashboard</span></button>
        <button className={`nav-item ${page === 'tasks' ? 'active' : ''}`} onClick={() => onNavigate('tasks')}><Icon name="task"/><span>My Tasks</span></button>
        <button className={`nav-item ${page === 'add' ? 'active' : ''}`} onClick={() => onNavigate('add')}><Icon name="plus"/><span>Add Assignment</span></button>
        <button className={`nav-item ${page === 'calendar' ? 'active' : ''}`} onClick={() => onNavigate('calendar')}><Icon name="calendar"/><span>Calendar</span></button>
        <button className={`nav-item ${page === 'profile' ? 'active' : ''}`} onClick={() => onNavigate('profile')}><Icon name="user"/><span>Profile &amp; Settings</span></button>
      </nav>
      <div className="sidebar-footer">Student Academic Planner</div>
    </aside>
  )
}

function Dashboard({ onNavigate, tasks }) {
  const visibleCompleted = tasks.filter((task) => task.status === 'Completed').length
  const visiblePending = tasks.filter((task) => task.status === 'Pending').length
  const taskCountDelta = tasks.length - 5
  const dashboardStats = [
    { label: 'Total Tasks', value: 12 + taskCountDelta, note: 'All assignments.', icon: 'task', tone: 'purple' },
    { label: 'Pending', value: 7 + (visiblePending - 3), note: 'Awaiting completion.', icon: 'clock', tone: 'orange' },
    { label: 'Completed', value: 5 + (visibleCompleted - 2), note: 'Successfully finished.', icon: 'check', tone: 'green' },
    { label: 'Upcoming', value: Math.max(0, visiblePending), note: 'Due soon.', icon: 'calendar', tone: 'blue' },
  ]
  const upcomingDeadlines = tasks
    .filter((task) => task.status === 'Pending')
    .slice(0, 3)

  return (
    <>
      <Header title="Dashboard" subtitle="Your academic overview at a glance." />
      <div className="content">
        <section className="welcome">
          <div><h2>Good morning!</h2><p>Stay on top of your assignments and deadlines.</p></div>
          <div className="planner-art" aria-hidden="true">
            <div className="sparkle one"/><div className="sparkle two"/>
            <div className="mini-calendar"><div className="mini-calendar-top"/><div className="mini-calendar-grid"><i/><i/><i/><i/><i/><i/></div></div>
            <div className="assignment-card card-one"><Icon name="task" size={14}/><b/></div>
            <div className="assignment-card card-two"><Icon name="check" size={14}/><b/></div>
          </div>
          <button className="primary add-assignment" onClick={() => onNavigate('add')}><span>＋</span> Add Assignment</button>
        </section>
        <section className="stats" aria-label="Assignment statistics">
          {dashboardStats.map((item) => <article className="stat-card" key={item.label}><div><p className="stat-label">{item.label}</p><strong>{item.value}</strong><p className="stat-note">{item.note}</p></div><div className={`stat-icon ${item.tone}`}><Icon name={item.icon} size={22}/></div></article>)}
        </section>
        <section className="details-grid">
          <article className="panel deadlines">
            <h2>Upcoming Deadlines</h2>
            <div className="table-wrap"><table><thead><tr><th>Assignment</th><th>Course</th><th>Due Date</th><th>Priority</th><th>Status</th></tr></thead><tbody>
              {upcomingDeadlines.map((row) => <tr key={row.id}><td><span className="document"><Icon name="task" size={17}/></span><b>{row.title}</b></td><td>{row.course}</td><td>{row.date}</td><td><span className={`priority ${row.priority.toLowerCase()}`}/>{row.priority}</td><td><span className="status"><i/>Pending</span></td></tr>)}
            </tbody></table></div>
          </article>
          <article className="panel progress">
            <h2>Weekly Progress</h2><p>Completed assignments</p>
            <div className="progress-ring"><strong>42%</strong><span>Completion</span></div>
            <p className="completed-count"><b>5</b> of <b>12</b> tasks completed</p><button className="remaining"><Icon name="task" size={16}/> 7 tasks remaining</button>
          </article>
        </section>
        <section className="panel quick-actions"><h2>Quick Actions</h2><div className="action-buttons"><button className="primary"><Icon name="calendar" size={18}/> View Upcoming Deadlines</button><button className="soft" onClick={() => onNavigate('tasks')}><Icon name="task" size={17}/> View My Tasks</button><button className="soft"><Icon name="calendar" size={17}/> Open Calendar</button></div></section>
      </div>
    </>
  )
}

function MyTasks({ tasks, setTasks, onNavigate, onEdit }) {
  const [statusFilter, setStatusFilter] = useState('All Tasks')
  const [search, setSearch] = useState('')
  const [course, setCourse] = useState('All Courses')
  const visibleCompleted = tasks.filter((task) => task.status === 'Completed').length
  const visiblePending = tasks.filter((task) => task.status === 'Pending').length
  const taskCountDelta = tasks.length - 5

  const courses = useMemo(() => ['All Courses', ...new Set(tasks.map((task) => task.course))], [tasks])
  const visibleTasks = useMemo(() => tasks.filter((task) => {
    const matchesStatus = statusFilter === 'All Tasks' || task.status === statusFilter
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) || task.course.toLowerCase().includes(search.toLowerCase())
    const matchesCourse = course === 'All Courses' || task.course === course
    return matchesStatus && matchesSearch && matchesCourse
  }), [tasks, statusFilter, search, course])

  const markComplete = (id) => setTasks((current) => current.map((task) => task.id === id ? { ...task, status: 'Completed' } : task))
  const deleteTask = (id) => setTasks((current) => current.filter((task) => task.id !== id))

  return (
    <>
      <Header title="My Tasks" subtitle="Organize, track and manage your assignments." showAddAssignment onAddAssignment={() => onNavigate('add')} />
      <div className="tasks-content">
        <section className="task-overview" aria-label="Task overview">
          <article className="task-stat total"><div><p>Total Tasks</p><strong>{12 + taskCountDelta}</strong></div><div className="task-stat-icon purple"><Icon name="task" size={22}/></div></article>
          <article className="task-stat"><div><p>Pending</p><strong>{7 + (visiblePending - 3)}</strong></div><div className="task-stat-icon orange"><Icon name="clock" size={22}/></div></article>
          <article className="task-stat"><div><p>Completed</p><strong>{5 + (visibleCompleted - 2)}</strong></div><div className="task-stat-icon green"><Icon name="check" size={22}/></div></article>
        </section>
        <section className="assignments-panel">
          <h2>All Assignments</h2>
          <div className="task-toolbar">
            <div className="status-tabs">
              {['All Tasks', 'Pending', 'Completed'].map((status) => <button key={status} className={statusFilter === status ? 'active' : ''} onClick={() => setStatusFilter(status)}>{status}</button>)}
            </div>
            <label className="search-field"><Icon name="search" size={16}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search assignments..." /></label>
            <label className="course-field"><select value={course} onChange={(event) => setCourse(event.target.value)}>{courses.map((item) => <option key={item} value={item}>{item === 'All Courses' ? 'Filter by course' : item}</option>)}</select><Icon name="chevron" size={16}/></label>
          </div>
          <div className="tasks-table-wrap">
            <table className="tasks-table">
              <thead><tr><th>Assignment</th><th>Course</th><th>Deadline</th><th>Priority</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>{visibleTasks.map((task) => (
                <tr key={task.id}>
                  <td><span className="document"><Icon name="task" size={17}/></span><b>{task.title}</b></td>
                  <td>{task.course}</td>
                  <td>{task.date}</td>
                  <td><span className={`priority ${task.priority.toLowerCase()}`}/>{task.priority}</td>
                  <td><span className={`task-status ${task.status.toLowerCase()}`}>{task.status === 'Completed' ? <Icon name="check" size={14}/> : <i/>}{task.status}</span></td>
                  <td><div className="task-actions"><button className="edit" aria-label={`Edit ${task.title}`} onClick={() => onEdit(task)}><Icon name="edit" size={18}/></button><button className={task.status === 'Completed' ? 'completed-action' : 'complete'} aria-label={task.status === 'Completed' ? `${task.title} is completed` : `Mark ${task.title} complete`} disabled={task.status === 'Completed'} onClick={() => markComplete(task.id)}><Icon name="check" size={18}/></button><button className="delete" aria-label={`Delete ${task.title}`} onClick={() => deleteTask(task.id)}><Icon name="trash" size={18}/></button></div></td>
                </tr>
              ))}</tbody>
            </table>
            {visibleTasks.length === 0 && <div className="empty-tasks">No assignments found.</div>}
          </div>
          <div className="tasks-footer"><span>Select a task to edit, mark as completed, or delete.</span><b>{visibleTasks.length} assignment{visibleTasks.length === 1 ? '' : 's'} shown</b></div>
        </section>
      </div>
    </>
  )
}

function dateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function Calendar({ tasks, onNavigate }) {
  const [viewDate, setViewDate] = useState(() => new Date(2026, 11, 5))
  const [selectedDate, setSelectedDate] = useState(null)
  const [viewMode, setViewMode] = useState('month')
  const today = new Date(2026, 11, 5)
  const monthTitle = viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const monthStart = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1)
  const firstGridDate = new Date(monthStart)
  firstGridDate.setDate(monthStart.getDate() - ((monthStart.getDay() + 6) % 7))
  const monthGridDays = Math.ceil(((monthStart.getDay() + 6) % 7 + new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate()) / 7) * 7
  const weekStart = new Date(selectedDate ? `${selectedDate}T12:00:00` : viewDate)
  weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7))
  const visibleDates = Array.from({ length: viewMode === 'month' ? monthGridDays : 7 }, (_, index) => {
    const date = new Date(viewMode === 'month' ? firstGridDate : weekStart)
    date.setDate(date.getDate() + index)
    return date
  })
  const tasksByDate = new Map()
  tasks.forEach((task) => {
    if (!task.dueDate) return
    const dateTasks = tasksByDate.get(task.dueDate) || []
    dateTasks.push(task)
    tasksByDate.set(task.dueDate, dateTasks)
  })
  const monthTasks = tasks
    .filter((task) => task.dueDate?.startsWith(`${viewDate.getFullYear()}-${String(viewDate.getMonth() + 1).padStart(2, '0')}`) && task.status === 'Pending')
    .sort((left, right) => left.dueDate.localeCompare(right.dueDate))
  const sidebarTasks = selectedDate ? (tasksByDate.get(selectedDate) || []) : monthTasks

  const changePeriod = (amount) => {
    if (viewMode === 'week') {
      const next = new Date(selectedDate ? `${selectedDate}T12:00:00` : viewDate)
      next.setDate(next.getDate() + amount * 7)
      setViewDate(next)
      setSelectedDate(selectedDate ? dateKey(next) : null)
    } else {
      setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + amount, 1))
      setSelectedDate(null)
    }
  }

  const goToToday = () => {
    setViewDate(today)
    setSelectedDate(dateKey(today))
  }

  const selectDate = (date) => {
    setSelectedDate(dateKey(date))
    if (date.getMonth() !== viewDate.getMonth() || date.getFullYear() !== viewDate.getFullYear()) {
      setViewDate(date)
    }
  }

  const eventTone = (task) => {
    if (task.course === 'UX Design') return 'blue'
    if (task.course === 'Frontend') return 'green'
    return 'purple'
  }

  return (
    <>
      <Header title="Calendar" subtitle="Plan your assignments and stay organized." />
      <div className="calendar-content">
        <div className="calendar-heading">
          <h2>Academic Calendar</h2>
          <div className="calendar-controls">
            <div className="view-switch" role="group" aria-label="Calendar view">
              <button className={viewMode === 'month' ? 'active' : ''} onClick={() => setViewMode('month')}>Month View</button>
              <button className={viewMode === 'week' ? 'active' : ''} onClick={() => setViewMode('week')}>Week View</button>
            </div>
            <button className="primary calendar-add" onClick={() => onNavigate('add')}>＋ Add Assignment</button>
          </div>
        </div>
        <div className="calendar-columns">
          <section className={`calendar-card ${viewMode === 'week' ? 'week-mode' : ''}`}>
            <div className="calendar-card-heading">
              <h3>{viewMode === 'week'
                ? `Week of ${weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
                : monthTitle}
              </h3>
              <div className="date-controls">
                <button className="today-button" onClick={goToToday}>Today</button>
                <button className="date-arrow" aria-label={viewMode === 'week' ? 'Previous week' : 'Previous month'} onClick={() => changePeriod(-1)}><Icon name="previous" size={18}/></button>
                <button className="date-arrow" aria-label={viewMode === 'week' ? 'Next week' : 'Next month'} onClick={() => changePeriod(1)}><Icon name="next" size={18}/></button>
              </div>
            </div>
            <div className="calendar-grid" style={{ '--calendar-rows': viewMode === 'month' ? visibleDates.length / 7 : 1 }}>
              {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((day) => <div className="calendar-weekday" key={day}>{day}</div>)}
              {visibleDates.map((date) => {
                const key = dateKey(date)
                const isCurrentMonth = date.getMonth() === viewDate.getMonth()
                const isToday = key === dateKey(today)
                const isSelected = key === selectedDate
                const dayTasks = tasksByDate.get(key) || []
                return (
                  <button
                    className={`calendar-day ${!isCurrentMonth && viewMode === 'month' ? 'outside-month' : ''} ${isToday ? 'is-today' : ''} ${isSelected ? 'is-selected' : ''}`}
                    key={key}
                    onClick={() => selectDate(date)}
                    aria-label={`${date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}${dayTasks.length ? `, ${dayTasks.length} assignment${dayTasks.length > 1 ? 's' : ''}` : ''}`}
                    aria-pressed={isSelected}
                  >
                    <span className="day-number">{isToday ? <b>{date.getDate()}</b> : date.getDate()}</span>
                    <span className="day-events">
                      {dayTasks.slice(0, viewMode === 'month' ? 2 : 4).map((task) => <span className={`day-event ${eventTone(task)}`} key={task.id}>{task.title}</span>)}
                      {dayTasks.length > (viewMode === 'month' ? 2 : 4) && <span className="more-events">+{dayTasks.length - (viewMode === 'month' ? 2 : 4)} more</span>}
                    </span>
                  </button>
                )
              })}
            </div>
            <div className="calendar-footer">
              <div className="calendar-legend"><span><i className="purple"/>Upcoming assignment</span><span><i className="blue"/>Design assignment</span><span><i className="green"/>Project deadline</span></div>
              <strong>Today · Dec 5</strong>
            </div>
          </section>
          <aside className="upcoming-card">
            <h3>{selectedDate ? 'Selected Date' : 'Upcoming Deadlines'}</h3>
            <p>{selectedDate ? new Date(`${selectedDate}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : monthTitle}</p>
            <div className="upcoming-list">
              {sidebarTasks.map((task) => {
                const date = new Date(`${task.dueDate}T12:00:00`)
                const tone = eventTone(task)
                return (
                  <button className="upcoming-item" key={task.id} onClick={() => selectDate(date)}>
                    <span className={`upcoming-date ${tone}`}><b>{date.getDate()}</b><small>{date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}</small></span>
                    <span className="upcoming-name"><b>{task.title}</b><small>{task.course}</small></span>
                    <Icon name="arrow" size={15}/>
                  </button>
                )
              })}
              {sidebarTasks.length === 0 && <p className="no-calendar-tasks">{selectedDate ? 'No assignments scheduled for this date.' : 'No upcoming assignments this month.'}</p>}
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}

function AddEditAssignment({ setTasks, editingTask, onNavigate, onFinishEdit }) {
  const [form, setForm] = useState(() => editingTask ? {
    title: editingTask.title,
    course: editingTask.course,
    dueDate: editingTask.dueDate || '',
    priority: editingTask.priority,
    description: editingTask.description || '',
    subtasks: false,
  } : {
    title: '',
    course: '',
    dueDate: '',
    priority: 'Medium',
    description: '',
    subtasks: false,
  })
  const [errors, setErrors] = useState({})

  const update = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  const cancel = () => {
    onFinishEdit()
    onNavigate('tasks')
  }

  const save = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.title.trim()) nextErrors.title = 'Enter an assignment title.'
    if (!form.course) nextErrors.course = 'Select a course or category.'
    if (!form.dueDate) nextErrors.dueDate = 'Select a due date.'
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    if (editingTask) {
      setTasks((current) => current.map((task) => task.id === editingTask.id ? {
        ...task,
        title: form.title.trim(),
        course: form.course,
        dueDate: form.dueDate,
        date: formatTaskDate(form.dueDate),
        priority: form.priority,
        description: form.description.trim(),
      } : task))
    } else {
      setTasks((current) => [{
        id: Math.max(0, ...current.map((task) => task.id)) + 1,
        title: form.title.trim(),
        course: form.course,
        dueDate: form.dueDate,
        date: formatTaskDate(form.dueDate),
        priority: form.priority,
        status: 'Pending',
        description: form.description.trim(),
      }, ...current])
    }
    onFinishEdit()
    onNavigate('tasks')
  }

  return (
    <>
      <Header title={editingTask ? 'Edit Assignment' : 'Add Assignment'} subtitle={editingTask ? 'Update this assignment and keep your plan accurate.' : 'Create a new task and stay on top of your studies.'}/>
      <div className="assignment-content">
        <section className="assignment-intro">
          <div><h2>{editingTask ? 'Update your assignment!' : "Let's plan your next task!"}</h2><p>Add your assignment details and keep everything organized.</p></div>
          <div className="intro-calendar" aria-hidden="true"><div className="intro-calendar-sheet"><i/><i/><i/><i/><i/><i/></div></div>
        </section>
        <div className="assignment-layout">
          <form className="assignment-form" onSubmit={save} noValidate>
            <div className="form-heading"><h2>Assignment Details</h2><span>* Required fields</span></div>
            <label className="form-field">
              <span>Assignment Title <b>*</b></span>
              <div className={`input-shell ${errors.title ? 'invalid' : ''}`}><Icon name="task" size={18}/><input value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="Enter assignment title..." /></div>
              {errors.title && <small>{errors.title}</small>}
            </label>
            <div className="form-row">
              <label className="form-field">
                <span>Course / Category <b>*</b></span>
                <div className={`input-shell select-shell ${errors.course ? 'invalid' : ''}`}><Icon name="grid" size={18}/><select value={form.course} onChange={(event) => update('course', event.target.value)}><option value="">Select course or category...</option>{courses.map((item) => <option key={item}>{item}</option>)}</select><Icon name="chevron" size={16}/></div>
                {errors.course && <small>{errors.course}</small>}
              </label>
              <label className="form-field">
                <span>Deadline <b>*</b></span>
                <div className={`input-shell date-shell ${errors.dueDate ? 'invalid' : ''}`}><Icon name="calendar" size={18}/><input type="date" value={form.dueDate} onChange={(event) => update('dueDate', event.target.value)} /></div>
                {errors.dueDate && <small>{errors.dueDate}</small>}
              </label>
            </div>
            <fieldset className="priority-field">
              <legend>Priority</legend>
              <div className="priority-options">
                {['Low', 'Medium', 'High'].map((priority) => (
                  <label key={priority} className={`priority-option ${form.priority === priority ? 'selected' : ''}`}>
                    <input type="radio" name="priority" value={priority} checked={form.priority === priority} onChange={() => update('priority', priority)} />
                    <span className={`priority-tile ${priority.toLowerCase()}`}><Icon name="plus" size={16}/></span>
                    <strong>{priority}</strong>
                    <span className="priority-radio">{form.priority === priority && <Icon name="check" size={12}/>}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="form-field description-field">
              <span>Description</span>
              <textarea value={form.description} onChange={(event) => update('description', event.target.value)} placeholder="Add details about your assignment..." />
            </label>
            <label className="subtasks-field"><input type="checkbox" checked={form.subtasks} onChange={(event) => update('subtasks', event.target.checked)} /><span>{form.subtasks ? '✓' : ''}</span><strong>Add subtasks</strong><small>Optional</small></label>
            <div className="form-actions"><button type="button" className="cancel-button" onClick={cancel}>Cancel</button><button type="submit" className="primary save-button"><Icon name="task" size={16}/> {editingTask ? 'Save Changes' : 'Save Assignment'}</button></div>
          </form>
          <aside className="organization-tip">
            <div className="tip-illustration" aria-hidden="true"><div className="tip-card"><i/><i/><i/></div></div>
            <h2>Stay organized</h2>
            <p>Break large assignments into smaller steps and complete them one by one.</p>
            <div className="tip-list"><div><span>◷</span><b>Set a clear deadline</b></div><div><span>⚑</span><b>Choose a priority level</b></div><div><span>☷</span><b>Add subtasks (optional)</b></div></div>
          </aside>
        </div>
      </div>
    </>
  )
}

function ProfileAvatar({ className = '' }) {
  return (
    <div className={`profile-avatar ${className}`} aria-label="Student avatar">
      <img className="avatar-layer frame" src={avatarFrame} alt="" />
      <img className="avatar-layer shirt" src={avatarShirt} alt="" />
      <img className="avatar-layer hair" src={avatarHair} alt="" />
      <img className="avatar-layer face" src={avatarFace} alt="" />
      <img className="avatar-layer glasses" src={avatarGlasses} alt="" />
      <img className="avatar-layer expression" src={avatarExpression} alt="" />
    </div>
  )
}

function ProfileSettings({ theme, onThemeChange, profile, preferences, onSave }) {
  const [profileDraft, setProfileDraft] = useState(profile)
  const [preferencesDraft, setPreferencesDraft] = useState(preferences)
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' })
  const [passwordVisibility, setPasswordVisibility] = useState({ current: false, next: false, confirm: false })
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const firstNameRef = useRef(null)

  const updateProfile = (field, value) => {
    setProfileDraft((current) => ({ ...current, [field]: value }))
    setError('')
    setNotice('')
  }

  const updatePreference = (field, value) => {
    setPreferencesDraft((current) => ({ ...current, [field]: value }))
    setNotice('')
  }

  const saveChanges = (event) => {
    event.preventDefault()
    if (!profileDraft.firstName.trim() || !profileDraft.lastName.trim()) {
      setError('Enter both your first and last name.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profileDraft.email)) {
      setError('Enter a valid email address.')
      return
    }
    const updatedProfile = {
      firstName: profileDraft.firstName.trim(),
      lastName: profileDraft.lastName.trim(),
      email: profileDraft.email.trim(),
    }
    setProfileDraft(updatedProfile)
    onSave(updatedProfile, preferencesDraft)
    setNotice('Your profile and preferences have been saved.')
    setError('')
  }

  const cancelChanges = () => {
    setProfileDraft(profile)
    setPreferencesDraft(preferences)
    setError('')
    setNotice('')
  }

  const changePassword = () => {
    if (!passwords.current || !passwords.next || !passwords.confirm) {
      setError('Complete all password fields before continuing.')
    } else if (passwords.next.length < 8) {
      setError('Your new password must be at least 8 characters.')
    } else if (passwords.next !== passwords.confirm) {
      setError('The new passwords do not match.')
    } else {
      setError('')
      setNotice("Password updates require an account service, which isn't connected in this preview.")
    }
  }

  const preferenceItems = [
    { key: 'emailNotifications', title: 'Email Notifications', detail: 'Notifications by email', icon: 'mail', tone: 'purple' },
    { key: 'assignmentReminders', title: 'Assignment Reminders', detail: 'Reminders for your assignments', icon: 'clock', tone: 'blue' },
    { key: 'deadlineNotifications', title: 'Deadline Notifications', detail: 'Alerts about upcoming deadlines', icon: 'calendar', tone: 'purple' },
  ]

  const passwordFields = [
    { key: 'current', label: 'Current Password', placeholder: 'Enter current password' },
    { key: 'next', label: 'New Password', placeholder: 'Enter new password' },
    { key: 'confirm', label: 'Confirm Password', placeholder: 'Re-enter new password' },
  ]

  return (
    <>
      <Header
        title="Profile & Settings"
        subtitle="Manage your account and personalize your study experience."
        theme={theme}
        onThemeChange={onThemeChange}
      />
      <form className="profile-content" onSubmit={saveChanges}>
        <section className="profile-hero">
          <div className="profile-orbits" aria-hidden="true">
            <img src={heroOrbit3} alt="" />
            <img src={heroOrbit2} alt="" />
            <img src={heroOrbit1} alt="" />
          </div>
          <div className="profile-illustration" aria-hidden="true">
            <img className="notebook lower" src={lowerNotebook} alt="" />
            <img className="notebook upper" src={upperNotebook} alt="" />
            <img className="student-badge" src={studentBadge} alt="" />
            <img className="floating-accents" src={floatingAccents} alt="" />
          </div>
          <ProfileAvatar className="profile-hero-avatar"/>
          <div className="profile-identity">
            <h2>{profileDraft.firstName || 'Student'} {profileDraft.lastName || 'Name'}</h2>
            <p>{profileDraft.email}</p>
            <span className="student-role"><img src={studentRole} alt=""/><b>Student</b></span>
            <button type="button" className="edit-profile" onClick={() => firstNameRef.current?.focus()}><Icon name="edit" size={16}/> Edit Profile</button>
          </div>
        </section>

        <div className="profile-cards">
          <section className="profile-card personal-card">
            <div className="profile-section-heading">
              <span className="section-icon purple"><Icon name="user" size={20}/></span>
              <div><h2>Personal Information</h2><p>Update your name and contact details.</p></div>
            </div>
            <div className="personal-fields">
              <label className="profile-field"><span>First Name</span><div className="profile-input"><Icon name="user" size={17}/><input ref={firstNameRef} value={profileDraft.firstName} onChange={(event) => updateProfile('firstName', event.target.value)} aria-label="First Name"/></div></label>
              <label className="profile-field"><span>Last Name</span><div className="profile-input"><Icon name="user" size={17}/><input value={profileDraft.lastName} onChange={(event) => updateProfile('lastName', event.target.value)} aria-label="Last Name"/></div></label>
              <label className="profile-field email-field"><span>Email Address</span><div className="profile-input"><Icon name="mail" size={17}/><input type="email" value={profileDraft.email} onChange={(event) => updateProfile('email', event.target.value)} aria-label="Email Address"/></div></label>
            </div>
          </section>

          <section className="profile-card preferences-card">
            <div className="profile-section-heading">
              <span className="section-icon purple"><Icon name="sliders" size={20}/></span>
              <div><h2>Preferences</h2><p>Choose how Studora communicates with you.</p></div>
            </div>
            <label className="language-row">
              <span className="preference-icon purple"><Icon name="globe" size={17}/></span>
              <span className="preference-copy"><b>Language</b><small>App display language</small></span>
              <select value={preferencesDraft.language} onChange={(event) => updatePreference('language', event.target.value)} aria-label="Language">
                {['English', 'Spanish', 'French'].map((language) => <option key={language}>{language}</option>)}
              </select>
              <Icon name="chevron" size={16}/>
            </label>
            {preferenceItems.map((item) => (
              <div className="preference-row" key={item.key}>
                <span className={`preference-icon ${item.tone}`}><Icon name={item.icon} size={17}/></span>
                <span className="preference-copy"><b>{item.title}</b><small>{item.detail}</small></span>
                <button
                  type="button"
                  className={`settings-toggle ${preferencesDraft[item.key] ? 'on' : ''}`}
                  role="switch"
                  aria-checked={preferencesDraft[item.key]}
                  aria-label={item.title}
                  onClick={() => updatePreference(item.key, !preferencesDraft[item.key])}
                ><span/></button>
              </div>
            ))}
          </section>
        </div>

        <section className="profile-card security-card">
          <div className="profile-section-heading">
            <span className="section-icon purple"><Icon name="shield" size={20}/></span>
            <div><h2>Security</h2><p>Change Password</p></div>
          </div>
          <div className="password-fields">
            {passwordFields.map((field) => (
              <label className="profile-field" key={field.key}>
                <span>{field.label}</span>
                <div className="profile-input">
                  <Icon name="lock" size={17}/>
                  <input
                    type={passwordVisibility[field.key] ? 'text' : 'password'}
                    value={passwords[field.key]}
                    placeholder={field.placeholder}
                    onChange={(event) => setPasswords((current) => ({ ...current, [field.key]: event.target.value }))}
                    aria-label={field.label}
                  />
                  <button type="button" className="password-visibility" aria-label={`${passwordVisibility[field.key] ? 'Hide' : 'Show'} ${field.label.toLowerCase()}`} onClick={() => setPasswordVisibility((current) => ({ ...current, [field.key]: !current[field.key] }))}><Icon name="eye" size={16}/></button>
                </div>
              </label>
            ))}
          </div>
          <div className="security-guidance"><Icon name="lock" size={14}/><span>Use a unique password you don't use elsewhere.</span></div>
          <button type="button" className="change-password" onClick={changePassword}><Icon name="lock" size={16}/> Change Password</button>
        </section>

        <section className="profile-actions">
          <button type="button" className="logout-button" onClick={() => setNotice("Sign out isn't connected to an account service in this preview.")}><Icon name="logout" size={16}/> Log Out</button>
          <div className="profile-save-actions">
            <button type="button" className="profile-cancel" onClick={cancelChanges}>Cancel</button>
            <button type="submit" className="primary profile-save"><Icon name="save" size={16}/> Save Changes</button>
          </div>
          {(error || notice) && <p className={`profile-message ${error ? 'error' : ''}`} role="status">{error || notice}</p>}
        </section>
      </form>
    </>
  )
}

function App() {
  const [authenticated, setAuthenticated] = useState(false)
  const [authScreen, setAuthScreen] = useState('login')
  const [page, setPage] = useState('dashboard')
  const [tasks, setTasks] = useState(initialTasks)
  const [editingTask, setEditingTask] = useState(null)
  const [theme, setTheme] = useState(() => localStorage.getItem('studora-theme') === 'dark' ? 'dark' : 'light')
  const [profile, setProfile] = useState({ firstName: 'Student', lastName: 'Name', email: 'student@example.com' })
  const [preferences, setPreferences] = useState({ language: 'English', emailNotifications: true, assignmentReminders: true, deadlineNotifications: false })

  const startEditing = (task) => {
    setEditingTask(task)
    setPage('add')
  }

  const startAdding = (nextPage) => {
    setEditingTask(null)
    setPage(nextPage)
  }
  const changeTheme = (nextTheme) => {
    setTheme(nextTheme)
    localStorage.setItem('studora-theme', nextTheme)
  }
  const enterDashboard = (account) => {
    if (account.firstName && account.lastName) {
      setProfile({ firstName: account.firstName, lastName: account.lastName, email: account.email })
    } else {
      setProfile((current) => ({ ...current, email: account.email }))
    }
    setAuthenticated(true)
  }
  if (!authenticated) {
    return <AuthScreens screen={authScreen} onNavigate={setAuthScreen} onSuccess={enterDashboard} />
  }
  return (
    <div className={`dashboard ${theme === 'dark' ? 'theme-dark' : ''}`}>
      <Sidebar page={page} onNavigate={(nextPage) => nextPage === 'add' ? startAdding('add') : (setEditingTask(null), setPage(nextPage))}/>
      <main className={`main ${page === 'profile' ? 'profile-main' : ''}`}>
        {page === 'dashboard' && <Dashboard onNavigate={(nextPage) => nextPage === 'add' ? startAdding('add') : setPage(nextPage)} tasks={tasks}/>}
        {page === 'tasks' && <MyTasks tasks={tasks} setTasks={setTasks} onNavigate={(nextPage) => nextPage === 'add' ? startAdding('add') : setPage(nextPage)} onEdit={startEditing}/>}
        {page === 'calendar' && <Calendar tasks={tasks} onNavigate={(nextPage) => nextPage === 'add' ? startAdding('add') : setPage(nextPage)}/>}
        {page === 'add' && <AddEditAssignment setTasks={setTasks} editingTask={editingTask} onNavigate={setPage} onFinishEdit={() => setEditingTask(null)}/>}
        {page === 'profile' && <ProfileSettings theme={theme} onThemeChange={changeTheme} profile={profile} preferences={preferences} onSave={(nextProfile, nextPreferences) => { setProfile(nextProfile); setPreferences(nextPreferences) }}/>}
      </main>
    </div>
  )
}

export default App
