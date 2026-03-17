import React, { useState, useCallback } from "react";
import {
  MUSCLE_GROUPS,
  EQUIPMENT_OPTIONS,
  TIME_OPTIONS,
  INTENSITY_OPTIONS,
  generateWorkout,
  estimateWorkoutTime,
} from "./workoutData";


// ─── EXERCISE CARD ──────────────────────────────────────────
function ExerciseCard({ exercise, index }) {
  const [expanded, setExpanded] = useState(false);

  const repDisplay = exercise.reps
    ? exercise.reps
    : exercise.duration
    ? `${exercise.duration}s`
    : "—";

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
    <div className={`exercise-card ${expanded ? "expanded" : ""}`}>
      <div className="exercise-card-header" onClick={() => setExpanded(!expanded)}>
        <div className="exercise-number">{String(index + 1).padStart(2, "0")}</div>

        <div className="exercise-image-wrapper">
          {exercise.imageUrl ? (
            <img src={exercise.imageUrl} alt={exercise.name} className="exercise-img" />
          ) : (
            <div className="exercise-img-placeholder">
              <span className="img-placeholder-icon">🏋️</span>
              <span className="img-placeholder-text">Add image</span>
            </div>
          )}
        </div>

        <div className="exercise-meta">
          <div className="exercise-name">{exercise.name}</div>
          <div className="exercise-tags">
            <span className="tag-category" style={{ background: catColor + "22", color: catColor, borderColor: catColor + "44" }}>
              {exercise.category}
            </span>
            {exercise.muscleGroups.slice(0, 2).map(mg => (
              <span key={mg} className="tag-muscle">{mg}</span>
            ))}
          </div>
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

        <div className={`expand-arrow ${expanded ? "open" : ""}`}>›</div>
      </div>

      {expanded && (
        <div className="exercise-description">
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
  const [selectedTime, setSelectedTime] = useState("30");
  const [selectedIntensity, setSelectedIntensity] = useState("2");
  const [workout, setWorkout] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [phase, setPhase] = useState("config"); // config | results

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

  const handleGenerate = useCallback(() => {
    if (selectedMuscles.length === 0) return;
    setGenerating(true);
    setTimeout(() => {
      const exercises = generateWorkout({
        muscleGroups: selectedMuscles,
        equipment: selectedEquipment.length > 0 ? selectedEquipment : ["none"],
        timeMinutes: selectedTime,
        intensity: selectedIntensity,
      });
      setWorkout(exercises);
      setGenerating(false);
      setPhase("results");
    }, 800);
  }, [selectedMuscles, selectedEquipment, selectedTime, selectedIntensity]);

  const handleReset = () => {
    setPhase("config");
    setWorkout(null);
  };

  const handleReroll = useCallback(() => {
    setGenerating(true);
    setTimeout(() => {
      const exercises = generateWorkout({
        muscleGroups: selectedMuscles,
        equipment: selectedEquipment.length > 0 ? selectedEquipment : ["none"],
        timeMinutes: selectedTime,
        intensity: selectedIntensity,
      });
      setWorkout(exercises);
      setGenerating(false);
    }, 500);
  }, [selectedMuscles, selectedEquipment, selectedTime, selectedIntensity]);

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
            workout.map((ex, i) => <ExerciseCard key={ex.id + i} exercise={ex} index={i} />)
          )}
        </div>

        <div className="scraper-note">
          <div className="scraper-note-icon">📸</div>
          <div className="scraper-note-text">
            <strong>Images pending scraper.</strong> Run <code>npm run scrape</code> to populate exercise images via the imageQuery fields in <code>workoutData.js</code>.
          </div>
        </div>
      </div>
    );
  }

  // ── CONFIG VIEW ───────────────────────────────────────────
  return (
    <div className="app config-view">
      <header className="config-header">
        <div className="logo-block">
          <div className="logo">FORGE</div>
          <div className="tagline">Intelligent Workout Randomizer</div>
        </div>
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

        {/* ── GENERATE BUTTON ── */}
        <div className="generate-section">
          {selectedMuscles.length === 0 && (
            <div className="validation-hint">Select at least one muscle group to continue</div>
          )}
          <button
            className="generate-btn"
            onClick={handleGenerate}
            disabled={selectedMuscles.length === 0 || generating}
            style={{ "--accent": intensityColor }}
          >
            {generating ? (
              <span className="btn-generating">
                <span className="loading-dot" />
                <span className="loading-dot" style={{ animationDelay: "0.15s" }} />
                <span className="loading-dot" style={{ animationDelay: "0.3s" }} />
              </span>
            ) : (
              <>
                <span>Generate Workout</span>
                <span className="btn-arrow">→</span>
              </>
            )}
          </button>
        </div>
      </main>
    </div>
  );
}
