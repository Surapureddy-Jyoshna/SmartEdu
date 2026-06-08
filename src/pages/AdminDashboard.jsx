import React from 'react';
import { FiUsers, FiBook, FiTrendingUp, FiSettings } from 'react-icons/fi';

const AdminDashboard = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container-custom">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">Platform overview and management</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center">
              <div><p className="text-gray-500">Total Users</p><p className="text-2xl font-bold">2,345</p></div>
              <FiUsers className="text-3xl text-primary" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center">
              <div><p className="text-gray-500">Total Courses</p><p className="text-2xl font-bold">45</p></div>
              <FiBook className="text-3xl text-primary" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center">
              <div><p className="text-gray-500">Active Students</p><p className="text-2xl font-bold">1,892</p></div>
              <FiTrendingUp className="text-3xl text-primary" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center">
              <div><p className="text-gray-500">Platform Status</p><p className="text-2xl font-bold text-green-600">Active</p></div>
              <FiSettings className="text-3xl text-primary" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Recent Users</h2>
            <div className="space-y-3">
              {['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Williams'].map(name => (
                <div key={name} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <span>{name}</span>
                  <span className="text-green-600 text-sm">Active</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Platform Analytics</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1"><span>Course Completion Rate</span><span>68%</span></div>
                <div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-primary h-2 rounded-full" style={{ width: '68%' }}></div></div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1"><span>Student Satisfaction</span><span>92%</span></div>
                <div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-primary h-2 rounded-full" style={{ width: '92%' }}></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;