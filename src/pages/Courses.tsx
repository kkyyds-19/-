import { useState, useEffect } from 'react';
import { useCourseStore } from '../stores/courseStore';
import { Link } from 'react-router-dom';

const Courses = () => {
  const { languages, courses, fetchLanguages, fetchCourses } = useCourseStore();
  const [selectedLanguage, setSelectedLanguage] = useState<number | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  useEffect(() => {
    fetchLanguages();
    fetchCourses();
  }, [fetchLanguages, fetchCourses]);

  const levels = ['Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = courses.filter(course => {
    let matchesLanguage = true;
    let matchesLevel = true;

    if (selectedLanguage) {
      matchesLanguage = course.language_id === selectedLanguage;
    }

    if (selectedLevel) {
      matchesLevel = course.level === selectedLevel;
    }

    return matchesLanguage && matchesLevel;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-center mb-10">Explore Courses</h1>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-1">
              Language
            </label>
            <select
              id="language"
              value={selectedLanguage || ''}
              onChange={(e) => setSelectedLanguage(e.target.value ? parseInt(e.target.value) : null)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#4A6FA5] focus:border-[#4A6FA5]"
            >
              <option value="">All Languages</option>
              {languages.map(language => (
                <option key={language.id} value={language.id}>
                  {language.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label htmlFor="level" className="block text-sm font-medium text-gray-700 mb-1">
              Level
            </label>
            <select
              id="level"
              value={selectedLevel || ''}
              onChange={(e) => setSelectedLevel(e.target.value || null)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#4A6FA5] focus:border-[#4A6FA5]"
            >
              <option value="">All Levels</option>
              {levels.map(level => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map(course => {
            const language = languages.find(l => l.id === course.language_id);
            return (
              <Link to={`/courses/${language?.code}/${course.level}`} key={course.id}>
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-gray-500">
                        {language?.name}
                      </span>
                      <span className={`text-sm font-medium px-2 py-1 rounded-full ${course.is_premium ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'}`}>
                        {course.is_premium ? 'Premium' : 'Free'}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                    <p className="text-gray-600 mb-4">{course.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">Level: {course.level}</span>
                      <button className="text-[#4A6FA5] hover:text-[#3A5A85] font-medium">
                        View Course
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Level Progression Map */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-center mb-8">Level Progression</h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              {levels.map((level, index) => (
                <div key={level} className="flex flex-col items-center mb-6 md:mb-0">
                  <div className="w-20 h-20 rounded-full bg-[#4A6FA5] flex items-center justify-center text-white font-bold text-xl mb-4">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-semibold">{level}</h3>
                  <p className="text-sm text-gray-600 text-center mt-2">
                    {level === 'Beginner' && 'Basic vocabulary and grammar'}
                    {level === 'Intermediate' && 'Conversational skills and complex grammar'}
                    {level === 'Advanced' && 'Fluent communication and advanced topics'}
                  </p>
                  {index < levels.length - 1 && (
                    <div className="hidden md:block w-full h-1 bg-gray-200 absolute top-10 left-1/2 transform -translate-y-1/2"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
