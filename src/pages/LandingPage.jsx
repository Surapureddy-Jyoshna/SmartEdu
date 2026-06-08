import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FiTrendingUp, 
  FiAward, 
  FiUsers, 
  FiVideo, 
  FiCpu, 
  FiShield 
} from 'react-icons/fi';

const LandingPage = () => {
  const features = [
    { 
      icon: FiCpu, 
      title: 'AI Recommendations', 
      description: 'Personalized course suggestions based on your learning patterns' 
    },
    { 
      icon: FiTrendingUp, 
      title: 'Progress Tracking', 
      description: 'Track your learning journey with detailed analytics' 
    },
    { 
      icon: FiVideo, 
      title: 'Interactive Learning', 
      description: 'Engaging video lessons and virtual classrooms' 
    },
    { 
      icon: FiAward, 
      title: 'Certificates', 
      description: 'Earn verified certificates upon course completion' 
    },
    { 
      icon: FiUsers, 
      title: 'Expert Instructors', 
      description: 'Learn from industry professionals' 
    },
    { 
      icon: FiShield, 
      title: 'Secure Platform', 
      description: 'Your data and privacy are our priority' 
    },
  ];

  const featuredCourses = [
    { 
      id: 1, 
      title: 'Web Development Bootcamp', 
      instructor: 'John Smith', 
      students: 1234, 
      rating: 4.8, 
      price: 'Free' 
    },
    { 
      id: 2, 
      title: 'Data Science Fundamentals', 
      instructor: 'Sarah Johnson', 
      students: 892, 
      rating: 4.9, 
      price: 'Free' 
    },
    { 
      id: 3, 
      title: 'UI/UX Design Mastery', 
      instructor: 'Mike Chen', 
      students: 654, 
      rating: 4.7, 
      price: 'Free' 
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Learn Smarter with AI
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Personalized learning experience powered by artificial intelligence
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <input
              type="text"
              placeholder="Search for courses..."
              className="px-6 py-3 rounded-lg text-gray-900 w-full sm:w-96 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why Choose SmartEdu?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-lg card-hover"
              >
                <feature.icon className="text-4xl text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="bg-gray-100 py-20">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Featured Courses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <div 
                key={course.id} 
                className="bg-white rounded-xl overflow-hidden shadow-lg card-hover"
              >
                <div className="h-48 bg-gradient-to-r from-primary to-secondary"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                  <p className="text-gray-600 mb-2">By {course.instructor}</p>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-yellow-500">★ {course.rating}</span>
                    <span className="text-gray-500">{course.students} students</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-primary">{course.price}</span>
                    <Link
                      to="/register"
                      className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all"
                    >
                      Enroll Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Start Your Learning Journey Today
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of students learning with SmartEdu
          </p>
          <Link
            to="/register"
            className="inline-block px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-all"
          >
            Get Started Free
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;