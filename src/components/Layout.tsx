import React from 'react';
import { LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import logo from '../../public/dowload.jpg';
import acPdf from '../../public/Ac.pdf';
import sis_manual from '../../public/sis_manual.pdf';
import lms_manual from '../../public/lms_manual.pdf';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title }) => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-full mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img
                src={logo}
                alt="Kalasalingam Academy Logo"
                className="w-10 h-10 object-contain"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Kalasalingam Academy of Research and Education
                </h1>
                <p className="text-sm text-gray-500">Support Portal - CDOE</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
              </div>

              <div className="h-6 w-px bg-gray-300" />

              <button
                onClick={logout}
                className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content with Announcement Aside */}
      <main className="flex-1 max-w-full mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left: Main Content */}
        <div className="lg:col-span-3">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          </div>
          {children}
        </div>

        {/* Right: Announcements */}
        <aside className="lg:col-span-1 bg-white border border-gray-200 rounded-lg shadow-md p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">📢 Announcements</h3>
          <div className="overflow-hidden h-40 relative">
            <ul className="animate-scroll space-y-4 text-sm text-gray-700">
              <li>🎓 Admissions for July 2025 batch are open!</li>
              <li>📅 Mid-term exams start from Oct 15, 2025</li>
              <li>📢 LMS downtime scheduled on Sep 20, 2025</li>
              <li>🎉 New certificate courses launched</li>
            </ul>
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-full mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-3">
              <img
                src={logo}
                alt="Kalasalingam Academy Logo"
                className="w-16 h-16 object-contain"
              />
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Kalasalingam Academy of Research and Education <br />
                  (Deemed to be University under SEC(3) of UGC Act)
                </h3>
                <p className="text-sm text-gray-600">
                  Centre for Distance and Online Education
                </p>
              </div>
            </div>

            <div className="text-center md:text-right">
              <p className="text-sm text-gray-600">
                © 2025 Kalasalingam Academy of Research and Education
              </p>
              <p className="text-xs text-gray-500 mt-1">
                All rights reserved | Accredited by NAAC with "A++" Grade
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-sm text-gray-600">
              <div className="w-full">
                <h4 className="font-semibold text-gray-900 mb-2">University Contact</h4>
                <p>Krishnankoil, Virudhunagar District</p>
                <p>Tamil Nadu - 626126, India</p>
                <p>Phone: +91-4563-289055</p>
                <p>Email: studentsupport@klu.ac.in</p>
              </div>

              <div className="w-full">
                <h4 className="font-semibold text-gray-900 mb-2">Quick Links</h4>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="https://klu.ac.in"
                      className="hover:text-blue-600 transition-colors"
                    >
                      University Website
                    </a>
                  </li>
                  <li>
                    <a href={acPdf} download className="hover:text-blue-600 transition-colors">
                      Academic Calendar
                    </a>
                  </li>
                  <li>
                    <a
                      href={sis_manual}
                      download
                      className="hover:text-blue-600 transition-colors"
                    >
                      SIS Portal Guide
                    </a>
                  </li>
                  <li>
                    <a
                      href={lms_manual}
                      download
                      className="hover:text-blue-600 transition-colors"
                    >
                      LMS portal Guide
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://lms.kalasalingam.ac.in/"
                      className="hover:text-blue-600 transition-colors"
                    >
                      Online Learning Portal
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
