## 1. Architecture Design
```mermaid
graph TD
    Frontend[Frontend: React + TailwindCSS] --> Backend[Backend: Supabase]
    Backend --> Database[Database: PostgreSQL]
    Backend --> Auth[Authentication]
    Backend --> Storage[Storage]
    Frontend --> External[External APIs]
    External --> TTS[Text-to-Speech]
    External --> STT[Speech-to-Text]
    External --> Translation[Translation Services]
```

## 2. Technology Description
- Frontend: React@18 + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: Supabase (Authentication, Database, Storage)
- Database: Supabase (PostgreSQL)
- External Services: 
  - Text-to-Speech API for pronunciation
  - Speech-to-Text API for speaking practice
  - Translation API for language support

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home page with dashboard and recommendations |
| /courses | Course catalog with level selection |
| /courses/:language/:level | Specific course level content |
| /progress | Learning analytics and achievements |
| /community | Discussion forums and study groups |
| /profile | User profile and settings |
| /auth | Authentication (login/register) |
| /auth/register | Registration page |
| /auth/login | Login page |
| /auth/reset | Password reset page |

## 4. API Definitions
### Supabase Client SDK
- Authentication: `supabase.auth.*`
- Database: `supabase.from('table').*`
- Storage: `supabase.storage.*`

### Custom API Endpoints (if needed)
| Endpoint | Method | Purpose |
|----------|--------|---------|
| /api/tts | POST | Text-to-speech conversion |
| /api/stt | POST | Speech-to-text conversion |
| /api/translate | POST | Language translation |

## 5. Server Architecture Diagram
```mermaid
graph TD
    Client[Frontend] --> Supabase[Supabase]
    Supabase --> Auth[Authentication Service]
    Supabase --> DB[Database Service]
    Supabase --> Storage[Storage Service]
    Supabase --> Functions[Edge Functions]
    Functions --> TTS[Text-to-Speech API]
    Functions --> STT[Speech-to-Text API]
    Functions --> Translation[Translation API]
```

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
    USERS ||--o{ COURSE_PROGRESS : has
    USERS ||--o{ ACHIEVEMENTS : earns
    USERS ||--o{ COMMUNITY_POSTS : creates
    USERS ||--o{ STUDY_GROUPS : joins
    LANGUAGES ||--o{ COURSES : offers
    COURSES ||--o{ LESSONS : contains
    LESSONS ||--o{ EXERCISES : includes
    COURSE_PROGRESS ||--o{ LESSON_PROGRESS : tracks
    ACHIEVEMENTS ||--o{ USER_ACHIEVEMENTS : awarded
    STUDY_GROUPS ||--o{ GROUP_MEMBERS : has
    COMMUNITY_POSTS ||--o{ POST_COMMENTS : has
```

### 6.2 Data Definition Language
```sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Languages Table
CREATE TABLE languages (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  code TEXT NOT NULL,
  flag_url TEXT
);

-- Courses Table
CREATE TABLE courses (
  id SERIAL PRIMARY KEY,
  language_id INTEGER REFERENCES languages(id),
  level TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  thumbnail_url TEXT,
  is_premium BOOLEAN DEFAULT false
);

-- Lessons Table
CREATE TABLE lessons (
  id SERIAL PRIMARY KEY,
  course_id INTEGER REFERENCES courses(id),
  title TEXT NOT NULL,
  order_index INTEGER NOT NULL,
  content TEXT
);

-- Exercises Table
CREATE TABLE exercises (
  id SERIAL PRIMARY KEY,
  lesson_id INTEGER REFERENCES lessons(id),
  type TEXT NOT NULL,
  content JSONB NOT NULL,
  order_index INTEGER NOT NULL
);

-- Course Progress Table
CREATE TABLE course_progress (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  course_id INTEGER REFERENCES courses(id),
  completion_percentage INTEGER DEFAULT 0,
  last_accessed TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Lesson Progress Table
CREATE TABLE lesson_progress (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  lesson_id INTEGER REFERENCES lessons(id),
  completed BOOLEAN DEFAULT false,
  score INTEGER,
  completed_at TIMESTAMP WITH TIME ZONE
);

-- Achievements Table
CREATE TABLE achievements (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  icon_url TEXT,
  points INTEGER DEFAULT 10
);

-- User Achievements Table
CREATE TABLE user_achievements (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  achievement_id INTEGER REFERENCES achievements(id),
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Community Posts Table
CREATE TABLE community_posts (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  language_id INTEGER REFERENCES languages(id),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  likes INTEGER DEFAULT 0
);

-- Post Comments Table
CREATE TABLE post_comments (
  id SERIAL PRIMARY KEY,
  post_id INTEGER REFERENCES community_posts(id),
  user_id UUID REFERENCES users(id),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Study Groups Table
CREATE TABLE study_groups (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  language_id INTEGER REFERENCES languages(id),
  description TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Group Members Table
CREATE TABLE group_members (
  id SERIAL PRIMARY KEY,
  group_id INTEGER REFERENCES study_groups(id),
  user_id UUID REFERENCES users(id),
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Initial Data
INSERT INTO languages (name, code, flag_url) VALUES
('English', 'en', 'https://flagcdn.com/w40/gb.png'),
('Japanese', 'ja', 'https://flagcdn.com/w40/jp.png'),
('Korean', 'ko', 'https://flagcdn.com/w40/kr.png');

-- Create indexes
CREATE INDEX idx_course_progress_user ON course_progress(user_id);
CREATE INDEX idx_lesson_progress_user ON lesson_progress(user_id);
CREATE INDEX idx_user_achievements_user ON user_achievements(user_id);
CREATE INDEX idx_community_posts_language ON community_posts(language_id);
CREATE INDEX idx_study_groups_language ON study_groups(language_id);
CREATE INDEX idx_group_members_group ON group_members(group_id);
```

### 6.3 Security Rules
- Enable RLS (Row Level Security) on all tables
- Grant SELECT to anon role for public data
- Grant ALL PRIVILEGES to authenticated role
- Use with check expressions for insert/update policies
- Use using expressions for delete policies

### 6.4 Storage Configuration
- Create buckets for user avatars, course materials, and audio files
- Set appropriate access control rules for each bucket
- Configure CORS settings for external access