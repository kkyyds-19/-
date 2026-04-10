import { useState, useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
import { useCourseStore } from '../stores/courseStore';

const Progress = () => {
  const { user } = useAuthStore();
  const { courses, courseProgress, fetchCourses, fetchCourseProgress } = useCourseStore();

  useEffect(() => {
    fetchCourses();
    if (user) {
      fetchCourseProgress(user.id);
    }
  }, [user, fetchCourses, fetchCourseProgress]);

  // 计算总学习统计
  const totalCourses = courses.length;
  const completedCourses = courseProgress.filter(p => p.completion_percentage === 100).length;
  const totalProgress = courseProgress.reduce((sum, p) => sum + p.completion_percentage, 0) / (courseProgress.length || 1);

  // 模拟成就数据
  const achievements = [
    { id: 1, name: 'First Lesson', description: 'Complete your first lesson', icon: '🎓', earned: true },
    { id: 2, name: 'Week Streak', description: 'Study for 7 days in a row', icon: '🔥', earned: true },
    { id: 3, name: 'Vocabulary Master', description: 'Learn 100 words', icon: '📚', earned: false },
    { id: 4, name: 'Conversation Starter', description: 'Complete 5 speaking exercises', icon: '💬', earned: true },
    { id: 5, name: 'Language Explorer', description: 'Try all available languages', icon: '🌍', earned: false },
    { id: 6, name: 'Course Completion', description: 'Complete an entire course', icon: '🏆', earned: false },
  ];

  // 模拟学习活动数据
  const recentActivities = [
    { id: 1, activity: 'Completed English Beginner Lesson 3', date: 'Today, 2:30 PM' },
    { id: 2, activity: 'Started Japanese Hiragana Practice', date: 'Yesterday, 6:15 PM' },
    { id: 3, activity: 'Completed Korean Vocabulary Quiz', date: '2 days ago, 10:45 AM' },
    { id: 4, activity: 'Joined English Study Group', date: '3 days ago, 3:20 PM' },
    { id: 5, activity: 'Earned Week Streak Achievement', date: '4 days ago, 8:15 PM' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-center mb-10">Your Learning Progress</h1>

        {/* Progress Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Total Progress</h3>
              <span className="text-2xl font-bold text-[#4A6FA5]">{Math.round(totalProgress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-[#4A6FA5] h-2 rounded-full"
                style={{ width: `${totalProgress}%` }}
              ></div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Courses Enrolled</h3>
              <span className="text-2xl font-bold text-[#4A6FA5]">{courseProgress.length}</span>
            </div>
            <p className="text-gray-600">{completedCourses} completed out of {totalCourses}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Achievements</h3>
              <span className="text-2xl font-bold text-[#4A6FA5]">{achievements.filter(a => a.earned).length}/{achievements.length}</span>
            </div>
            <p className="text-gray-600">Badges earned</p>
          </div>
        </div>

        {/* Course Progress */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-10">
          <h2 className="text-2xl font-bold mb-6">Course Progress</h2>
          <div className="space-y-6">
            {courseProgress.map(progress => {
              const course = courses.find(c => c.id === progress.course_id);
              return (
                <div key={progress.id}>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium">{course?.title}</h3>
                    <span>{progress.completion_percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#4A6FA5] h-2 rounded-full"
                      style={{ width: `${progress.completion_percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-10">
          <h2 className="text-2xl font-bold mb-6">Achievements</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map(achievement => (
              <div key={achievement.id} className={`p-4 rounded-lg ${achievement.earned ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'}`}>
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{achievement.icon}</div>
                  <div>
                    <h3 className="font-medium">{achievement.name}</h3>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </div>
                </div>
                <div className="mt-3 flex justify-end">
                  <span className={`text-sm font-medium ${achievement.earned ? 'text-green-600' : 'text-gray-400'}`}>
                    {achievement.earned ? 'Earned' : 'Locked'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivities.map(activity => (
              <div key={activity.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-[#4A6FA5] rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {activity.activity.charAt(0)}
                </div>
                <div>
                  <p className="font-medium">{activity.activity}</p>
                  <p className="text-sm text-gray-500">{activity.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;
