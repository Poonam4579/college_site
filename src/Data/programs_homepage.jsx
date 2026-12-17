import image0 from '../assets/images.jpg'
import image1 from '../assets/images (1).jpg'
import image2 from '../assets/images (2).jpg'
import image3 from '../assets/images (4).jpg'
import image4 from '../assets/images (3).jpg'
import image5 from '../assets/images (5).jpg'

// image for news work
import addmission from '../assets/admission open(6).jpg'
import culture from '../assets/cultural  fest (6).jpg'
import codingCOM from '../assets/coding_competition (6).jpg'
import Ai from '../assets/AiWorkshop(6).jpg'
import sports from '../assets/sports(6).jpg'
import seminar from '../assets/national_seminar(6).jpg'

export const departments = [
  {
    img: image0,
    department_name: "Arts"
  },
  {
    img: image1,
    department_name: "Business"
  },
  {
    img: image2,
    department_name: "Computer Science"
  },
  {
    img: image3,
    department_name: "Commerce"
  },
  {
    img: image4,
    department_name: "Science"
  },
  {
    img: image5,
    department_name: "Mathematics"
  }
];


// NEWS AND EVENTS


export const latestNews = [
  {
    title: "Admissions Open for the 2026-27 Academic Session",
    date: "05 September 2026",
    paragraph:
      "Applications are now open for undergraduate and postgraduate programs for the 2026-27 academic session. Interested students can visit the admission section for eligibility requirements, important dates, and application details.",
    news_img: addmission
  },
  {
    title: "Annual Cultural Fest 2026",
    date: "18 September 2026",
    paragraph:
      "The college is organizing its annual cultural fest with music, dance, drama, art competitions, and several fun activities. Students from all departments are invited to participate and showcase their talents.",
    news_img: culture
  },
  {
    title: "Inter-College Coding Competition",
    date: "25 September 2026",
    paragraph:
      "The Department of Computer Science is hosting an inter-college coding competition where students will compete in programming and problem-solving challenges. Registration is open for interested participants.",
    news_img: codingCOM 
  },
  {
    title: "Workshop on Artificial Intelligence",
    date: "02 October 2026",
    paragraph:
      "A hands-on workshop on Artificial Intelligence and its applications will be conducted by industry professionals. Students will learn about modern AI tools, applications, and career opportunities.",
    news_img: Ai
  },
  {
    title: "College Sports Meet 2026",
    date: "10 October 2026",
    paragraph:
      "The annual sports meet will include athletics, cricket, volleyball, basketball, badminton, and several indoor games. Students can register through their respective department coordinators.",
    news_img: sports
  },
  {
    title: "National Seminar on Emerging Technologies",
    date: "22 October 2026",
    paragraph:
      "The college will host a national seminar focusing on emerging technologies and their impact on education, business, and society. Faculty members, students, and industry experts will participate in the event.",
    news_img: seminar
  }
];
