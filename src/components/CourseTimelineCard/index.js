// Write your code here
import './index.css'
import {AiFillClockCircle} from 'react-icons/ai'

const CourseTimelineCard = props => {
  const {data} = props
  return (
    <div className="card-con">
      <div className="card">
        <div className="course-top-container">
          <h1 className="course-name">{data.courseTitle}</h1>
          <div className="time">
            <AiFillClockCircle />
            <p className="course-duration">{data.duration}</p>
          </div>
        </div>
        <p className="course-desc">{data.description}</p>
        <div className="tags-container">
          {data.tagsList.map(each => (
            <p className="tag-name" key={each.id}>
              {each.name}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CourseTimelineCard
