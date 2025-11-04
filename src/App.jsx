import React from 'react'
import course from './data/courses';
import Cafe from './components/Cafe';

const App = () => {
  return (
    <>
      <div className="container">
      
        <h2>Cafe</h2>
        <br />
        <div className="row">
          {course.map((ohm) => (
            <div className="col-md-3 m-10 " key={ohm.id}>
              <Cafe img={ohm.img} title={ohm.title} op={ohm.op} />
            </div>
          ))}
        </div>
        </div>
          
    </>
  )
}
export default App