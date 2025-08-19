import { CheckCircle, Brain, Users, Calendar, FileText, Share, Smartphone, Shield } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Brain,
      title: 'AI Subtask Generation',
      description: 'Break down complex assignments into manageable subtasks with our intelligent AI assistant.'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Seamlessly work with classmates on group projects with real-time updates and shared boards.'
    },
    {
      icon: Calendar,
      title: 'Smart Calendar Integration',
      description: 'Sync with Google Calendar and get intelligent scheduling suggestions for optimal productivity.'
    },
    {
      icon: FileText,
      title: 'Export & Share',
      description: 'Export your progress to PDF or share project updates via email with professors and peers.'
    },
    {
      icon: Smartphone,
      title: 'Mobile Optimized',
      description: 'Access your tasks and collaborate on-the-go with our fully responsive mobile interface.'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your academic data is protected with enterprise-grade security and privacy controls.'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Everything Students Need to Succeed
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            From assignment tracking to team collaboration, Flowgenix provides all the tools you need for academic excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group p-8 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-indigo-200 dark:group-hover:bg-indigo-800/50 transition-colors">
                <feature.icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-4 py-2 rounded-full">
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Free for all students</span>
          </div>
        </div>
      </div>
    </section>
  );
}