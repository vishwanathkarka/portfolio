import { getProjectById, getAllProjects } from '@/data/projects'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import ProjectDetailClient from '@/components/ProjectDetailClient'
import ProjectStory from '@/components/ProjectStory'
import JsonLd from '@/components/JsonLd'
import { getStory } from '@/data/stories'
import { projectJsonLd } from '@/lib/jsonld'

type Props = {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const project = getProjectById(id)
  
  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }
  
  return {
    title: `${project.title} | Vishwanath Reddy`,
    description: getStory(id)?.summary ?? project.description,
    alternates: { canonical: `/projects/${id}` },
    openGraph: {
      title: project.title,
      description: project.description,
      type: 'article',
      url: `/projects/${id}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
    }
  }
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params
  const project = getProjectById(id)
  const allProjects = getAllProjects()
  
  if (!project) {
    notFound()
  }
  
  const story = getStory(id)

  return (
    <>
      <JsonLd data={projectJsonLd(project, story)} />
      <ProjectDetailClient project={project} allProjects={allProjects} />
      {story && <ProjectStory story={story} title={project.title} />}
    </>
  )
}
