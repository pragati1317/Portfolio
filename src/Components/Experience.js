// import React from 'react'
// import rakutenLogo from '../Image/Rakuten_Symphony.png'
// import walkoverLogo from '../Image/walkover_logo.svg'

// const Experience = () => {
//   return (
//     <section id="experience" className="text-gray-800 bg-gray-900 body-font py-20 relative z-0">
//       <div className="container mx-auto px-5 max-w-4xl">
//         <div className="text-center mb-20">
//           <h1 className="sm:text-4xl text-3xl font-medium title-font mb-4 text-white">
//             Professional Experience
//           </h1>
//           <p className="text-base leading-relaxed mx-auto text-gray-100 max-w-2xl">
//             2+ years of specialized experience in backend microservices, distributed systems, and cloud infrastructure
//           </p>
//         </div>  
//         <div className="space-y-8">
//           {/* Rakuten Experience */}
//           <div className="bg-gray-100 rounded-lg p-8 border-l-4 border-green-500 shadow-lg hover:shadow-green-500/20 transition-shadow">
//             <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
//               <div>
//                 <h2 className="text-2xl font-bold text-gray-900 mb-2">
//                   Software Engineer
//                 </h2>
//                 <h3 className="text-lg font-semibold text-green-800 mb-2 flex items-center gap-2">
//                   <img src={rakutenLogo} alt="Rakuten" className="h-20"/>
//                   Rakuten Symphony
//                 </h3>
//               </div>
//               <p className="text-sm text-gray-600 font-semibold px-4 py-2 bg-gray-100 rounded-full">Aug 2024 - Present</p>
//             </div>
//             <p className="text-sm text-gray-600 mb-4">📍 Bangalore, India</p>
//             <ul className="text-gray-700 space-y-3">
//               <li className="flex gap-3">
//                 <span className="text-green-600 flex-shrink-0">▸</span>
//                 <span>Engineered high-throughput REST APIs and distributed data processing services using Java, Spring Boot, and Kafka-integrated workflows, ensuring data integrity and improving system scalability and reliability.</span>
//               </li>
//               <li className="flex gap-3">
//                 <span className="text-green-600 flex-shrink-0">▸</span>
//                 <span>Designed an advanced diagnostics engine within the "Holistic View" platform, systematically isolating schema mapping bugs and architecture bottlenecks across MinIO, YugabyteDB, and NFS tiers.</span>
//               </li>
//               <li className="flex gap-3">
//                 <span className="text-green-600 flex-shrink-0">▸</span>
//                 <span>Optimized product processing execution by 17% by automating distributed background task trackers and cron architectures to schedule variable loops down to 5-minute intervals.</span>
//               </li>
//               <li className="flex gap-3">
//                 <span className="text-green-600 flex-shrink-0">▸</span>
//                 <span>Orchestrated cloud-native microservices by developing custom configuration templates via Helm charts deployed directly onto cluster-wide Kubernetes nodes.</span>
//               </li>
//               <li className="flex gap-3">
//                 <span className="text-green-600 flex-shrink-0">▸</span>
//                 <span>Formulated zero-downtime hotfixes and mitigation parameters within intricate staging platforms to prevent critical data replication lag anomalies.</span>
//               </li>
//               <li className="flex gap-3">
//                 <span className="text-green-600 flex-shrink-0">▸</span>
//                 <span>Contributing to monitoring and data-processing workflows leveraging Kafka-based event streams to detect data ingestion failures and transaction irregularities in real-time processing pipelines.</span>
//               </li>
//             </ul>
//           </div>

//           {/* Walkover Experience */}
//           <div className="bg-gray-100 rounded-lg p-8 border-l-4 border-blue-500 shadow-lg hover:shadow-blue-500/20 transition-shadow">
//             <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
//               <div>
//                 <h2 className="text-2xl font-bold text-gray-900 mb-2">
//                   Software Engineering Intern
//                 </h2>
//                 <h3 className="text-lg font-semibold text-blue-600 mb-2 flex items-center gap-2">
//                   <img src={walkoverLogo} alt="Walkover" className="h-8" />
//                   Walkover Web Solution
//                 </h3>
//               </div>
//               <p className="text-sm text-gray-600 font-semibold px-4 py-2 bg-gray-100 rounded-full">Feb 2024 - June 2024</p>
//             </div>
//             <p className="text-sm text-gray-600 mb-4">📍 Indore, India</p>
//             <ul className="text-gray-700 space-y-3">
//               <li className="flex gap-3">
//                 <span className="text-blue-600 flex-shrink-0">▸</span>
//                 <span>Developed full-stack web modules using React.js and Node.js, resulting in a direct 5% performance optimization in application layout responsiveness and state data updates.</span>
//               </li>
//               <li className="flex gap-3">
//                 <span className="text-blue-600 flex-shrink-0">▸</span>
//                 <span>Hardened database schemas and optimized endpoint routing targets, accelerating overall backend MySQL database execution and performance metrics by 20%.</span>
//               </li>
//               <li className="flex gap-3">
//                 <span className="text-blue-600 flex-shrink-0">▸</span>
//                 <span>Designed end-to-end integration and load-testing scripts using Selenium to validate data routing limits and track framework stability under simulated concurrency.</span>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Experience


import React from 'react'
import rakutenLogo from '../Image/Rakuten_Symphony.png'
import walkoverLogo from '../Image/walkover_logo.svg'

