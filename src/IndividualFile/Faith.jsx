import React from 'react'
import NavBar from '../assets/Components/NavBar'
import Home from '../assets/Pages/Home'

export default function Faith() {
  return (
    <div>
      <NavBar tag={"FP"} />
      <Home name={"Faith Patrick"} googlelink={"faithpatrick4life@gmail.com"} walink={"https://wa.me/+2348081465235"} linkedinlink={"linkedin.com/in/opara-paul-04b98b2a1"}
      img={"./public/faith/faithimg.png"} shortbio={"I am a data analyst with practical experience in Excel, Power BI. I enjoy transforming raw date into clean, meaningful insights and building dashboards that helps guild business decisions, my work focuses on analysis, visualizations, reporting, and automating tasks for efficiency, I am continuously improving my skills, and expanding my knowledge in data analystics"}
      about={"Data Analyst with a proven track record of leveraging SQL, Excel, and Power BI to deliver actionable business insights and drive operational improvements. Expertise in data cleaning, visualization, and statistical analysis within fast-paced, data-driven environments."}  />
    </div>
  )
}
