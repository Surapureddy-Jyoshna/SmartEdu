import React from 'react';
import { FiBook, FiUsers, FiTrendingUp, FiPlusCircle } from 'react-icons/fi';

const InstructorDashboard = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container-custom">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Instructor Dashboard</h1>
            <p className="text-gray-600 mt-1">Manage your courses and students</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90">
            <FiPlusCircle /> Create Course
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center">
              <div><p className="text-gray-500">Total Courses</p><p className="text-3xl font-bold">12</p></div>
              <FiBook className="text-4xl text-primary" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center">
              <div><p className="text-gray-500">Total Students</p><p className="text-3xl font-bold">1,234</p></div>
              <FiUsers className="text-4xl text-primary" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center">
              <div><p className="text-gray-500">Avg. Completion</p><p className="text-3xl font-bold">78%</p></div>
              <FiTrendingUp className="text-4xl text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Your Courses</h2>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex justify-between items-center p-4 border rounded-lg">
                <div>
                  <h3 className="font-semibold">Course {i}</h3>
                  <p className="text-sm text-gray-500">123 students enrolled</p>
                </div>
                <button className="text-primary">Manage</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;