'use client'

import React from 'react'
import { Code, Database, Cloud, Server, Terminal, Sun, Moon } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import AnimatedBubbles from '@/components/ui/AnimatedBubbles'
import { useRouter } from 'next/navigation'

export default function DeveloperPage() {
  const { theme, toggleTheme } = useTheme()
  const router = useRouter()

  const skills = [
    {
      category: 'Frontend Development',
      icon: Code,
      skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux', 'Material-UI']
    },
    {
      category: 'Backend Development',
      icon: Server,
      skills: ['Node.js', 'Express.js', 'Python', 'Django', 'FastAPI', 'REST APIs', 'GraphQL', 'MongoDB', 'PostgreSQL']
    },
    {
      category: 'DevOps & Cloud',
      icon: Cloud,
      skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Jenkins', 'GitHub Actions', 'Terraform', 'Linux', 'Nginx']
    },
    {
      category: 'Tools & Technologies',
      icon: Terminal,
      skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker Compose', 'AWS CLI', 'Shell Scripting', 'Jira', 'Slack']
    }
  ]



  return (
    <div className="relative">
      <AnimatedBubbles />
      
      {/* Main Content */}
      <div className="px-4 py-16 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-8">
              <Code className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Hasnain Babar
            </h1>
            <p className="text-xl mb-4" style={{ color: 'var(--muted-foreground)' }}>
              Full Stack Development & DevOps Engineering
            </p>
            <p className="text-lg max-w-3xl mx-auto" style={{ color: 'var(--muted-foreground)' }}>
                              I'm Hasnain, founder and developer of Ena AI. A passionate software engineer with expertise in building scalable web applications, 
              implementing DevOps practices, and creating seamless user experiences. 
              I specialize in modern web technologies and cloud infrastructure.
            </p>
          </div>

          {/* About Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: 'var(--foreground)' }}>
              About Me
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 rounded-xl border" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
                <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--foreground)' }}>
                  Full Stack Development
                </h3>
                <p className="leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                  I build end-to-end web applications using modern technologies like React, Node.js, and Python. 
                  From responsive frontends to robust backends, I ensure seamless user experiences and scalable architectures.
                </p>
              </div>
              <div className="p-6 rounded-xl border" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
                <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--foreground)' }}>
                  DevOps Engineering
                </h3>
                <p className="leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                  I implement CI/CD pipelines, containerize applications with Docker, and manage cloud infrastructure on AWS. 
                  My focus is on automation, monitoring, and ensuring reliable deployments.
                </p>
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: 'var(--foreground)' }}>
              Skills & Technologies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {skills.map((skillGroup, index) => (
                <div key={index} className="p-6 rounded-xl border" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
                  <div className="flex items-center mb-4">
                    <skillGroup.icon className="w-6 h-6 mr-3 text-blue-500" />
                    <h3 className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
                      {skillGroup.category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 text-xs rounded-full"
                        style={{ 
                          backgroundColor: 'var(--muted)',
                          color: 'var(--muted-foreground)'
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>



          {/* Contact Section */}
          <div className="text-center p-8 rounded-xl border" style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}>
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--foreground)' }}>
              Let's Work Together
            </h2>
            <p className="mb-6" style={{ color: 'var(--muted-foreground)' }}>
              I'm always interested in new opportunities and exciting projects. 
              Whether you need a full-stack developer or DevOps engineer, let's discuss how I can help.
            </p>
            <div className="flex justify-center">
              <button 
                onClick={() => router.push('/contact')}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-medium transition-all duration-300"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 