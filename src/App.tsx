import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { supabase } from './lib/supabase';
import { useAuthStore } from './stores/authStore';
import { useCourseStore } from './stores/courseStore';

// Pages
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Progress from './pages/Progress';
import Community from './pages/Community';
import Profile from './pages/Profile';
import Auth from './pages/Auth';

// Components
import Navbar from './components/Navbar';

function App() {
  const { user, updateUser } = useAuthStore();
  const { fetchLanguages } = useCourseStore();

  // 初始化Supabase认证状态
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        updateUser({
          id: session.user.id,
          email: session.user.email!,
          name: session.user.user_metadata?.name || null,
          avatar_url: session.user.user_metadata?.avatar_url || null
        });
      } else {
        updateUser(null);
      }
    });

    // 加载语言数据
    fetchLanguages();

    return () => subscription.unsubscribe();
  }, [updateUser, fetchLanguages]);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:language/:level" element={<CourseDetail />} />
          <Route path="/progress" element={user ? <Progress /> : <Navigate to="/auth" />} />
          <Route path="/community" element={user ? <Community /> : <Navigate to="/auth" />} />
          <Route path="/profile" element={user ? <Profile /> : <Navigate to="/auth" />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
