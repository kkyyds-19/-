import { useState } from 'react';
import { useAuthStore } from '../stores/authStore';

const Profile = () => {
  const { user, signOut } = useAuthStore();
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');

  const handleSave = () => {
    // 这里可以添加保存用户信息的逻辑
    setEditMode(false);
  };

  const handleSignOut = async () => {
    await signOut();
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">User not found</h1>
          <p className="text-gray-600">Please sign in to view your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-center mb-10">Your Profile</h1>

        <div className="bg-white rounded-lg shadow-md p-6">
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
            <div className="flex-shrink-0">
              {user.avatar_url ? (
                <img src={user.avatar_url} alt={user.name} className="w-24 h-24 rounded-full object-cover" />
              ) : (
                <div className="w-24 h-24 rounded-full bg-[#4A6FA5] flex items-center justify-center text-white text-3xl font-bold">
                  {user.name?.charAt(0) || 'U'}
                </div>
              )}
              <button className="mt-2 w-full py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50">
                Change Avatar
              </button>
            </div>
            <div className="flex-1">
              {editMode ? (
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#4A6FA5] focus:border-[#4A6FA5]"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#4A6FA5] focus:border-[#4A6FA5]"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 bg-[#4A6FA5] text-white rounded-md hover:bg-[#3A5A85]"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={() => setEditMode(false)}
                      className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <h2 className="text-2xl font-bold mb-2">{user.name}</h2>
                  <p className="text-gray-600 mb-4">{user.email}</p>
                  <button
                    onClick={() => setEditMode(true)}
                    className="px-4 py-2 border border-[#4A6FA5] text-[#4A6FA5] rounded-md hover:bg-[#4A6FA5] hover:text-white transition-colors"
                  >
                    Edit Profile
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Learning Preferences */}
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4">Learning Preferences</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="primary-language" className="block text-sm font-medium text-gray-700 mb-1">
                  Primary Language
                </label>
                <select
                  id="primary-language"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#4A6FA5] focus:border-[#4A6FA5]"
                >
                  <option value="english">English</option>
                  <option value="japanese">Japanese</option>
                  <option value="korean">Korean</option>
                </select>
              </div>
              <div>
                <label htmlFor="learning-goal" className="block text-sm font-medium text-gray-700 mb-1">
                  Learning Goal
                </label>
                <select
                  id="learning-goal"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#4A6FA5] focus:border-[#4A6FA5]"
                >
                  <option value="conversational">Conversational fluency</option>
                  <option value="academic">Academic preparation</option>
                  <option value="professional">Professional use</option>
                  <option value="travel">Travel basics</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Notification Preferences
                </label>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input
                      id="email-notifications"
                      type="checkbox"
                      className="h-4 w-4 text-[#4A6FA5] focus:ring-[#4A6FA5] border-gray-300 rounded"
                      defaultChecked
                    />
                    <label htmlFor="email-notifications" className="ml-2 block text-sm text-gray-700">
                      Email notifications
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      id="push-notifications"
                      type="checkbox"
                      className="h-4 w-4 text-[#4A6FA5] focus:ring-[#4A6FA5] border-gray-300 rounded"
                      defaultChecked
                    />
                    <label htmlFor="push-notifications" className="ml-2 block text-sm text-gray-700">
                      Push notifications
                    </label>
                  </div>
                </div>
              </div>
              <button className="px-4 py-2 bg-[#4A6FA5] text-white rounded-md hover:bg-[#3A5A85]">
                Save Preferences
              </button>
            </div>
          </div>

          {/* Account Settings */}
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4">Account Settings</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span>Change Password</span>
                <button className="text-[#4A6FA5] hover:text-[#3A5A85] font-medium">
                  Update
                </button>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span>Two-Factor Authentication</span>
                <button className="text-[#4A6FA5] hover:text-[#3A5A85] font-medium">
                  Enable
                </button>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span>Connected Accounts</span>
                <button className="text-[#4A6FA5] hover:text-[#3A5A85] font-medium">
                  Manage
                </button>
              </div>
            </div>
          </div>

          {/* Learning Statistics */}
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4">Learning Statistics</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg text-center">
                <div className="text-2xl font-bold text-[#4A6FA5] mb-1">12</div>
                <div className="text-sm text-gray-600">Courses Enrolled</div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg text-center">
                <div className="text-2xl font-bold text-[#4A6FA5] mb-1">45</div>
                <div className="text-sm text-gray-600">Lessons Completed</div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg text-center">
                <div className="text-2xl font-bold text-[#4A6FA5] mb-1">7</div>
                <div className="text-sm text-gray-600">Days Streak</div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg text-center">
                <div className="text-2xl font-bold text-[#4A6FA5] mb-1">15</div>
                <div className="text-sm text-gray-600">Achievements</div>
              </div>
            </div>
          </div>

          {/* Delete Account */}
          <div>
            <h2 className="text-xl font-bold mb-4">Account Management</h2>
            <button
              onClick={handleSignOut}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 mr-4"
            >
              Sign Out
            </button>
            <button className="px-4 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
