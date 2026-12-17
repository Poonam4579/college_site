import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/footer'
import '../Styles/home.css'
import '../Styles/About.css'
import { academic_students, placements_students, sportsAchievements } from '../Data/achievements'
import heroImg from '../assets/istockphoto-2198907844-612x612.jpg'



const Achieve = () => {
  return (
   <div className='Achievements'>
      <Navbar />
      <h2 className='achivements-heading'>Achievements</h2>
      <img src={heroImg} alt="heroimg"  className='achieve-hero-image'/>

        <section className='rating'>
         
        <div className='box1'>18
        <p className='rating_heading'>Average Classes</p></div>
        <div className='box1'>14:1
        <p className='rating_heading'>Student-Faculty Ratio</p></div>
        <div className='box1'>20+
        <p className='rating_heading'>Programs Delivered</p></div>
        
      </section>

      {/* ACADEMIC AND RESEARCH */}
       <h2 className='academic-achievement-heading'>🌟 Academic & Research Milestones</h2>
      <div className='academic-research'>
        {academic_students.map(function (namm, idy) {
          return (
            <div className='academic-students-container'>
              <img src={namm.student_img} alt="student_img" className='academic-s-img' />
              <h4 className='s-name'>{namm.s_name}</h4>
              <h4 className='course-name'>{namm.course}</h4>
              <h4 className='position'>{namm.score}</h4>
              
            </div>
          )
        })}
      </div>

      {/* PLACEMENT STUDENTS  */}
       <h2 className='academic-achievement-heading'>🌟Placement Students</h2>
      <div className='academic-research'>
        {placements_students.map(function (p_namm, idy) {
          return (
            <div className='academic-students-container'>
              <img src={p_namm.student_img} alt="student_img" className='academic-s-img' />
              <h4 className='s-name'>{p_namm.s_name}</h4>
              <h4 className='course-name'>{p_namm.company_name}</h4>
              <h4 className='position'>{p_namm.package}</h4>
              
            </div>
          )
        })}
      </div>

      {/*SPORTS ACHIEVEMENTS  */}
        <h2 className='academic-achievement-heading'>🌟Sports Achievements</h2>
      <div className='academic-research'>
        {sportsAchievements.map(function (Sports_n, idy) {
          return (
            <div className='academic-students-container'>
              <img src={Sports_n.student_img} alt="student_img" className='academic-s-img' />
              <h4 className='s-name'>{Sports_n.s_name}</h4>
              <h4 className='course-name'>{Sports_n.sports_name}</h4>
              <h4 className='position'>{Sports_n.rank}</h4>
              
            </div>
          )
        })}
      </div>

    
      <Footer />
    </div>
  )
}

export default Achieve