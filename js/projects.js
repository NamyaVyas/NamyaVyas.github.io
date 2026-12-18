// Project directory. Projects with supplied images are listed first.
// Add an image path only when a matching file exists in assets/images.
window.portfolioProjects = [
  {title:"Energy Theft Detection",category:"AI / Deep Learning",description:"A PDEU minor project: an ANN-based prototype for detecting energy theft, with an alert indication using an LED and deployment on Raspberry Pi 4.",stack:"ANN · Raspberry Pi 4",url:"https://github.com/NamyaVyas/Energy-Theft-Detection",image:"assets/images/Energy-Theft.jpg"},
  {title:"Brain Tumor Classification",category:"Machine Learning",description:"A repository focused on brain-tumor classification. Visit the repository for the model, dataset details and implementation.",stack:"Deep Learning",url:"https://github.com/NamyaVyas/Brain-Tumor-Classification",image:"assets/images/Brain Tumor Classification Workflow.png"},
  {title:"Earth Observation",category:"Geospatial / Data",description:"An earth-observation project repository. Explore the source for the datasets, processing workflow and outputs.",stack:"Earth Observation",url:"https://github.com/NamyaVyas/earth-observation",image:"assets/images/earth-observation.png"},
  {title:"AI-based Book Recommendation System",category:"AI / Recommendation",description:"A recommendation-system project exploring ways to suggest books using data-driven methods.",stack:"Recommendation Systems",url:"https://github.com/NamyaVyas/AI-based-Book-recommendation-System",image:"assets/images/AI-Powered Book Recommendations.png"},
  {title:"MIT University Capstone Project: Malaria detection in red blood cells using Deep learning",category:"MIT University Capstone",description:"Engineered a malaria detection system using CNNs and transfer learning. Evaluated custom models, VGG16, and EfficientNetB0 on augmented datasets. Selected EfficientNetB0 for deployment, achieving 98% accuracy and optimal real-world robustness within a practical 48.6 MB footprint.",stack:"CNN · Transfer Learning · EfficientNetB0",url:"https://www.linkedin.com/in/namya-vyas/details/projects/edit/forms/1044574351/",titleUrl:"https://www.linkedin.com/in/namya-vyas/details/projects/edit/forms/1044574351/",image:"assets/images/Capstone-MIT.png"},
  {title:"Reaction-Time Measurement Game using STM32F412ZG",category:"Embedded Systems",description:"Measures human visual reaction time in milliseconds using a randomized LED stimulus, interrupt-driven timestamping, and multiplexed 7-segment displays. Completed as part of master's coursework at IIT Jodhpur.",stack:"STM32F412ZG · Interrupts · 7-Segment Display",url:"https://github.com/NamyaVyas/EEL7150-Embedded-Systems-Mini-Project",image:"assets/images/Reaction-Time-STM32.jpg"},
  // Projects without supplied images remain below the image-backed projects.
  {title:"LLM-Based Code Generation on Energy Dataset",category:"LLM / Applied AI",description:"An exploration of LLM-based code generation in the context of an energy dataset.",stack:"LLMs · Energy Data",url:"https://github.com/NamyaVyas/LLM-Based-Code-Generation-on-Energy-Dataset"},
  {title:"Genetic Algorithm",category:"Algorithms",description:"An implementation and exploration of genetic algorithms.",stack:"Genetic Algorithms",url:"https://github.com/NamyaVyas/Genetic-Algorithm"},
  {title:"Cisco Image Processing",category:"Image Processing",description:"Image-processing work associated with the Cisco ThingQbator learning programme.",stack:"Image Processing",url:"https://github.com/NamyaVyas/cisco-image-processing"},
  {title:"Object Detection",category:"Computer Vision",description:"Object-detection implementation and experiments. See the repository for model and dataset specifics.",stack:"Computer Vision",url:"https://github.com/NamyaVyas/Object-detection-code"}
];

