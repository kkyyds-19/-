import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCourseStore } from '../stores/courseStore';
import { useAuthStore } from '../stores/authStore';

const CourseDetail = () => {
  const { language, level } = useParams<{ language: string; level: string }>();
  const { user } = useAuthStore();
  const { languages, courses, lessons, fetchCourses, fetchLessons, updateCourseProgress } = useCourseStore();
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const currentLanguage = languages.find(l => l.code === language);
  const currentCourse = courses.find(c => 
    c.language_id === currentLanguage?.id && c.level === level
  );

  useEffect(() => {
    if (currentCourse) {
      fetchLessons(currentCourse.id);
    }
  }, [currentCourse, fetchLessons]);

  const handleLessonComplete = async (lessonId: number) => {
    if (user && currentCourse) {
      // 简单计算课程完成度
      const completedLessons = lessons.filter(l => l.id <= lessonId).length;
      const completionPercentage = Math.round((completedLessons / lessons.length) * 100);
      await updateCourseProgress(user.id, currentCourse.id, completionPercentage);
    }
  };

  if (!currentCourse) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h1>
          <p className="text-gray-600">The requested course could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Course Sidebar */}
          <div className="md:w-1/4">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">{currentCourse.title}</h2>
              <div className="mb-4">
                <span className="text-sm font-medium text-gray-500">Language:</span>
                <p className="text-gray-900">{currentLanguage?.name}</p>
              </div>
              <div className="mb-4">
                <span className="text-sm font-medium text-gray-500">Level:</span>
                <p className="text-gray-900">{currentCourse.level}</p>
              </div>
              <div className="mb-4">
                <span className="text-sm font-medium text-gray-500">Type:</span>
                <p className={`${currentCourse.is_premium ? 'text-purple-600' : 'text-green-600'}`}>
                  {currentCourse.is_premium ? 'Premium' : 'Free'}
                </p>
              </div>
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-3">Lessons</h3>
                <ul className="space-y-2">
                  {lessons.map(lesson => (
                    <li key={lesson.id}>
                      <button
                        onClick={() => setSelectedLesson(lesson.id)}
                        className={`w-full text-left p-2 rounded-md transition-colors ${selectedLesson === lesson.id ? 'bg-[#4A6FA5] text-white' : 'hover:bg-gray-100'}`}
                      >
                        Lesson {lesson.order_index}: {lesson.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Lesson Content */}
          <div className="md:w-3/4">
            <div className="bg-white rounded-lg shadow-md p-6">
              {selectedLesson ? (
                lessons.map(lesson => {
                  if (lesson.id === selectedLesson) {
                    return (
                      <div key={lesson.id}>
                        <h2 className="text-2xl font-bold mb-4">Lesson {lesson.order_index}: {lesson.title}</h2>
                        <div className="prose max-w-none mb-6">
                          <p>{lesson.content}</p>
                        </div>
                        
                        {/* Interactive Exercise */}
                        <div className="mt-8">
                          <h3 className="text-xl font-semibold mb-4">Practice</h3>
                          <div className="bg-gray-50 rounded-lg p-4 mb-6">
                            <h4 className="font-medium mb-2">Vocabulary Quiz</h4>
                            <p className="mb-4">Match the words with their meanings</p>
                            <div className="space-y-4">
                              <div>
                                <p className="font-medium">1. Hello</p>
                                <div className="flex flex-wrap gap-2 mt-2">
                                  <button className="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-100">
                                    こんにちは (Konnichiwa)
                                  </button>
                                  <button className="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-100">
                                    ありがとう (Arigatou)
                                  </button>
                                  <button className="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-100">
                                    さようなら (Sayonara)
                                  </button>
                                </div>
                              </div>
                              <div>
                                <p className="font-medium">2. Thank you</p>
                                <div className="flex flex-wrap gap-2 mt-2">
                                  <button className="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-100">
                                    こんにちは (Konnichiwa)
                                  </button>
                                  <button className="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-100">
                                    ありがとう (Arigatou)
                                  </button>
                                  <button className="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-100">
                                    さようなら (Sayonara)
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          {/* Speaking Practice */}
                          <div className="bg-gray-50 rounded-lg p-4 mb-6">
                            <h4 className="font-medium mb-2">Speaking Practice</h4>
                            <p className="mb-4">Click the button to listen, then practice speaking</p>
                            <div className="flex items-center gap-4">
                              <button className="px-4 py-2 bg-[#4A6FA5] text-white rounded-md hover:bg-[#3A5A85]">
                                Listen
                              </button>
                              <button className="px-4 py-2 bg-[#F08A5D] text-white rounded-md hover:bg-[#E07A4D]">
                                Record
                              </button>
                            </div>
                          </div>
                          
                          {/* Listening Practice */}
                          <div className="bg-gray-50 rounded-lg p-4 mb-6">
                            <h4 className="font-medium mb-2">Listening Practice</h4>
                            <p className="mb-4">Listen to the audio and answer the questions</p>
                            <div className="flex items-center gap-4">
                              <button className="px-4 py-2 bg-[#4A6FA5] text-white rounded-md hover:bg-[#3A5A85]">
                                Play Audio
                              </button>
                            </div>
                          </div>
                          
                          <div className="mt-8 flex justify-between">
                            <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100">
                              Previous Lesson
                            </button>
                            <button 
                              onClick={() => handleLessonComplete(lesson.id)}
                              className="px-4 py-2 bg-[#4A6FA5] text-white rounded-md hover:bg-[#3A5A85]"
                            >
                              Complete Lesson
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return null;
                })
              ) : (
                <div className="text-center py-12">
                  <h2 className="text-2xl font-bold mb-4">Select a Lesson</h2>
                  <p className="text-gray-600">Choose a lesson from the sidebar to start learning</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
