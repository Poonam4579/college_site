import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/footer'
import { Business_Management_courses } from '../Data/courses'
import '../Styles/department,courses.css'
import herobusiness from '../assets/images (28).jpg'

const Business_Management = () => {
  return (
    <div>
      <Navbar />
      <section className='about-course'>
        <h2 className='heading-of-BM'>Business and Management</h2>
        <p className='introduction-of-BM'>Business and management courses provide a comprehensive foundation in organizational leadership, strategic planning, and operational execution. These programs bridge theory and practice—equipping learners with essential skills in finance, marketing, human resources, and supply chain management to navigate complex global markets and drive sustainable growth.</p>
        <img src={herobusiness} alt="business-img" className='business-and-management-img' />
      </section>

      <h2 className='heading-for-bachelor'>📝Courses Available for Bachelor's Students</h2>
      <section className='all-courses-of-business'>
        {Business_Management_courses.map(function (course_data, idd) {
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

export default Business_Management