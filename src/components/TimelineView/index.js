import {Chrono} from 'react-chrono'
import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'
import './index.css'

const TimelineView = props => {
  const {timelineItemsList} = props
  const getItem = each => {
    if (each.categoryId === 'COURSE') {
      return <CourseTimelineCard data={each} />
    }
    return <ProjectTimelineCard data={each} />
  }

  return (
    <div className="bg-container">
      <h1 className="main-heading">
        MY JOURNEY OF <br />
        <span className="ccbp-span">CCBP 4.0</span>
      </h1>
      <Chrono
        theme={{
          secondary: 'white',
        }}
        mode="VERTICAL_ALTERNATING"
        items={timelineItemsList}
      >
        {timelineItemsList.map(each => getItem(each))}
      </Chrono>
    </div>
  )
}

export default TimelineView
