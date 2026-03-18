import React, { useState, useCallback, useEffect, useMemo } from "react";
import {
  MUSCLE_GROUPS,
  EQUIPMENT_OPTIONS,
  MACHINE_TYPES,
  INJURY_AREAS,
  TIME_OPTIONS,
  INTENSITY_OPTIONS,
  EXERCISES,
  generateWorkout,
  estimateWorkoutTime,
} from "./workoutData";


// ─── EXERCISE CARD ──────────────────────────────────────────
function ExerciseCard({ exercise, index, onReroll, completed, onToggleComplete }) {
  const [expanded, setExpanded] = useState(false);

  const repDisplay = (() => {
    if (exercise.repScheme) {
      const s = exercise.repScheme;
      const allSame = s.every(r => r === s[0]);
      if (allSame) return String(s[0]);
      return s.join(", ");
    }
    if (exercise.duration) return `${exercise.duration}s`;
    return exercise.reps || "—";
  })();

  const categoryColors = {
    compound: "#E85D24",
    isolation: "#3B8BD4",
    isometric: "#27AE60",
    stability: "#9B59B6",
    cardio: "#C0392B",
    plyometric: "#F39C12",
  };
  const catColor = categoryColors[exercise.category] || "#888";

  return (
    <div className={`exercise-card ${expanded ? "expanded" : ""} ${completed ? "completed" : ""}`}>
      <div className="exercise-card-top" onClick={() => setExpanded(!expanded)}>
        <div className="exercise-card-row1">
          {onToggleComplete && (
            <input
              type="checkbox"
              className="exercise-checkbox"
              checked={completed || false}
              onClick={(e) => e.stopPropagation()}
              onChange={() => onToggleComplete(index)}
            />
          )}
          <div className="exercise-number">{String(index + 1).padStart(2, "0")}</div>
          <div className="exercise-image-wrapper">
            {exercise.imageUrl ? (
              <img src={exercise.imageUrl} alt={exercise.name} className="exercise-img" />
            ) : (
              <div className="exercise-img-placeholder">
                <span className="img-placeholder-icon">🏋️</span>
              </div>
            )}
          </div>
          <div className="exercise-name">
            {exercise._isPTExercise && <span className="pt-badge">PT</span>}
            {exercise.name}
          </div>
          <div className={`expand-arrow ${expanded ? "open" : ""}`}>›</div>
        </div>
        <div className="exercise-card-row2">
          <div className="exercise-tags-inline">
            <span className="tag-category" style={{ background: catColor + "22", color: catColor, borderColor: catColor + "44" }}>
              {exercise.category}
            </span>
            {exercise.muscleGroups.slice(0, 3).map(mg => (
              <span key={mg} className="tag-muscle">{mg}</span>
            ))}
          </div>
          <div className="exercise-stats">
            <div className="stat">
              <div className="stat-value">{exercise.sets}</div>
              <div className="stat-label">sets</div>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <div className="stat-value">{repDisplay}</div>
              <div className="stat-label">{exercise.reps ? "reps" : "time"}</div>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <div className="stat-value">{exercise.restSecs}s</div>
              <div className="stat-label">rest</div>
            </div>
          </div>
          {onReroll && !exercise._isPTExercise && (
            <button
              className="reroll-single-btn"
              title="Swap this exercise"
              onClick={(e) => { e.stopPropagation(); onReroll(index); }}
            >
              🎲
            </button>
          )}
        </div>
      </div>

      {expanded && (
        <div className="exercise-description">
          {exercise.repScheme && (
            <div className="desc-section">
              <div className="desc-label">Rep scheme</div>
              <div className="rep-scheme-row">
                {exercise.repScheme.map((r, i) => (
                  <div key={i} className="rep-scheme-set">
                    <span className="rep-set-num">Set {i + 1}</span>
                    <span className="rep-set-val">{r} {exercise.reps && !/^\d+-\d+$/.test(exercise.reps) ? exercise.reps.replace(/^\d+\s*/, '') : 'reps'}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {exercise.duration && (
            <div className="desc-section">
              <div className="desc-label">Duration</div>
              <div className="rep-scheme-row">
                {Array.from({ length: exercise.sets }, (_, i) => (
                  <div key={i} className="rep-scheme-set">
                    <span className="rep-set-num">Set {i + 1}</span>
                    <span className="rep-set-val">{exercise.duration}s</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="desc-section">
            <div className="desc-label">How to perform</div>
            <p className="desc-text">{exercise.description}</p>
          </div>
          {exercise.secondaryMuscles && exercise.secondaryMuscles.length > 0 && (
            <div className="desc-section">
              <div className="desc-label">Secondary muscles</div>
              <div className="secondary-muscles">
                {exercise.secondaryMuscles.map(m => (
                  <span key={m} className="secondary-muscle-tag">{m}</span>
                ))}
              </div>
            </div>
          )}
          <div className="desc-section">
            <div className="desc-label">Equipment needed</div>
            <div className="secondary-muscles">
              {exercise.equipment.map(eq => (
                <span key={eq} className="secondary-muscle-tag">{eq}</span>
              ))}
            </div>
          </div>
          {exercise.imageUrl && (
            <div className="exercise-full-image">
              <img src={exercise.imageUrl} alt={exercise.name} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── CALENDAR VIEW ─────────────────────────────────────────
function CalendarView({ history, onBack, selectedDate, onSelectDate, onDeleteWorkout }) {
  const [viewMonth, setViewMonth] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });

  const daysInMonth = new Date(viewMonth.year, viewMonth.month + 1, 0).getDate();
  const firstDayOfWeek = new Date(viewMonth.year, viewMonth.month, 1).getDay();
  const monthName = new Date(viewMonth.year, viewMonth.month).toLocaleString("default", { month: "long", year: "numeric" });

  const prevMonth = () => {
    setViewMonth(prev => {
      const m = prev.month - 1;
      return m < 0 ? { year: prev.year - 1, month: 11 } : { ...prev, month: m };
    });
    onSelectDate(null);
  };
  const nextMonth = () => {
    setViewMonth(prev => {
      const m = prev.month + 1;
      return m > 11 ? { year: prev.year + 1, month: 0 } : { ...prev, month: m };
    });
    onSelectDate(null);
  };

  const muscleColorMap = {};
  MUSCLE_GROUPS.forEach(mg => { muscleColorMap[mg.id] = mg.color; });

  const todayStr = new Date().toISOString().split("T")[0];

  // Build day cells
  const dayCells = [];
  for (let i = 0; i < firstDayOfWeek; i++) dayCells.push(<div key={`empty-${i}`} className="cal-day empty" />);
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${viewMonth.year}-${String(viewMonth.month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const entries = history[dateStr] || [];
    const muscles = [...new Set(entries.flatMap(e => e.muscles))];
    const isSelected = selectedDate === dateStr;
    const isToday = dateStr === todayStr;
    dayCells.push(
      <div
        key={dateStr}
        className={`cal-day ${entries.length > 0 ? "has-workout" : ""} ${isSelected ? "selected" : ""} ${isToday ? "today" : ""}`}
        onClick={() => onSelectDate(isSelected ? null : dateStr)}
      >
        <span className="cal-day-num">{d}</span>
        {muscles.length > 0 && (
          <div className="cal-day-dots">
            {muscles.slice(0, 4).map(mg => (
              <span key={mg} className="cal-dot" style={{ background: muscleColorMap[mg] || "#888" }} title={mg} />
            ))}
            {muscles.length > 4 && <span className="cal-dot-more">+{muscles.length - 4}</span>}
          </div>
        )}
      </div>
    );
  }

  // Selected date detail
  const selectedEntries = selectedDate ? (history[selectedDate] || []) : [];

  return (
    <div className="app calendar-view">
      <header className="results-header">
        <button className="back-btn" onClick={onBack}>‹ Back</button>
        <div className="results-title-block">
          <div className="results-logo">FORGE</div>
          <div className="results-subtitle">Workout Calendar</div>
        </div>
      </header>

      <div className="cal-nav">
        <button className="cal-nav-btn" onClick={prevMonth}>‹</button>
        <div className="cal-month-title">{monthName}</div>
        <button className="cal-nav-btn" onClick={nextMonth}>›</button>
      </div>

      <div className="cal-weekdays">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
          <div key={d} className="cal-weekday">{d}</div>
        ))}
      </div>

      <div className="cal-grid">{dayCells}</div>

      {selectedDate && (
        <div className="cal-detail">
          <div className="cal-detail-header">
            <div className="cal-detail-date">{new Date(selectedDate + "T12:00:00").toLocaleDateString("default", { weekday: "long", month: "long", day: "numeric" })}</div>
            {selectedEntries.length === 0 && <div className="cal-detail-empty">No workouts logged</div>}
          </div>
          {selectedEntries.map((entry, idx) => (
            <div key={idx} className="cal-workout-entry">
              <div className="cal-entry-header">
                <div className="cal-entry-title-row">
                  <div className="cal-entry-title">{entry.intensity} · {entry.duration} min · {entry.exerciseCount} exercises</div>
                  <button className="cal-delete-btn" onClick={() => onDeleteWorkout(selectedDate, idx)} title="Remove workout">✕</button>
                </div>
                <div className="cal-entry-muscles">
                  {entry.muscles.map(mg => (
                    <span key={mg} className="tag-muscle" style={{ borderLeft: `3px solid ${muscleColorMap[mg] || "#888"}`, paddingLeft: 6 }}>{mg}</span>
                  ))}
                </div>
              </div>
              <div className="cal-exercise-list">
                {entry.exercises.map((ex, i) => (
                  <div key={ex.id + i} className="cal-exercise-item">
                    {ex.imageUrl && <img src={ex.imageUrl} alt={ex.name} className="cal-exercise-img" />}
                    <div className="cal-exercise-info">
                      <div className="cal-exercise-name">{ex.name}</div>
                      <div className="cal-exercise-detail">
                        {ex.sets} sets · {ex.repScheme ? (ex.repScheme.every(r => r === ex.repScheme[0]) ? `${ex.repScheme[0]} reps` : ex.repScheme.join(", ") + " reps") : ex.duration ? `${ex.duration}s` : ex.reps} · {ex.restSecs}s rest
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── TOGGLE CHIP ────────────────────────────────────────────
function ToggleChip({ selected, onClick, children, accent }) {
  return (
    <button
      className={`toggle-chip ${selected ? "selected" : ""}`}
      onClick={onClick}
      style={selected && accent ? { borderColor: accent, background: accent + "22", color: accent } : {}}
    >
      {children}
    </button>
  );
}

// ─── MAIN APP ───────────────────────────────────────────────
export default function App() {
  const [selectedMuscles, setSelectedMuscles] = useState([]);
  const [selectedEquipment, setSelectedEquipment] = useState(["none"]);
  const [selectedMachines, setSelectedMachines] = useState([]);
  const [selectedTime, setSelectedTime] = useState("30");
  const [selectedIntensity, setSelectedIntensity] = useState("2");
  const [selectedInjuries, setSelectedInjuries] = useState([]);
  const [includePT, setIncludePT] = useState(false);
  const [workout, setWorkout] = useState(null);
  const [completedExercises, setCompletedExercises] = useState({});
  const [generating, setGenerating] = useState(false);
  const [phase, setPhase] = useState("config"); // config | results | calendar
  const [workoutHistory, setWorkoutHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem("forge-history") || "{}"); } catch { return {}; }
  });
  const [calendarSelectedDate, setCalendarSelectedDate] = useState(null);

  const toggleMuscle = (id) => {
    if (id === "fullbody") {
      setSelectedMuscles(prev => prev.includes("fullbody") ? [] : ["fullbody"]);
      return;
    }
    setSelectedMuscles(prev => {
      const without = prev.filter(m => m !== "fullbody");
      return without.includes(id) ? without.filter(m => m !== id) : [...without, id];
    });
  };

  const toggleEquipment = (id) => {
    setSelectedEquipment(prev =>
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    );
  };

  const toggleMachine = (id) => {
    setSelectedMachines(prev =>
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const toggleInjury = (id) => {
    setSelectedInjuries(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const showMachineSelector = selectedEquipment.includes("machine");

  const ptOnly = selectedMuscles.length === 0 && selectedInjuries.length > 0 && includePT;

  const genParams = {
    muscleGroups: selectedMuscles,
    equipment: selectedEquipment.length > 0 ? selectedEquipment : ["none"],
    timeMinutes: selectedTime,
    intensity: selectedIntensity,
    injuries: selectedInjuries,
    includePT: (includePT && selectedInjuries.length > 0) || ptOnly,
    selectedMachines,
    ptOnly,
  };

  const handleGenerate = useCallback(() => {
    if (selectedMuscles.length === 0 && !ptOnly) return;
    setGenerating(true);
    setCompletedExercises({});
    setTimeout(() => {
      setWorkout(generateWorkout(genParams));
      setGenerating(false);
      setPhase("results");
    }, 800);
  }, [selectedMuscles, selectedEquipment, selectedMachines, selectedTime, selectedIntensity, selectedInjuries, includePT, ptOnly]);

  const handleReset = () => {
    setPhase("config");
    setWorkout(null);
  };

  const handleReroll = useCallback(() => {
    setGenerating(true);
    setTimeout(() => {
      setWorkout(generateWorkout(genParams));
      setGenerating(false);
    }, 500);
  }, [selectedMuscles, selectedEquipment, selectedMachines, selectedTime, selectedIntensity, selectedInjuries, includePT]);

  const handleRerollSingle = useCallback((idx) => {
    if (!workout) return;
    const current = workout[idx];
    const usedIds = new Set(workout.map(e => e.id));
    const injurySet = new Set(selectedInjuries);
    const availableEquipment = new Set(selectedEquipment.length > 0 ? selectedEquipment : ["none"]);
    const hasMachines = availableEquipment.has("machine");
    const machineSet = new Set(selectedMachines);

    // Find a replacement from the same muscle groups
    const candidates = EXERCISES.filter(ex => {
      if (ex.isPT) return false;
      if (usedIds.has(ex.id)) return false;
      // Must share at least one muscle group
      if (!ex.muscleGroups.some(mg => current.muscleGroups.includes(mg))) return false;
      // Equipment check
      const hasEquip = ex.equipment.some(eq => {
        if (eq === "cables") return hasMachines && (machineSet.size === 0 || machineSet.has("cables"));
        if (eq === "machine") {
          if (!hasMachines) return false;
          if (ex.machineType && machineSet.size > 0) return machineSet.has(ex.machineType);
          return true;
        }
        return availableEquipment.has(eq);
      });
      if (!hasEquip) return false;
      // Injury check
      if (ex.riskAreas && ex.riskAreas.some(a => injurySet.has(a))) return false;
      return true;
    });

    if (candidates.length === 0) return;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    const newWorkout = [...workout];
    newWorkout[idx] = { ...pick, sets: current.sets, reps: current.reps, restSecs: current.restSecs, repScheme: current.repScheme, duration: current.duration };
    setWorkout(newWorkout);
  }, [workout, selectedEquipment, selectedMachines, selectedInjuries]);

  const toggleExerciseComplete = (idx) => {
    setCompletedExercises(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const allCompleted = workout && workout.length > 0 && workout.every((_, i) => completedExercises[i]);

  const saveWorkout = () => {
    if (!workout) return;
    const dateKey = new Date().toISOString().split("T")[0];
    const musclesCovered = [...new Set(workout.flatMap(ex => ex.muscleGroups))];
    const entry = {
      date: dateKey,
      muscles: musclesCovered,
      intensity: INTENSITY_OPTIONS.find(i => i.id === selectedIntensity)?.label || selectedIntensity,
      duration: selectedTime,
      exerciseCount: workout.length,
      exercises: workout.map(ex => ({
        id: ex.id,
        name: ex.name,
        sets: ex.sets,
        reps: ex.reps,
        duration: ex.duration,
        restSecs: ex.restSecs,
        repScheme: ex.repScheme,
        muscleGroups: ex.muscleGroups,
        category: ex.category,
        imageUrl: ex.imageUrl,
      })),
    };
    const updated = { ...workoutHistory };
    if (!updated[dateKey]) updated[dateKey] = [];
    updated[dateKey].push(entry);
    setWorkoutHistory(updated);
    localStorage.setItem("forge-history", JSON.stringify(updated));
    setPhase("config");
    setWorkout(null);
    setCompletedExercises({});
  };

  const deleteWorkout = (dateKey, idx) => {
    const updated = { ...workoutHistory };
    if (updated[dateKey]) {
      updated[dateKey].splice(idx, 1);
      if (updated[dateKey].length === 0) delete updated[dateKey];
      setWorkoutHistory(updated);
      localStorage.setItem("forge-history", JSON.stringify(updated));
    }
  };

  const intensityColor = INTENSITY_OPTIONS.find(i => i.id === selectedIntensity)?.color || "#888";
  const estimatedTime = workout ? Math.round(estimateWorkoutTime(workout, selectedIntensity)) : null;

  // ── RESULTS VIEW ──────────────────────────────────────────
  if (phase === "results") {
    return (
      <div className="app results-view">
        <header className="results-header">
          <button className="back-btn" onClick={handleReset}>
            ‹ Back
          </button>
          <div className="results-title-block">
            <div className="results-logo">FORGE</div>
            <div className="results-subtitle">
              {selectedMuscles.map(m => MUSCLE_GROUPS.find(g => g.id === m)?.label).join(" + ")} ·{" "}
              <span style={{ color: intensityColor }}>
                {INTENSITY_OPTIONS.find(i => i.id === selectedIntensity)?.label}
              </span>{" "}
              · ~{estimatedTime} min
            </div>
          </div>
          <button className="reroll-btn" onClick={handleReroll} disabled={generating}>
            {generating ? "Rolling..." : "🎲 Re-roll"}
          </button>
        </header>

        <div className="workout-summary-bar">
          <div className="summary-stat">
            <span className="summary-val">{workout.length}</span>
            <span className="summary-label">exercises</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-stat">
            <span className="summary-val">{workout.reduce((a, e) => a + e.sets, 0)}</span>
            <span className="summary-label">total sets</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-stat">
            <span className="summary-val" style={{ color: intensityColor }}>
              {INTENSITY_OPTIONS.find(i => i.id === selectedIntensity)?.label}
            </span>
            <span className="summary-label">intensity</span>
          </div>
          <div className="summary-divider" />
          <div className="summary-stat">
            <span className="summary-val">{selectedTime}min</span>
            <span className="summary-label">target</span>
          </div>
        </div>

        <div className="exercises-list">
          {generating ? (
            <div className="loading-state">
              <div className="loading-spinner" />
              <div className="loading-text">Building your workout...</div>
            </div>
          ) : (
            workout.map((ex, i) => <ExerciseCard key={ex.id + i} exercise={ex} index={i} onReroll={handleRerollSingle} completed={completedExercises[i]} onToggleComplete={toggleExerciseComplete} />)
          )}
        </div>

        <div className="complete-workout-section">
          <button
            className="complete-workout-btn"
            onClick={saveWorkout}
          >
            {allCompleted ? "Workout Complete — Save to Calendar" : "Save Workout to Calendar"}
          </button>
          <div className="scraper-note">
            <div className="scraper-note-icon">📋</div>
            <div className="scraper-note-text">
              Check off exercises as you complete them. Your workout will be saved to the calendar tracker.
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── CALENDAR VIEW ───────────────────────────────────────────
  if (phase === "calendar") {
    return <CalendarView history={workoutHistory} onBack={() => { setPhase("config"); setCalendarSelectedDate(null); }} selectedDate={calendarSelectedDate} onSelectDate={setCalendarSelectedDate} onDeleteWorkout={deleteWorkout} />;
  }

  // ── CONFIG VIEW ───────────────────────────────────────────
  return (
    <div className="app config-view">
      <header className="config-header">
        <div className="logo-block">
          <div className="logo">FORGE</div>
          <div className="tagline">Intelligent Workout Randomizer</div>
        </div>
        <button className="calendar-nav-btn" onClick={() => setPhase("calendar")}>
          <span>📅</span> Calendar
        </button>
      </header>

      <main className="config-main">
        {/* ── MUSCLE GROUPS ── */}
        <section className="config-section">
          <div className="section-header">
            <div className="section-num">01</div>
            <div>
              <div className="section-title">Target Muscle Groups</div>
              <div className="section-hint">Select one or multiple · Full Body overrides all</div>
            </div>
          </div>
          <div className="chips-grid muscles-grid">
            {MUSCLE_GROUPS.map(mg => (
              <ToggleChip
                key={mg.id}
                selected={selectedMuscles.includes(mg.id)}
                onClick={() => toggleMuscle(mg.id)}
                accent={mg.color}
              >
                <span className="chip-icon">{mg.icon}</span>
                <span>{mg.label}</span>
              </ToggleChip>
            ))}
          </div>
        </section>

        {/* ── EQUIPMENT ── */}
        <section className="config-section">
          <div className="section-header">
            <div className="section-num">02</div>
            <div>
              <div className="section-title">Available Equipment</div>
              <div className="section-hint">Select all that apply</div>
            </div>
          </div>
          <div className="chips-grid equipment-grid">
            {EQUIPMENT_OPTIONS.map(eq => (
              <ToggleChip
                key={eq.id}
                selected={selectedEquipment.includes(eq.id)}
                onClick={() => toggleEquipment(eq.id)}
              >
                <span className="chip-icon">{eq.icon}</span>
                <span>{eq.label}</span>
              </ToggleChip>
            ))}
          </div>
          {showMachineSelector && (
            <div className="sub-selector">
              <div className="sub-selector-label">Which machines do you have access to?</div>
              <div className="chips-grid machine-grid">
                {MACHINE_TYPES.map(m => (
                  <ToggleChip
                    key={m.id}
                    selected={selectedMachines.includes(m.id)}
                    onClick={() => toggleMachine(m.id)}
                  >
                    <span>{m.label}</span>
                  </ToggleChip>
                ))}
              </div>
              {selectedMachines.length === 0 && (
                <div className="sub-selector-hint">No selection = all machines available</div>
              )}
            </div>
          )}
        </section>

        {/* ── TIME ── */}
        <section className="config-section">
          <div className="section-header">
            <div className="section-num">03</div>
            <div>
              <div className="section-title">Session Duration</div>
              <div className="section-hint">Total workout time</div>
            </div>
          </div>
          <div className="chips-grid time-grid">
            {TIME_OPTIONS.map(t => (
              <ToggleChip
                key={t.id}
                selected={selectedTime === t.id}
                onClick={() => setSelectedTime(t.id)}
              >
                <div className="time-chip-inner">
                  <span className="time-main">{t.label}</span>
                  <span className="time-sub">{t.sublabel}</span>
                </div>
              </ToggleChip>
            ))}
          </div>
        </section>

        {/* ── INTENSITY ── */}
        <section className="config-section">
          <div className="section-header">
            <div className="section-num">04</div>
            <div>
              <div className="section-title">Intensity Level</div>
              <div className="section-hint">Adjusts sets, reps, and rest periods</div>
            </div>
          </div>
          <div className="chips-grid intensity-grid">
            {INTENSITY_OPTIONS.map(lvl => (
              <ToggleChip
                key={lvl.id}
                selected={selectedIntensity === lvl.id}
                onClick={() => setSelectedIntensity(lvl.id)}
                accent={lvl.color}
              >
                <div className="intensity-chip-inner">
                  <span className="intensity-main">{lvl.label}</span>
                  <span className="intensity-sub">{lvl.sublabel}</span>
                </div>
              </ToggleChip>
            ))}
          </div>
        </section>

        {/* ── INJURIES / PT ── */}
        <section className="config-section">
          <div className="section-header">
            <div className="section-num">05</div>
            <div>
              <div className="section-title">Injuries / Limitations</div>
              <div className="section-hint">Optional — exercises stressing these areas will be excluded</div>
            </div>
          </div>
          <div className="chips-grid injury-grid">
            {INJURY_AREAS.map(inj => (
              <ToggleChip
                key={inj.id}
                selected={selectedInjuries.includes(inj.id)}
                onClick={() => toggleInjury(inj.id)}
                accent="#C0392B"
              >
                <span className="chip-icon">{inj.icon}</span>
                <span>{inj.label}</span>
              </ToggleChip>
            ))}
          </div>
          {selectedInjuries.length > 0 && (
            <label className="pt-toggle">
              <input
                type="checkbox"
                checked={includePT}
                onChange={e => setIncludePT(e.target.checked)}
              />
              <span className="pt-toggle-text">{selectedMuscles.length > 0 ? "Include PT / rehab exercises for selected injury areas" : "Generate PT / rehab-only workout for selected injury areas"}</span>
            </label>
          )}
        </section>

        {/* ── GENERATE BUTTON ── */}
        <div className="generate-section">
          {selectedMuscles.length === 0 && !ptOnly && (
            <div className="validation-hint">Select at least one muscle group — or select injuries + PT mode for a rehab-only workout</div>
          )}
          <button
            className="generate-btn"
            onClick={handleGenerate}
            disabled={(selectedMuscles.length === 0 && !ptOnly) || generating}
            style={{ "--accent": ptOnly ? "#27AE60" : intensityColor }}
          >
            {generating ? (
              <span className="btn-generating">
                <span className="loading-dot" />
                <span className="loading-dot" style={{ animationDelay: "0.15s" }} />
                <span className="loading-dot" style={{ animationDelay: "0.3s" }} />
              </span>
            ) : (
              <>
                <span>{ptOnly ? "Generate PT Workout" : "Generate Workout"}</span>
                <span className="btn-arrow">→</span>
              </>
            )}
          </button>
        </div>
      </main>
    </div>
  );
}
