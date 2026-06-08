import React, { useState } from 'react';
import { Line, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { FiBookOpen, FiTrendingUp, FiAward, FiClock, FiPlay, FiCheckCircle, FiZap } from 'react-icons/fi';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const enrolledCourses = [
    { id: 1, title: 'Web Development Bootcamp', progress: 75, instructor: 'John Smith', nextLesson: 'Advanced React', lessonsCompleted: 24, totalLessons: 32 },
    { id: 2, title: 'Data Science Fundamentals', progress: 50, instructor: 'Sarah Johnson', nextLesson: 'Machine Learning', lessonsCompleted: 15, totalLessons: 30 },
    { id: 3, title: 'UI/UX Design Mastery', progress: 30, instructor: 'Mike Chen', nextLesson: 'Prototyping', lessonsCompleted: 9, totalLessons: 30 },
  ];

  const recommendedCourses = [
    { id: 1, title: 'React Advanced Patterns', match: '95%', students: 2341 },
    { id: 2, title: 'Machine Learning A-Z', match: '88%', students: 4567 },
    { id: 3, title: 'Cloud Computing AWS', match: '82%', students: 1234 },
  ];

  const progressData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
    datasets: [{
      label: 'Learning Progress',
      data: [20, 35, 45, 55, 70, 82],
      borderColor: '#6366f1',
      backgroundColor: 'rgba(99, 102, 241, 0.1)',
      tension: 0.4,
      fill: true,
    }],
  };

  const completionData = {
    labels: ['Completed', 'In Progress', 'Not Started'],
    datasets: [{
      data: [35, 45, 20],
      backgroundColor: ['#6366f1', '#8b5cf6', '#c7d2fe'],
    }],
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 50) return 'bg-blue-500';
    return 'bg-yellow-500';
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, Student! 👋</h1>
          <p className="text-gray-600 mt-2">Continue your learning journey</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Courses Enrolled</p>
                <p className="text-3xl font-bold">6</p>
              </div>
              <FiBookOpen className="text-4xl text-primary" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Hours Learned</p>
                <p className="text-3xl font-bold">48</p>
              </div>
              <FiClock className="text-4xl text-primary" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Completion Rate</p>
                <p className="text-3xl font-bold">68%</p>
              </div>
              <FiTrendingUp className="text-4xl text-primary" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Certificates</p>
                <p className="text-3xl font-bold">2</p>
              </div>
              <FiAward className="text-4xl text-primary" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b">
          <button onClick={() => setActiveTab('overview')} className={`px-6 py-3 font-medium transition-all ${activeTab === 'overview' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}>Overview</button>
          <button onClick={() => setActiveTab('courses')} className={`px-6 py-3 font-medium transition-all ${activeTab === 'courses' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}>My Courses</button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold mb-4">Learning Progress</h3>
                <Line data={progressData} options={{ responsive: true }} />
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold mb-4">Course Completion</h3>
                <div className="w-64 mx-auto">
                  <Doughnut data={completionData} />
                </div>
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <FiZap className="text-2xl text-primary" />
                <h2 className="text-2xl font-bold">AI Recommended For You</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recommendedCourses.map(course => (
                  <div key={course.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-lg mb-2">{course.title}</h3>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-primary font-bold">{course.match} match</span>
                      <span className="text-gray-500 text-sm">{course.students} students</span>
                    </div>
                    <button className="w-full py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary hover:text-white transition-all">View Course</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Continue Learning */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Continue Learning</h2>
              <div className="space-y-4">
                {enrolledCourses.map(course => (
                  <div key={course.id} className="bg-white rounded-xl p-6 shadow-sm">
                    <div className="flex flex-wrap gap-4 items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-xl">{course.title}</h3>
                        <p className="text-gray-600 text-sm">by {course.instructor}</p>
                        <div className="mt-3">
                          <div className="flex justify-between text-sm mb-1">
                            <span>Progress</span>
                            <span>{course.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className={`${getProgressColor(course.progress)} h-2 rounded-full`} style={{ width: `${course.progress}%` }}></div>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1"><FiCheckCircle className="text-green-500" /> {course.lessonsCompleted}/{course.totalLessons} lessons</span>
                          <span>Next: {course.nextLesson}</span>
                        </div>
                      </div>
                      <button className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90">
                        <FiPlay /> Resume
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Courses Tab */}
        {activeTab === 'courses' && (
          <div className="space-y-4">
            {enrolledCourses.map(course => (
              <div key={course.id} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex flex-wrap gap-6">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold">{course.title}</h3>
                    <p className="text-gray-600">Instructor: {course.instructor}</p>
                    <div className="mt-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className={`${getProgressColor(course.progress)} h-2 rounded-full`} style={{ width: `${course.progress}%` }}></div>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-3">
                      <button className="px-4 py-2 bg-primary text-white rounded-lg">Continue Learning</button>
                      <button className="px-4 py-2 border rounded-lg">View Details</button>
                    </div>
                  </div>
                  <div className="w-32 h-32 flex items-center justify-center">
                    <div className="relative">
                      <svg className="w-24 h-24 transform -rotate-90">
                        <circle cx="48" cy="48" r="42" stroke="#e5e7eb" strokeWidth="8" fill="none" />
                        <circle cx="48" cy="48" r="42" stroke="#6366f1" strokeWidth="8" fill="none" strokeDasharray={2 * Math.PI * 42} strokeDashoffset={2 * Math.PI * 42 * (1 - course.progress / 100)} />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xl font-bold">{course.progress}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;