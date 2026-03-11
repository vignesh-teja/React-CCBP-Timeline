// Write your code here
import './index.css'
import {AiFillCalendar} from 'react-icons/ai'

const ProjectTimelineCard = props => {
  const {data} = props
  return (
    <div className="card-con">
      <div className="project-card">
        <img src={data.imageUrl} className="project-img" alt="project" />
        <div className="project-top-container">
          <h1 className="project-title">{data.projectTitle}</h1>
          <div className="time">
            <AiFillCalendar />
            <p className="project-duration">{data.duration}</p>
          </div>
        </div>
        <p className="project-desc">{data.description}</p>
        <a className="link" href={data.projectUrl}>
          Visit
        </a>
      </div>
    </div>
  )
}

export default ProjectTimelineCard
