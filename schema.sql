-- Profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  solved_count INTEGER DEFAULT 0,
  rating INTEGER DEFAULT 1200,
  streak INTEGER DEFAULT 0,
  badges JSONB DEFAULT '[]'::jsonb,
  membership_type TEXT DEFAULT 'Free',
  streak_freezes INTEGER DEFAULT 2,
  submission_calendar JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Problems table
CREATE TYPE difficulty_level AS ENUM ('Easy', 'Medium', 'Hard');

CREATE TABLE problems (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  difficulty difficulty_level NOT NULL,
  content TEXT NOT NULL,
  constraints TEXT,
  test_cases JSONB DEFAULT '[]'::jsonb,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Submissions table
CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  problem_id UUID REFERENCES problems(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  language TEXT NOT NULL,
  status TEXT NOT NULL,
  runtime INTEGER,
  memory INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- AI Mock Interviews table
CREATE TABLE mock_interviews (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  role TEXT NOT NULL,
  company_type TEXT NOT NULL,
  duration INT NOT NULL,
  transcript JSONB DEFAULT '[]',
  report JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Contests table
CREATE TABLE contests (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  duration_minutes INT NOT NULL,
  status TEXT DEFAULT 'Upcoming'
);

-- Contest Problems table
CREATE TABLE contest_problems (
  contest_id UUID REFERENCES contests(id),
  problem_id UUID REFERENCES problems(id),
  points INT DEFAULT 100,
  PRIMARY KEY (contest_id, problem_id)
);

-- Contest Leaderboard table
CREATE TABLE contest_leaderboard (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  contest_id UUID REFERENCES contests(id),
  user_id UUID REFERENCES profiles(id),
  score INT DEFAULT 0,
  finish_time INT DEFAULT 0,
  UNIQUE(contest_id, user_id)
);

-- Invoices table
CREATE TABLE invoices (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  amount NUMERIC NOT NULL,
  currency TEXT DEFAULT 'USD',
  status TEXT DEFAULT 'Paid',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);
