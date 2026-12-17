import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/footer'
import { Medical_courses } from '../Data/courses'
import '../Styles/department,courses.css'
import medicalImg from '../assets/123256832.avif'


const Commerce = () => {
  return (
     <div>
      <Navbar />

      {/* the same patten use here as for in the business courses , because all need same */}

       <section className='about-course'>
              <h2 className='heading-of-BM'>Apt Medical Department</h2>
              <p className='introduction-of-BM'>Medical courses train students to prevent, diagnose, and treat illnesses while promoting overall public health. In India, these programs span clinical medicine, dental care, traditional systems of medicine, nursing, pharmacy, and allied health sciences, combining classroom science with hands-on hospital training. Most degree tracks accept students after Class 12 with Physics, Chemistry, and Biology (PCB), and admission to major clinical degrees takes place through national entrance exams such as NEET-UG.</p>
              <img src={medicalImg} alt="business-img" className='business-and-management-img' />
            </section>
      
            <h2 className='heading-for-bachelor'>🩺Courses Available for Medical Students</h2>
            <section className='all-courses-of-business'>
              {Medical_courses.map(function (course_data, idd) {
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

export default Commerce