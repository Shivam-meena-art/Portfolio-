// pages/projects.js
import Navbar from '../components/Navbar';
import ProjectCard from '../components/ProjectCard';

const projects = [
  {
    title: 'StoryFinder',
    tags: ['LLM Agents', 'FastAPI', 'GCP'],
    description: 'Find your next book using AI agents.',
    image: '/images/storyfinder.png'
  },
  {
    title: 'Large File-download',
    tags: ['AWS', 'Python', 'AWS Lambdas'],
    description: 'Efficient download system for large files.',
    image: '/images/file-download.png'
  },
  {
    title: 'SLR',
    tags: ['Python', 'MediaPipe', 'OpenCV'],
    description: 'Hand gesture recognition using Python.',
    image: '/images/slr.png'
  }
];

export default function Projects() {
  return (
    <div style={{background: '#222', minHeight: '100vh', color: '#fff'}}>
      <Navbar />
      <h1 style={{textAlign: 'center', padding: '2rem 0'}}>My projects</h1>
      <div style={{
        display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap'
      }}>
        {projects.map((proj, i) => (
          <ProjectCard key={i} {...proj} />
        ))}
      </div>
    </div>
  );
}
