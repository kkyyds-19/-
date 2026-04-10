import { useState } from 'react';
import { useAuthStore } from '../stores/authStore';

const Community = () => {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'forum' | 'groups'>('forum');
  const [newPost, setNewPost] = useState('');
  const [newPostTitle, setNewPostTitle] = useState('');

  // 模拟论坛帖子数据
  const forumPosts = [
    {
      id: 1,
      title: 'How to improve pronunciation?',
      content: 'I\'m struggling with Japanese pronunciation, especially with the "r" sound. Any tips?',
      author: 'John Doe',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      date: '2 hours ago',
      likes: 12,
      comments: 5,
      language: 'Japanese'
    },
    {
      id: 2,
      title: 'Learning resources for Korean',
      content: 'Can anyone recommend some good resources for learning Korean? I\'m a beginner.',
      author: 'Jane Smith',
      avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
      date: '5 hours ago',
      likes: 8,
      comments: 3,
      language: 'Korean'
    },
    {
      id: 3,
      title: 'English vocabulary practice',
      content: 'Let\'s share some common English idioms and their meanings!',
      author: 'Mike Johnson',
      avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
      date: '1 day ago',
      likes: 15,
      comments: 8,
      language: 'English'
    }
  ];

  // 模拟学习小组数据
  const studyGroups = [
    {
      id: 1,
      name: 'English Conversation Club',
      description: 'Practice English conversation with native speakers and fellow learners',
      members: 42,
      language: 'English',
      createdBy: 'Sarah Lee',
      avatar: 'https://randomuser.me/api/portraits/women/4.jpg'
    },
    {
      id: 2,
      name: 'Japanese Hiragana Practice',
      description: 'Learn and practice Japanese hiragana characters together',
      members: 28,
      language: 'Japanese',
      createdBy: 'David Kim',
      avatar: 'https://randomuser.me/api/portraits/men/5.jpg'
    },
    {
      id: 3,
      name: 'Korean Beginner Group',
      description: 'For those just starting to learn Korean',
      members: 35,
      language: 'Korean',
      createdBy: 'Lisa Park',
      avatar: 'https://randomuser.me/api/portraits/women/6.jpg'
    }
  ];

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 这里可以添加提交帖子的逻辑
    setNewPostTitle('');
    setNewPost('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-center mb-10">Community</h1>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6">
          <button
            onClick={() => setActiveTab('forum')}
            className={`px-6 py-3 font-medium text-sm ${activeTab === 'forum' ? 'border-b-2 border-[#4A6FA5] text-[#4A6FA5]' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Discussion Forum
          </button>
          <button
            onClick={() => setActiveTab('groups')}
            className={`px-6 py-3 font-medium text-sm ${activeTab === 'groups' ? 'border-b-2 border-[#4A6FA5] text-[#4A6FA5]' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Study Groups
          </button>
        </div>

        {/* Forum Tab */}
        {activeTab === 'forum' && (
          <div>
            {/* Create Post */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-4">Create a Post</h2>
              <form onSubmit={handlePostSubmit} className="space-y-4">
                <div>
                  <label htmlFor="post-title" className="block text-sm font-medium text-gray-700 mb-1">
                    Title
                  </label>
                  <input
                    id="post-title"
                    type="text"
                    value={newPostTitle}
                    onChange={(e) => setNewPostTitle(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#4A6FA5] focus:border-[#4A6FA5]"
                    placeholder="Enter post title"
                  />
                </div>
                <div>
                  <label htmlFor="post-content" className="block text-sm font-medium text-gray-700 mb-1">
                    Content
                  </label>
                  <textarea
                    id="post-content"
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    rows={4}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#4A6FA5] focus:border-[#4A6FA5]"
                    placeholder="Share your thoughts, questions, or tips..."
                  ></textarea>
                </div>
                <div>
                  <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-1">
                    Language
                  </label>
                  <select
                    id="language"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-[#4A6FA5] focus:border-[#4A6FA5]"
                  >
                    <option value="english">English</option>
                    <option value="japanese">Japanese</option>
                    <option value="korean">Korean</option>
                  </select>
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#4A6FA5] text-white rounded-md hover:bg-[#3A5A85]"
                  >
                    Post
                  </button>
                </div>
              </form>
            </div>

            {/* Forum Posts */}
            <div className="space-y-6">
              {forumPosts.map(post => (
                <div key={post.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full" />
                      <div>
                        <h3 className="font-semibold">{post.author}</h3>
                        <p className="text-sm text-gray-500">{post.date} • {post.language}</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium px-2 py-1 rounded-full bg-gray-100 text-gray-800">
                      {post.language}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold mb-2">{post.title}</h2>
                  <p className="text-gray-600 mb-4">{post.content}</p>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1 text-gray-500 hover:text-[#4A6FA5]">
                      <span>👍</span>
                      <span>{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-1 text-gray-500 hover:text-[#4A6FA5]">
                      <span>💬</span>
                      <span>{post.comments}</span>
                    </button>
                    <button className="text-gray-500 hover:text-[#4A6FA5]">
                      Share
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Groups Tab */}
        {activeTab === 'groups' && (
          <div>
            {/* Create Group Button */}
            <div className="mb-8 flex justify-end">
              <button className="px-4 py-2 bg-[#4A6FA5] text-white rounded-md hover:bg-[#3A5A85]">
                Create Group
              </button>
            </div>

            {/* Study Groups */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {studyGroups.map(group => (
                <div key={group.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <img src={group.avatar} alt={group.createdBy} className="w-10 h-10 rounded-full" />
                      <div>
                        <h3 className="font-semibold">{group.createdBy}</h3>
                        <p className="text-sm text-gray-500">Creator</p>
                      </div>
                    </div>
                    <h2 className="text-xl font-bold mb-2">{group.name}</h2>
                    <p className="text-gray-600 mb-4">{group.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-gray-500">{group.members} members</span>
                      <span className="text-sm font-medium px-2 py-1 rounded-full bg-gray-100 text-gray-800">
                        {group.language}
                      </span>
                    </div>
                    <button className="w-full py-2 border border-[#4A6FA5] text-[#4A6FA5] rounded-md hover:bg-[#4A6FA5] hover:text-white transition-colors">
                      Join Group
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Community;
