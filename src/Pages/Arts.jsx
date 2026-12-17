import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/footer'
import { ArtsCourses } from '../Data/courses'
import '../Styles/department,courses.css'
import artsImg from "../assets/images (29).jpg"

const Arts = () => {
  return (
    <div>
      <Navbar />

      {/* the same patten use here as for in the business courses , because all need same */}

       <section className='about-course'>
              <h2 className='heading-of-BM'>Department of Arts</h2>
              <p className='introduction-of-BM'>The Department of Arts builds strong thinking, clear writing, and a deep understanding of human culture, history, and society. Through interactive lectures, group discussions, and community projects, students learn to examine real-world issues from multiple viewpoints and express their ideas with confidence. Our programs prepare graduates for diverse paths including civil services, teaching, journalism, social work, law, and higher studies.</p>
              <img src={artsImg} alt="business-img" className='business-and-management-img' />
            </section>
      
            <h2 className='heading-for-bachelor'>📚Courses for Arts Students</h2>
            <section className='all-courses-of-business'>
              {ArtsCourses.map(function (course_data, idd) {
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

export default Arts