import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/footer'
import { ComputerCourses } from '../Data/courses'
import '../Styles/department,courses.css'
import computerDeptImg from "../assets/images (30).jpg"

const Computers = () => {
  return (
     <div>
      <Navbar />

      {/* the same patten use here as for in the business courses , because all need same */}

       <section className='about-course'>
              <h2 className='heading-of-BM'> Computer applications</h2>
              <p className='introduction-of-BM'>The Department of Computer Science & Applications offers foundational and applied computing courses designed to build strong technical literacy, problem-solving skills, and practical readiness. Learners move from core concepts—such as hardware, operating systems, data representation, and networking—to structured programming, software tools, and safe digital practices.</p>
              <img src={computerDeptImg} alt="business-img" className='business-and-management-img' />
            </section>
      
            <h2 className='heading-for-bachelor'>💻Courses for Computer Students</h2>
            <section className='all-courses-of-business'>
              {ComputerCourses.map(function (course_data, idd) {
                return (
                  <div className='course-container'>
                    <h3 className='course_name'>{course_data.course_name}</h3>
                    <h5 className='course-full-form'>{course_data.full_form}</h5>
                    <p className='for-dispription'>{course_data.description}</p>
                    <button className='read-more-btn'>Read More</button>
                  </div>
                )
              })}
            </section>
      

      <Footer />
    </div>
  )
}

export default Computers