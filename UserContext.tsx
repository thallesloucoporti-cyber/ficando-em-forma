import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { UserProfile, ProgressEntry, WorkoutLog, Challenge } from '../types';
import { generateDailyChallenges } from '../data/challenges';

interface UserContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  progress: ProgressEntry[];
  workoutLogs: WorkoutLog[];
  challenges: Challenge[];
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: Partial<UserProfile> & { email: string; password: string }) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  completeFreeWorkout: () => void;
  completeChallenge: (challengeId: string) => void;
  addProgress: (entry: Omit<ProgressEntry, 'id'>) => void;
  addWorkoutLog: (log: Omit<WorkoutLog, 'id'>) => void;
  refreshChallenges: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const STORAGE_KEYS = {
  user: 'fef_user',
  progress: 'fef_progress',
  logs: 'fef_logs',
  challenges: 'fef_challenges',
};

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [progress, setProgress] = useState<ProgressEntry[]>([]);
  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLog[]>([]);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load from localStorage on mount
  useEffect(() => {
    const storedUser = loadJSON<UserProfile | null>(STORAGE_KEYS.user, null);
    const storedProgress = loadJSON<ProgressEntry[]>(STORAGE_KEYS.progress, []);
    const storedLogs = loadJSON<WorkoutLog[]>(STORAGE_KEYS.logs, []);
    const storedChallenges = loadJSON<Challenge[]>(STORAGE_KEYS.challenges, []);

    setUser(storedUser);
    setProgress(storedProgress);
    setWorkoutLogs(storedLogs);

    // Generate today's challenges if needed
    const today = new Date().toISOString().slice(0, 10);
    const todayChallenges = storedChallenges.filter((c) => c.date === today);
    if (todayChallenges.length === 0) {
      const newChallenges = generateDailyChallenges(today);
      setChallenges(newChallenges);
      saveJSON(STORAGE_KEYS.challenges, newChallenges);
    } else {
      setChallenges(storedChallenges);
    }

    setIsLoading(false);
  }, []);

  const persistUser = useCallback((u: UserProfile | null) => {
    setUser(u);
    if (u) saveJSON(STORAGE_KEYS.user, u);
    else localStorage.removeItem(STORAGE_KEYS.user);
  }, []);

  const login = async (email: string, _password: string): Promise<boolean> => {
    // Stage 1: simple local auth (no real backend yet)
    const stored = loadJSON<UserProfile | null>(STORAGE_KEYS.user, null);
    if (stored && stored.email.toLowerCase() === email.toLowerCase()) {
      persistUser(stored);
      return true;
    }
    // Demo account for testing
    if (email === 'demo@ficandoemforma.com') {
      const demo: UserProfile = {
        id: 'demo-user',
        name: 'Usuário Demo',
        email: 'demo@ficandoemforma.com',
        age: 28,
        height: 175,
        weight: 78,
        targetWeight: 72,
        measures: { waist: 85, abdomen: 88, hips: 98, arms: 32, thighs: 58 },
        goal: 'definir',
        experience: 'intermediario',
        daysPerWeek: 4,
        sessionDuration: 45,
        location: 'casa',
        hasEquipment: false,
        injuries: '',
        freeWorkoutUsed: false,
        isPremium: false,
        createdAt: new Date().toISOString(),
        points: 40,
        streak: 3,
      };
      persistUser(demo);
      return true;
    }
    return false;
  };

  const register = async (
    data: Partial<UserProfile> & { email: string; password: string }
  ): Promise<boolean> => {
    const newUser: UserProfile = {
      id: crypto.randomUUID(),
      name: data.name || 'Usuário',
      email: data.email,
      age: data.age || 25,
      height: data.height || 170,
      weight: data.weight || 70,
      targetWeight: data.targetWeight,
      measures: data.measures || { waist: 0, abdomen: 0, hips: 0, arms: 0, thighs: 0 },
      goal: data.goal || 'condicionamento',
      experience: data.experience || 'iniciante',
      daysPerWeek: data.daysPerWeek || 3,
      sessionDuration: data.sessionDuration || 30,
      location: data.location || 'casa',
      hasEquipment: data.hasEquipment ?? false,
      injuries: data.injuries || '',
      freeWorkoutUsed: false,
      isPremium: false,
      createdAt: new Date().toISOString(),
      points: 0,
      streak: 0,
    };
    persistUser(newUser);
    return true;
  };

  const logout = () => {
    persistUser(null);
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    persistUser(updated);
  };

  const completeFreeWorkout = () => {
    if (!user) return;
    updateProfile({ freeWorkoutUsed: true });
  };

  const completeChallenge = (challengeId: string) => {
    setChallenges((prev) => {
      const updated = prev.map((c) =>
        c.id === challengeId ? { ...c, completed: true } : c
      );
      saveJSON(STORAGE_KEYS.challenges, updated);

      // Add points
      const challenge = prev.find((c) => c.id === challengeId);
      if (challenge && user && !challenge.completed) {
        updateProfile({
          points: user.points + challenge.points,
          streak: user.streak + 1,
          lastActiveDate: new Date().toISOString().slice(0, 10),
        });
      }
      return updated;
    });
  };

  const addProgress = (entry: Omit<ProgressEntry, 'id'>) => {
    const newEntry: ProgressEntry = { ...entry, id: crypto.randomUUID() };
    setProgress((prev) => {
      const updated = [newEntry, ...prev];
      saveJSON(STORAGE_KEYS.progress, updated);
      return updated;
    });
  };

  const addWorkoutLog = (log: Omit<WorkoutLog, 'id'>) => {
    const newLog: WorkoutLog = { ...log, id: crypto.randomUUID() };
    setWorkoutLogs((prev) => {
      const updated = [newLog, ...prev];
      saveJSON(STORAGE_KEYS.logs, updated);
      return updated;
    });
  };

  const refreshChallenges = () => {
    const today = new Date().toISOString().slice(0, 10);
    const newChallenges = generateDailyChallenges(today);
    setChallenges(newChallenges);
    saveJSON(STORAGE_KEYS.challenges, newChallenges);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        progress,
        workoutLogs,
        challenges,
        login,
        register,
        logout,
        updateProfile,
        completeFreeWorkout,
        completeChallenge,
        addProgress,
        addWorkoutLog,
        refreshChallenges,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
}
