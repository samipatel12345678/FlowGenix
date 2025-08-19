'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Users, Calendar, Zap } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  const [email, setEmail] = useState('');

  return (
    <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 to-slate-600/10 dark:from-indigo-400/10 dark:to-slate-400/10"></div>
      
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center">
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-full px-4 py-2 border border-indigo-200 dark:border-indigo-700">
              <Zap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                AI-Powered Productivity
              </span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            Master Your
            <span className="bg-gradient-to-r from-indigo-600 to-slate-600 bg-clip-text text-transparent">
              {' '}Academic Journey
            </span>
          </h1>
          
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto">
            Flowgenix helps students organize assignments, collaborate on projects, and stay on top of deadlines with intelligent task management and AI-powered insights.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/dashboard">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200">
                Get Started Free
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="px-8 py-3 rounded-lg border-2 border-slate-300 dark:border-slate-600">
              Watch Demo
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-3 p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-700">
              <BookOpen className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">Smart Organization</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">AI-powered task categorization</p>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-3 p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-700">
              <Users className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">Team Collaboration</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">Seamless group project management</p>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-3 p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-700">
              <Calendar className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">Smart Scheduling</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">Integrated calendar planning</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}