// Paste recommendations here when ready. Each item becomes one carousel slide.
// Required: name, role (job title / organisation), and text.
// Optional: url (LinkedIn profile or source link).
window.portfolioRecommendations = [
  { name: `Jainam Shah`, role: `Sr. Embedded Software Engineer`, date: `July 16, 2024`, context: `Managed Namya directly`, url: `https://www.linkedin.com/in/jainam-shah-935b83152/`, text: `Hello!
I am delighted to recommend Namya for any future opportunities she may pursue. During her internship at Glide, Namya consistently demonstrated a remarkable level of dedication, creativity, and professionalism.

One of the standout projects that Namya worked on involved AI/ML data processing on IOT device. In addition to her technical skills, Namya is an excellent communicator and a proactive team player.

In fact, She can be a valuable asset to any organization.

Sincerely,
Jainam Shah
Senior Embedded Software Engineer
Glide Technology` },
  { name: `Charulkumar Chodvadiya`, role: `AI Engineer @Radin Health | MLOps & LLMOps | Ex-Research: IIT Bombay & IITH | M.Tech AI (Gold Medalist)`, date: `April 24, 2024`, context: `Worked with Namya on the same team`, url: `https://www.linkedin.com/in/charulp2499/`, text: `It's my pleasure to wholeheartedly recommend Namya for her exceptional leadership and dedication. I had the privilege of collaborating with Namya on the establishment of the IEEE CIS student chapter at our university, where she played an instrumental role from inception to fruition. As the inaugural General Secretary of the chapter committee, Namya demonstrated unparalleled commitment and vision, ensuring its successful launch and ongoing operation. Her innate ability to lead, coupled with her unwavering support during crucial junctures, makes her an invaluable asset to any team or organization. Namya's passion for excellence and her tireless work ethic truly set her apart as a fantastic leader. I have no doubt that she will continue to make significant contributions wherever her journey takes her.` },
  { name: `Hemaraj Dhakal`, role: `Team Lead & Solutions Architect | Data & Analytics | ETL, BI, AI, Python`, date: `April 9, 2023`, context: `Managed Namya directly`, url: `https://www.linkedin.com/in/hemaraj-dhakal-155b1b1a7/`, text: `I am writing to recommend Namya for her outstanding work as a deep learning intern on our team. As her team lead, i can confidently say that she made a significant contribution to our project.
Namya has a strong foundation in deep learning and was able to quickly grasp new concepts and techniques. Moreover, Namya was always willing to go the extra mile to ensure that our project was completed successfully.
Namya worked on a drowsiness detection project where she mainly did the data preprocessing and creating deep fakes using GANs and also worked on transformer.
Overall, I highly recommend Namya for any future roles in the field of Artificial intelligence and deep learning. She possesses the skills, drive, and work ethic necessary to succeed in this challenging and ever evolving field.` },
  { name: `Nidhi Zala`, role: `Software Engineer 2 @Microsoft | Ex - CloudOps/SRE @IBM | ICT’23 @PDEU`, date: `April 8, 2023`, context: `Managed Namya directly`, url: `https://www.linkedin.com/in/nidhi-zala-2307/`, text: `Namya is an expert in her field and deeply understands industry trends and best practices. I had the pleasure of working with Namya at the IEEE Student Chapter PDEU and was continually impressed by her exceptional work ethic and dedication to the role.
One of Namya's greatest strengths is its ability to collaborate with others. I have no doubt that she will continue to excel in her future endeavors, and I highly recommend her for any professional opportunities she may pursue.` },
  { name: `Jay Gohil`, role: `CTO @Shuffle`, date: `April 8, 2023`, context: `Managed Namya directly`, url: `https://www.linkedin.com/in/jay--gohil/`, text: `Namya followed her role diligently and has a curious approach to her work. As a part of cybersecurity department, she learnt and helped the GDSC community to advance in cybersecurity fundamentals.` }
];

window.portfolioCertificates = [
  {name:"Google Cloud Skill Badges",issuer:"Google · 11 badges across 4 tracks",url:"https://www.skills.google/public_profiles/f9afd346-7b48-4151-a76f-731b490f7d19"},
  {name:"Fundamentals of Accelerated Data Science with RAPIDS",issuer:"NVIDIA · Jun 2022",url:"https://learn.nvidia.com/certificates?id=m1GuQrz4Rlyfmaa4k-8-BQ#"},
  {name:"Fundamentals of Deep Learning",issuer:"NVIDIA · Jun 2022",url:"https://learn.nvidia.com/certificates?id=_kBI17MwRKG8c6vNjbkbPw"},
  {name:"Machine Learning & Image Processing",issuer:"Cisco ThingQbator · Jun 2022",url:"https://drive.google.com/file/d/1z__1IsXc1QLnriFr5PeIUl5Q0-1WuVz7/view"},
  {name:"Geoprocessing Using Python",issuer:"IIRS / ISRO · Feb 2022",url:"https://drive.google.com/file/d/1gfUXhAfOXTc0gOOLe3A-1NT0NebndZQN/view"},
  {name:"Python for Data Science",issuer:"NPTEL · IIT Madras · Sep 2021",url:"https://drive.google.com/file/d/1PUMMRcxjy6R0B9kguFIJjRduNf2OpXBN/view"},
  {name:"French Speaking Diploma — A1",issuer:"Alliance Française · Mar 2017",url:"https://drive.google.com/file/d/1CnTSfAkjZkeH4JXk2EU1agV_dpwZe4Cr/view"},
  {name:"French Speaking Diploma — A2",issuer:"Alliance Française · Mar 2017",url:"https://drive.google.com/file/d/1LhUN-pa3IIVTlvEnpCuSvr-_YJnZsMeu/view"}
];