// 1. Define your dynamic data array
const experienceData = [
  {
    id: 1,
    role: "Software Engineer",
    company: "Rakuten Symphony",
    logo: rakutenLogo,
    logoHeightClass: "h-20",
    colorTheme: {
      border: "border-green-500",
      hoverShadow: "hover:shadow-green-500/20",
      textAccent: "text-green-800",
      bullet: "text-green-600"
    },
    duration: "Aug 2024 - Present",
    location: "Bangalore, India",
    points: [
// "Developed and optimized backend services using Java, Spring Boot, REST APIs, and OpenFeign, applying Java 8+ features, OOP principles, Collections, and exception handling to build maintainable backend modules.",
// "Contributed to distributed data-processing pipelines using Apache Spark, improving application scalability, processing efficiency, and reliability.",
// "Designed a diagnostics engine within the Holistic View platform to identify schema-mapping issues and troubleshoot bottlenecks across MinIO, YugabyteDB, and NFS storage layers.",
// "Transitioned production storage from a single-instance to a replicated multi-instance MinIO model, eliminating a Single Point of Failure (SPOF) for background Apache Spark data-processing pipelines.",
// "Optimized Java-based background task scheduling and processing workflows, resolving thread-safety and race-condition edge cases to prevent premature task execution and reduce execution latency by 25%.",
// "Managed microservices deployments using custom Helm charts and Kubernetes, supporting reliable application releases across production environments.",
// "Supported application deployments in AWS-hosted Kubernetes environments by configuring Helm charts and deploying application services.",
// "Investigated production issues, analyzed application logs, implemented hotfixes, and improved error handling to mitigate data replication delays and maintain system reliability.",
// "Contributed to Kafka-based event-processing and monitoring workflows to identify data-ingestion failures,file-system anomalies, and transaction irregularities." 


"Developed and maintained backend services using Java, Spring Boot, REST APIs, and OpenFeign,implementing reusable backend components and service integrations for enterprise applications.",
"Developed a diagnostic engine as part of the Holistic View module to identify schema-mapping issues and troubleshoot bottlenecks in data creation layers and workflows involving MinIO and YugabyteDB.",
"Contributed to distributed Apache Spark processing pipelines handling hundreds of GB of data, working on parallel execution, resource utilization, and memory optimization to improve processing reliability.",
"Transitioned production storage from a single-instance to a replicated multi-instance MinIO architecture, eliminating a Single Point of Failure (SPOF) for background Spark data-processing pipelines.",
"Resolved concurrency and race-condition issues in Java-based background task scheduling by improving executor coordination, timeout handling, and task interruption logic, reducing execution latency by 25%.",
"Contributed to the migration of services from Java 8 to Java 21, resolving dependency and environment compatibility issues, updating Docker images, addressing vulnerabilities, and preparing Helm charts for Kubernetes deployments in AWS-hosted environments.",
"Worked on Kafka-based event-processing and monitoring workflows to identify data-ingestion failures and file-system anomalies, improving production issue detection and troubleshooting.",
"Investigated production issues through application logs and root-cause analysis, implemented hotfixes, and improved error handling to mitigate data-replication delays and maintain system reliability."
  ]
 },
  {
    id: 2,
    role: "Software Engineering Intern",
    company: "Walkover Web Solution",
    logo: walkoverLogo,
    logoHeightClass: "h-8",
    colorTheme: {
      border: "border-blue-500",
      hoverShadow: "hover:shadow-blue-500/20",
      textAccent: "text-blue-600",
      bullet: "text-blue-600"
    },
    duration: "Feb 2024 - June 2024",
    location: "Indore, India",
    points: [
  "Developed full-stack web modules using React.js and Node.js, improving application layout responsiveness and state-update performance by 5%.",
  "Optimized MySQL database schemas and backend API routing, improving database execution performance by 20%.",
  "Designed end-to-end integration and load-testing scripts using Selenium to validate data-routing limits and evaluate application stability under simulated concurrent requests."   ]
  }
]

// 2. Clean, dynamic Experience component
const Experience = () => {
  return (
    <section id="experience" className="text-gray-800 bg-gray-900 body-font py-20 relative z-0">
      <div className="container mx-auto px-5 max-w-4xl">
        
        {/* Header Block */}
        <div className="text-center mb-9">
          <h1 className="sm:text-4xl text-3xl font-medium title-font mb-4 text-white">
            Professional Experience
          </h1>
          <p className="text-base leading-relaxed mx-auto text-gray-100 max-w-2xl">
            2+ years of specialized experience in backend microservices, distributed systems, and cloud infrastructure
          </p>
        </div>  

        {/* Dynamic Experience List */}
        <div className="space-y-8">
          {experienceData.map((exp) => (
            <div 
              key={exp.id} 
              className={`bg-gray-100 rounded-lg p-8 border-l-4 ${exp.colorTheme.border} shadow-lg ${exp.colorTheme.hoverShadow} transition-shadow`}
            >
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {exp.role}
                  </h2>
                  <h3 className={`text-lg font-semibold ${exp.colorTheme.textAccent} mb-2 flex items-center gap-2`}>
                    <img src={exp.logo} alt={exp.company} className={exp.logoHeightClass}/>
                    {exp.company}
                  </h3>
                </div>
                <p className="text-sm text-gray-600 font-semibold px-4 py-2 bg-gray-100 rounded-full">
                  {exp.duration}
                </p>
              </div>

              {/* Location */}
              <p className="text-sm text-gray-600 mb-4">📍 {exp.location}</p>
              
              {/* Dynamic Bullet Points */}
              <ul className="text-gray-700 space-y-3">
                {exp.points.map((point, index) => (
                  <li key={index} className="flex gap-3">
                    <span className={`${exp.colorTheme.bullet} flex-shrink-0`}>▸</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Experience
