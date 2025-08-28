// components/ProjectCard.js
export default function ProjectCard({ title, tags, description, image }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.08)',
      borderRadius: '12px',
      padding: '1.5rem',
      width: '300px',
      margin: '1rem',
      color: '#fff'
    }}>
      <div>
        {tags.map(t => (
          <span key={t} style={{
            background: '#444', 
            borderRadius: '6px',
            padding: '0.3em 0.7em',
            marginRight: '0.5em',
            fontSize: '0.9em'
          }}>{t}</span>
        ))}
      </div>
      <h2 style={{margin: '1rem 0 0.5rem'}}>{title}</h2>
      <p>{description}</p>
      {image && <img src={image} alt={title} style={{
        width: '80%', borderRadius: '8px', margin: '1rem 0'
      }}/>}
    </div>
  );
}
