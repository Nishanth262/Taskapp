import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  ReactNode,
} from "react";
import { restGet, restPost, restPatch, restDelete } from "@/lib/firebaseRest";
import { useAuth } from "./AuthContext";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

type Filter = "all" | "active" | "completed";

interface TaskContextValue {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  filter: Filter;
  setFilter: (f: Filter) => void;
  filteredTasks: Task[];
  fetchTasks: () => Promise<void>;
  addTask: (title: string) => Promise<void>;
  updateTask: (id: string, data: Partial<Omit<Task, "id">>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
}

const TaskContext = createContext<TaskContextValue | null>(null);

export function TaskProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  const fetchTasks = useCallback(async () => {
    if (!user) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await restGet<Record<string, Omit<Task, "id">>>("tasks");
      if (data) {
        const parsed: Task[] = Object.entries(data).map(([id, val]) => ({
          id,
          ...val,
        }));
        parsed.sort((a, b) => b.createdAt - a.createdAt);
        setTasks(parsed);
      } else {
        setTasks([]);
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load tasks");
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  const addTask = useCallback(async (title: string) => {
    const newTask = {
      title: title.trim(),
      completed: false,
      createdAt: Date.now(),
    };
    const res = await restPost<typeof newTask>("tasks", newTask);
    const created: Task = { id: res.name, ...newTask };
    setTasks((prev) => [created, ...prev]);
  }, []);

  const updateTask = useCallback(async (id: string, data: Partial<Omit<Task, "id">>) => {
    await restPatch<Task>(`tasks/${id}`, data);
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...data } : t))
    );
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    await restDelete(`tasks/${id}`);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleTask = useCallback(
    async (id: string) => {
      const task = tasks.find((t) => t.id === id);
      if (!task) return;
      await updateTask(id, { completed: !task.completed });
    },
    [tasks, updateTask]
  );

  const filteredTasks = useMemo(() => {
    if (filter === "active") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const value = useMemo(
    () => ({
      tasks,
      isLoading,
      error,
      filter,
      setFilter,
      filteredTasks,
      fetchTasks,
      addTask,
      updateTask,
      deleteTask,
      toggleTask,
    }),
    [tasks, isLoading, error, filter, filteredTasks, fetchTasks, addTask, updateTask, deleteTask, toggleTask]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks must be used within TaskProvider");
  return ctx;
}
