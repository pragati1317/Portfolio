import React from 'react'
import { useEffect, useState } from 'react'
import photo from '../Image/Pragati.jpeg';
import rakutenLogo from '../Image/Rakuten_Symphony.png';
import "../index.css";
const Profile = () => {

  
  const [ProfileData, setProfile]=useState(' Pragati Gupta');
  const [Summary , setSummary]=useState('Software Engineer with 2+ years of experience in enterprise software development using Java, Spring Boot, REST APIs, and microservices. Experienced in distributed data-processing systems, database integration, Kafka-based event processing, Apache Spark, and Kubernetes-based deployments. Skilled in production troubleshooting, root-cause analysis, backend performance optimization, and improving system reliability. Hands-on experience with AWS-hosted Kubernetes environments, along with frontend development experience using React.js and Node.js.');

  const ProfileValue=[
    {
        value:' Java Developer'
    },
    {
       value: ' Backend Engineer'
    }
    ,
]

   useEffect(()=>
   { 
      setInterval((ProfileData)=>
      {
         setProfile( ProfileData=' Pragati Gupta' ); 
      },2000)
      
      setInterval((ProfileData)=>
      {
         setProfile( ProfileData=' a Java Developer' );  
      },4000)

       setInterval((ProfileData)=>
      {
        setProfile(ProfileData=' a Backend Engineer')
      },7000)
      //  setProfile(Profile=' Pragati Gupta');
   }, [])

  return (
    <section id="about">
    <div className="container mx-auto flex px-10 py-20 md:flex-row flex-col items-center">
      <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
       <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-black">
            Hi, I'm {ProfileData}
            <br className="hidden lg:inline-block "/> <h4 className="text-green-500 flex items-center justify-center">Software Engineer at Rakuten Symphony</h4>
      </h1> 
      <p className="mb-8 leading-relaxed text-gray-700"> {Summary} </p>
          <div className="flex justify-center">
            <a
              href="#contact"
              className="inline-flex text-white bg-green-500 border-0 py-2 px-6 focus:outline-none hover:bg-green-600 rounded text-lg">
              Work With Me
            </a>
            <a
              href="#projects"
              className="ml-4 inline-flex text-gray-400 bg-gray-800 border-0 py-2 px-6 focus:outline-none hover:bg-gray-700 hover:text-white rounded text-lg">
              See My Past Work
            </a>
          </div> 
          </div>
          <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
          <img
            className="object-cover object-center  border-l-8 border-b-8 border-blue-500  rounded-full"
            alt="hero"
           src={photo}
          />
        </div>
     
    </div>
    </section>
  )
}

export default Profile