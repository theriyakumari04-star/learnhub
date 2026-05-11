import { useState } from "react";
import {
  BookOpen,
  PlayCircle,
  User,
  Bell,
  Search,
  Star,
  BarChart3,
  GraduationCap,
  Video,
  FileText,
  Award,
  Settings,
  Menu,
} from "lucide-react";

export default function ELearningWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const courses = [
    {
      title: "JavaScript Mastery",
      lessons: 42,
      rating: "4.9",
      students: "12k+",
    },
    {
      title: "React Development",
      lessons: 36,
      rating: "4.8",
      students: "9k+",
    },
    {
      title: "Python Programming",
      lessons: 50,
      rating: "4.9",
      students: "15k+",
    },
  ];

  const features = [
    {
      icon: <Video className="w-8 h-8" />,
      title: "Live Classes",
      desc: "Interactive live learning with expert mentors.",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Certificates",
      desc: "Professional certificates after course completion.",
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Progress Tracking",
      desc: "Track your learning journey and performance.",
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      {showLogin && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] px-4">
          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 w-full max-w-md">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold">Login</h2>
              <button
                onClick={() => setShowLogin(false)}
                className="text-gray-400 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-5">
              <input
                type="email"
                placeholder="Enter Email"
                className="w-full bg-black border border-gray-700 rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="password"
                placeholder="Enter Password"
                className="w-full bg-black border border-gray-700 rounded-2xl px-5 py-4 outline-none"
              />

              <button
                onClick={() => {
                  alert("Login Successful 🚀");
                  setShowLogin(false);
                }}
                className="w-full bg-blue-500 hover:bg-blue-600 transition py-4 rounded-2xl font-semibold"
              >
                Login Now
              </button>
            </div>
          </div>
        </div>
      )}

      {showSignup && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] px-4">
          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 w-full max-w-md">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold">Create Account</h2>
              <button
                onClick={() => setShowSignup(false)}
                className="text-gray-400 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-black border border-gray-700 rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-black border border-gray-700 rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="password"
                placeholder="Create Password"
                className="w-full bg-black border border-gray-700 rounded-2xl px-5 py-4 outline-none"
              />

              <button
                onClick={() => {
                  alert("Account Created Successfully 🎉");
                  setShowSignup(false);
                }}
                className="w-full bg-blue-500 hover:bg-blue-600 transition py-4 rounded-2xl font-semibold"
              >
                Create Account
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-gray-800 bg-black/90 backdrop-blur">
        <div className="flex items-center justify-between px-6 md:px-10 py-5">
          <div className="flex items-center gap-3">
            <GraduationCap className="text-blue-400 w-8 h-8" />
            <h1 className="text-2xl font-bold">LearnHub</h1>
          </div>

          <div className="hidden md:flex items-center gap-8 text-gray-300">
            <a href="#home" className="hover:text-white">Home</a>
            <a href="#courses" className="hover:text-white">Courses</a>
            <a href="#dashboard" className="hover:text-white">Dashboard</a>
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#testimonials" className="hover:text-white">Reviews</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setShowLogin(true)}
              className="border border-gray-700 px-5 py-2 rounded-xl hover:border-white transition"
            >
              Login
            </button>
            <button
              onClick={() => setShowSignup(true)}
              className="bg-blue-500 hover:bg-blue-600 transition px-5 py-2 rounded-xl font-semibold"
            >
              Sign Up
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu />
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden px-6 pb-6 flex flex-col gap-4 text-gray-300">
            <a href="#home">Home</a>
            <a href="#courses">Courses</a>
            <a href="#dashboard">Dashboard</a>
            <a href="#features">Features</a>
            <a href="#contact">Contact</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="grid md:grid-cols-2 gap-16 items-center px-6 md:px-12 py-24"
      >
        <div>
          <div className="bg-blue-500/10 text-blue-400 px-4 py-2 rounded-full w-fit mb-6 text-sm font-semibold">
            #1 Modern E-Learning Platform
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Learn Skills
            <br />
            Build Your
            <span className="text-blue-400"> Career</span>
          </h1>

          <p className="text-gray-400 mt-8 text-lg leading-8 max-w-xl">
            Learn coding, development, design, and real-world skills from
            industry experts with modern online learning.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <button className="bg-blue-500 hover:bg-blue-600 transition px-7 py-4 rounded-2xl font-semibold text-lg">
              Start Learning
            </button>

            <button className="border border-gray-700 hover:border-white transition px-7 py-4 rounded-2xl text-lg flex items-center gap-2">
              <PlayCircle /> Watch Demo
            </button>
          </div>
        </div>

        <div>
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-10 shadow-2xl">
            <div className="bg-black/20 backdrop-blur rounded-3xl p-8 border border-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/70">Current Course</p>
                  <h2 className="text-2xl font-bold mt-2">
                    React Development
                  </h2>
                </div>

                <PlayCircle className="w-14 h-14" />
              </div>

              <div className="mt-10 bg-white/20 rounded-full h-3 overflow-hidden">
                <div className="bg-white h-full w-[75%]"></div>
              </div>

              <p className="mt-4">75% Completed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 px-6 md:px-12 pb-24">
        {[
          ["50k+", "Students"],
          ["200+", "Courses"],
          ["100+", "Mentors"],
          ["4.9", "Ratings"],
        ].map(([num, label]) => (
          <div
            key={label}
            className="bg-gray-900 border border-gray-800 rounded-3xl p-8 text-center"
          >
            <h2 className="text-4xl font-bold text-blue-400">{num}</h2>
            <p className="text-gray-400 mt-3">{label}</p>
          </div>
        ))}
      </section>

      {/* Search Section */}
      <section className="px-6 md:px-12 pb-24">
        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 flex flex-col md:flex-row gap-6 items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">Find Your Perfect Course</h2>
            <p className="text-gray-400 mt-3">
              Search thousands of modern tech courses.
            </p>
          </div>

          <div className="flex items-center bg-black border border-gray-700 rounded-2xl px-5 py-4 w-full md:w-[400px]">
            <Search className="text-gray-500" />
            <input
              type="text"
              placeholder="Search courses..."
              className="bg-transparent outline-none ml-4 w-full"
            />
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="px-6 md:px-12 py-24 bg-gray-950">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-16">
          <div>
            <h2 className="text-5xl font-bold">Popular Courses</h2>
            <p className="text-gray-400 mt-4 text-lg">
              Trending courses for modern developers.
            </p>
          </div>

          <button className="border border-gray-700 px-6 py-3 rounded-2xl hover:border-white transition">
            View All Courses
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.title}
              className="bg-black border border-gray-800 rounded-3xl overflow-hidden hover:scale-105 transition duration-300"
            >
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-52"></div>

              <div className="p-8">
                <div className="flex items-center justify-between">
                  <div className="bg-blue-500/10 text-blue-400 px-4 py-2 rounded-full text-sm font-semibold">
                    Bestseller
                  </div>

                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-4 h-4 fill-yellow-400" />
                    {course.rating}
                  </div>
                </div>

                <h3 className="text-3xl font-bold mt-6">
                  {course.title}
                </h3>

                <div className="mt-6 flex justify-between text-gray-400">
                  <p>{course.lessons} Lessons</p>
                  <p>{course.students} Students</p>
                </div>

                <button className="w-full mt-8 bg-blue-500 hover:bg-blue-600 transition py-4 rounded-2xl font-semibold text-lg">
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard Preview */}
      <section id="dashboard" className="px-6 md:px-12 py-24">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">Student Dashboard</h2>
          <p className="text-gray-400 mt-5 text-lg">
            Track courses, certificates, and learning progress.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold">Profile</h3>
              <User />
            </div>

            <div className="mt-8 text-center">
              <div className="w-24 h-24 rounded-full bg-blue-500 mx-auto"></div>
              <h4 className="mt-5 text-xl font-semibold">John Developer</h4>
              <p className="text-gray-400 mt-2">Frontend Student</p>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold">Learning Progress</h3>
              <BookOpen />
            </div>

            <div className="mt-8 space-y-6">
              {[75, 60, 90].map((value, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-2">
                    <p>Course {i + 1}</p>
                    <p>{value}%</p>
                  </div>
                  <div className="bg-black rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-blue-500 h-full"
                      style={{ width: `${value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold">Quick Access</h3>
              <Settings />
            </div>

            <div className="mt-8 space-y-4">
              {[
                "Video Lectures",
                "Assignments",
                "Certificates",
                "Community",
              ].map((item) => (
                <div
                  key={item}
                  className="bg-black border border-gray-800 rounded-2xl px-5 py-4"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 md:px-12 py-24 bg-gray-950">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">Platform Features</h2>
          <p className="text-gray-400 mt-4 text-lg">
            Everything students need in one platform.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-black border border-gray-800 rounded-3xl p-10"
            >
              <div className="text-blue-400">{feature.icon}</div>

              <h3 className="text-3xl font-bold mt-8">
                {feature.title}
              </h3>

              <p className="text-gray-400 mt-5 leading-8 text-lg">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="px-6 md:px-12 py-24">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">Student Reviews</h2>
          <p className="text-gray-400 mt-4 text-lg">
            Thousands of students trust LearnHub.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-gray-900 border border-gray-800 rounded-3xl p-8"
            >
              <div className="flex gap-1 text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-yellow-400" />
                ))}
              </div>

              <p className="text-gray-300 mt-6 leading-8 text-lg">
                This platform helped me improve my coding skills and build
                professional projects.
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-blue-500"></div>
                <div>
                  <h4 className="font-semibold">Student Name</h4>
                  <p className="text-gray-400 text-sm">Web Developer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 md:px-12 py-24 bg-gray-950">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">Pricing Plans</h2>
          <p className="text-gray-400 mt-4 text-lg">
            Choose a plan that fits your learning journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            ["Basic", "$19/month"],
            ["Pro", "$49/month"],
            ["Premium", "$99/month"],
          ].map(([plan, price]) => (
            <div
              key={plan}
              className="bg-black border border-gray-800 rounded-3xl p-10 text-center"
            >
              <h3 className="text-3xl font-bold">{plan}</h3>
              <p className="text-5xl font-bold text-blue-400 mt-8">
                {price}
              </p>

              <div className="mt-10 space-y-4 text-gray-400">
                <p>Unlimited Courses</p>
                <p>Certificates</p>
                <p>Live Classes</p>
                <p>Community Access</p>
              </div>

              <button className="mt-10 w-full bg-blue-500 hover:bg-blue-600 transition py-4 rounded-2xl font-semibold text-lg">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-6 md:px-12 py-24">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-12 text-center max-w-6xl mx-auto">
          <Bell className="w-16 h-16 mx-auto mb-6" />

          <h2 className="text-5xl font-bold">
            Subscribe For Updates
          </h2>

          <p className="mt-6 text-lg max-w-2xl mx-auto text-white/90 leading-8">
            Get latest courses, offers, and educational content directly in your inbox.
          </p>

          <div className="mt-10 flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-2xl text-black outline-none"
            />

            <button className="bg-black hover:scale-105 transition px-8 py-4 rounded-2xl font-semibold">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="border-t border-gray-800 px-6 md:px-12 py-16"
      >
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <h2 className="text-3xl font-bold text-blue-400">LearnHub</h2>
            <p className="text-gray-400 mt-5 leading-7">
              Modern e-learning platform for developers and students.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">Platform</h3>
            <div className="mt-5 space-y-3 text-gray-400">
              <p>Courses</p>
              <p>Mentors</p>
              <p>Certificates</p>
              <p>Community</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold">Resources</h3>
            <div className="mt-5 space-y-3 text-gray-400">
              <p>Blogs</p>
              <p>Documentation</p>
              <p>Support</p>
              <p>Help Center</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold">Contact</h3>
            <div className="mt-5 space-y-3 text-gray-400">
              <p>support@learnhub.com</p>
              <p>+91 9876543210</p>
              <p>Ghaziabad, India</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500">
          © 2026 LearnHub. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
