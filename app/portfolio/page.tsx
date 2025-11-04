'use client'

import { useState } from 'react'
import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import portfolioData from '@/data/projects.json'
import type { Project, ProjectCategory } from '@/types/portfolio'

const projects = portfolioData.projects as Project[]

const categories: { id: ProjectCategory; label: string; description: string }[] = [
  { id: 'all', label: 'All Projects', description: 'View all projects' },
  { id: 'residential', label: 'Residential', description: 'Part O compliance assessments' },
  { id: 'commercial', label: 'Commercial', description: 'TM52 thermal comfort assessments' },
]

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === 'all') return true
    return project.buildingType === activeCategory
  })

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Our Work
            </h1>
            <p className="text-lg md:text-xl text-gray-600">
              Explore our portfolio of successful Part O compliance assessments for residential projects
              and TM52 thermal comfort assessments for commercial buildings across the UK.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="container-custom">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
          <div className="text-center mt-4 text-sm text-gray-600">
            Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">No projects found in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, idx) => (
                <Link
                  key={project.id}
                  href={`/portfolio/${project.id}`}
                  className={`${
                    project.featured && idx < 2 ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <Card hover className={`h-full overflow-hidden p-0 group ${
                    project.featured ? 'shadow-lg hover:shadow-2xl' : 'shadow-md hover:shadow-xl'
                  } transition-all duration-300`}>
                    {/* Project Image Placeholder */}
                    <div className={`relative ${
                      project.featured && idx < 2 ? 'h-80' : 'h-56'
                    } ${
                      project.buildingType === 'residential'
                        ? 'bg-gradient-to-br from-primary-100 via-primary-200 to-blue-100'
                        : 'bg-gradient-to-br from-accent-100 via-orange-100 to-yellow-100'
                    } overflow-hidden`}>
                      {/* Decorative Pattern */}
                      <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <div className={project.buildingType === 'residential' ? 'text-primary-300' : 'text-accent-300'}>
                          <svg className={`${project.featured && idx < 2 ? 'w-24 h-24' : 'w-16 h-16'}`} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                          </svg>
                        </div>
                      </div>
                      {/* Type Badges */}
                      <div className="absolute top-4 right-4 flex gap-2">
                        <span className={`backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold ${
                          project.buildingType === 'residential'
                            ? 'bg-primary/90 text-white'
                            : 'bg-accent/90 text-white'
                        }`}>
                          {project.buildingType === 'residential' ? 'Residential' : 'Commercial'}
                        </span>
                        <span className="bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">
                          {project.type}
                        </span>
                      </div>
                    </div>

                    <div className={`p-6 ${project.featured && idx < 2 ? 'md:p-8' : ''}`}>
                      {project.featured && (
                        <div className="inline-block bg-accent text-white px-3 py-1 rounded-full text-xs font-bold mb-3">
                          Featured Project
                        </div>
                      )}
                      <h3 className={`font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors ${
                        project.featured && idx < 2 ? 'text-2xl' : 'text-xl'
                      }`}>
                        {project.title}
                      </h3>
                      <div className="flex items-center text-sm text-gray-600 mb-3">
                        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                        {project.location}
                      </div>
                      <p className={`text-gray-600 mb-4 ${
                        project.featured && idx < 2 ? 'line-clamp-4 text-base' : 'line-clamp-3 text-sm'
                      }`}>
                        {project.shortDescription}
                      </p>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-2 mb-4 pt-4 border-t border-gray-200">
                        {project.stats.units && (
                          <div>
                            <div className="text-sm font-semibold text-primary">
                              {project.stats.units}
                            </div>
                            <div className="text-xs text-gray-600">Units</div>
                          </div>
                        )}
                        {project.stats.area && (
                          <div>
                            <div className="text-sm font-semibold text-primary">
                              {project.stats.area}
                            </div>
                            <div className="text-xs text-gray-600">Area</div>
                          </div>
                        )}
                        {project.stats.timeline && (
                          <div>
                            <div className="text-sm font-semibold text-primary">
                              {project.stats.timeline}
                            </div>
                            <div className="text-xs text-gray-600">Timeline</div>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-primary font-semibold group-hover:text-primary-800 inline-flex items-center text-sm">
                          View Case Study
                          <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                          </svg>
                        </span>
                        {project.featured && (
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all">
                            <svg className="w-4 h-4 text-primary group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join our growing list of satisfied clients. Get your free quote today.
          </p>
          <Button href="/contact" size="lg">
            Get Free Quote
          </Button>
        </div>
      </section>
    </>
  )
}
