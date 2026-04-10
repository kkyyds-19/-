import { create } from 'zustand';
import { supabase } from '../lib/supabase';

interface Language {
  id: number;
  name: string;
  code: string;
  flag_url: string;
}

interface Course {
  id: number;
  language_id: number;
  level: string;
  title: string;
  description: string;
  thumbnail_url: string;
  is_premium: boolean;
}

interface Lesson {
  id: number;
  course_id: number;
  title: string;
  order_index: number;
  content: string;
}

interface CourseProgress {
  id: number;
  user_id: string;
  course_id: number;
  completion_percentage: number;
  last_accessed: string;
}

interface CourseState {
  languages: Language[];
  courses: Course[];
  lessons: Lesson[];
  courseProgress: CourseProgress[];
  loading: boolean;
  error: string | null;
  fetchLanguages: () => Promise<void>;
  fetchCourses: (languageId?: number) => Promise<void>;
  fetchLessons: (courseId: number) => Promise<void>;
  fetchCourseProgress: (userId: string) => Promise<void>;
  updateCourseProgress: (userId: string, courseId: number, completion: number) => Promise<void>;
}

export const useCourseStore = create<CourseState>((set, get) => ({
  languages: [],
  courses: [],
  lessons: [],
  courseProgress: [],
  loading: false,
  error: null,
  fetchLanguages: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase.from('languages').select('*');
      if (error) throw error;
      set({ languages: data || [] });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },
  fetchCourses: async (languageId) => {
    set({ loading: true, error: null });
    try {
      let query = supabase.from('courses').select('*');
      if (languageId) {
        query = query.eq('language_id', languageId);
      }
      const { data, error } = await query;
      if (error) throw error;
      set({ courses: data || [] });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },
  fetchLessons: async (courseId) => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('lessons')
        .select('*')
        .eq('course_id', courseId)
        .order('order_index', { ascending: true });
      if (error) throw error;
      set({ lessons: data || [] });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },
  fetchCourseProgress: async (userId) => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('course_progress')
        .select('*')
        .eq('user_id', userId);
      if (error) throw error;
      set({ courseProgress: data || [] });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },
  updateCourseProgress: async (userId, courseId, completion) => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('course_progress')
        .upsert(
          {
            user_id: userId,
            course_id: courseId,
            completion_percentage: completion,
            last_accessed: new Date().toISOString()
          },
          { onConflict: 'user_id, course_id' }
        );
      if (error) throw error;
      // 更新本地状态
      const currentProgress = get().courseProgress;
      const updatedProgress = currentProgress.map(p => 
        p.user_id === userId && p.course_id === courseId 
          ? { ...p, completion_percentage: completion, last_accessed: new Date().toISOString() }
          : p
      );
      if (!updatedProgress.some(p => p.user_id === userId && p.course_id === courseId)) {
        updatedProgress.push({
          id: Date.now(), // 临时ID
          user_id: userId,
          course_id: courseId,
          completion_percentage: completion,
          last_accessed: new Date().toISOString()
        });
      }
      set({ courseProgress: updatedProgress });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  }
}));
