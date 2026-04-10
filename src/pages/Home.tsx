import { useState, useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
import { useCourseStore } from '../stores/courseStore';
import { Link } from 'react-router-dom';

const Home = () => {
  const { user } = useAuthStore();
  const { languages, courses, courseProgress, fetchCourses, fetchCourseProgress } = useCourseStore();
  const [selectedLanguage, setSelectedLanguage] = useState<number | null>(null);

  useEffect(() => {
    if (selectedLanguage) {
      fetchCourses(selectedLanguage);
    } else {
      fetchCourses();
    }
  }, [selectedLanguage, fetchCourses]);

  useEffect(() => {
    if (user) {
      fetchCourseProgress(user.id);
    }
  }, [user, fetchCourseProgress]);

  const getCourseProgress = (courseId: number) => {
    if (!user) return 0;
    const progress = courseProgress.find(p => p.user_id === user.id && p.course_id === courseId);
    return progress?.completion_percentage || 0;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#4A6FA5] to-[#6A0572] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
              Learn Languages the Fun Way
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-10">
              Immersive language learning experience with interactive modules and personalized paths
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/courses"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-[#4A6FA5] bg-white hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
              >
                Explore Courses
              </Link>
              {!user && (
                <Link
                  to="/auth"
                  className="inline-flex items-center justify-center px-6 py-3 border border-white text-base font-medium rounded-md shadow-sm text-white bg-transparent hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
                >
                  Get Started
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Language Selection */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-center mb-10">Choose Your Language</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {languages.map((language) => (
            <button
              key={language.id}
              onClick={() => setSelectedLanguage(language.id)}
              className={`p-6 rounded-lg shadow-md transition-all ${selectedLanguage === language.id ? 'bg-[#4A6FA5] text-white' : 'bg-white hover:shadow-lg'}`}
            >
              <div className="flex items-center justify-center mb-4">
                <img src={language.flag_url} alt={language.name} className="h-12 w-16 object-cover rounded" />
              </div>
              <h3 className="text-xl font-semibold text-center">{language.name}</h3>
            </button>
          ))}
        </div>
      </div>

      {/* Course Recommendations */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-center mb-10">Recommended Courses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => {
            const progress = getCourseProgress(course.id);
            return (
              <Link to={`/courses/${languages.find(l => l.id === course.language_id)?.code}/${course.level}`} key={course.id}>
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-gray-500">
                        {languages.find(l => l.id === course.language_id)?.name}
                      </span>
                      <span className={`text-sm font-medium px-2 py-1 rounded-full ${course.is_premium ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'}`}>
                        {course.is_premium ? 'Premium' : 'Free'}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                    <p className="text-gray-600 mb-4">{course.description}</p>
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-500 mb-1">
                        <span>Progress</span>
                        <span>{progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-[#4A6FA5] h-2 rounded-full"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">Level: {course.level}</span>
                      <button className="text-[#4A6FA5] hover:text-[#3A5A85] font-medium">
                        Continue Learning
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Learning Progress */}
      {user && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-3xl font-bold text-center mb-10">Your Learning Journey</h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4">
                <div className="text-4xl font-bold text-[#4A6FA5] mb-2">7</div>
                <div className="text-gray-600">Days Streak</div>
              </div>
              <div className="text-center p-4">
                <div className="text-4xl font-bold text-[#4A6FA5] mb-2">12</div>
                <div className="text-gray-600">Lessons Completed</div>
              </div>
              <div className="text-center p-4">
                <div className="text-4xl font-bold text-[#4A6FA5] mb-2">5</div>
                <div className="text-gray-600">Achievements Earned</div>
              </div>
            </div>
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
              <div className="space-y-4">
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-[#4A6FA5] rounded-full flex items-center justify-center text-white font-bold">
                    En
                  </div>
                  <div className="ml-4">
                    <div className="font-medium">Completed English Beginner Lesson 3</div>
                    <div className="text-sm text-gray-500">Today, 2:30 PM</div>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-[#4A6FA5] rounded-full flex items-center justify-center text-white font-bold">
                    Ja
                  </div>
                  <div className="ml-4">
                    <div className="font-medium">Started Japanese Hiragana Practice</div>
                    <div className="text-sm text-gray-500">Yesterday, 6:15 PM</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
