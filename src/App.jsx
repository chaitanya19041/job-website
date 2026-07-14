//import React from 'react'
import Card from './Components/card'

const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1iQY-eq57eJu8wDzsAvmPcYz2eHFXgxRsgYqR0ojp6A&s",
    company: "Google",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Bangalore, India",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDVooNbmrQduvFXQhUp5e9GUajxnf-ZuEhnIJ0kRLXW8ZZQwnsCTpAUmg&s=10",
    company: "Microsoft",
    datePosted: "5 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$62/hr",
    location: "Hyderabad, India",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlwpap5kCE5plP4ysJ21Uo7CWrtIOuiP45Ab8X5MeB3NqAwyIHgo9pwdw&s=10",
    company: "Apple",
    datePosted: "1 week ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$78/hr",
    location: "Cupertino, USA",
  },
  {
    brandLogo: "https://thumbs.dreamstime.com/b/amazon-logo-white-background-montreal-canada-july-printed-paper-98221126.jpg",
    company: "Amazon",
    datePosted: "3 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$58/hr",
    location: "Seattle, USA",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiHNMmixWP5WGnIt5LWRoqH2EbEqPGXGTguOf3SurjIps3PFGNbZz-JBs&s=10",
    company: "Meta",
    datePosted: "6 days ago",
    post: "React Developer",
    tag1: "Remote",
    tag2: "Mid Level",
    pay: "$70/hr",
    location: "Menlo Park, USA",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYaHC_9YxqnPCCaadcefalsMg2EOkjYOedtUHk1DvhWQ&s=10",
    company: "Netflix",
    datePosted: "4 days ago",
    post: "Full Stack Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Los Gatos, USA",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2XyBXsgjzO8xFXpO1APVVK8aA1HCD4PJTIweNZbwlaaU78cBtAbLekUo&s=10",
    company: "NVIDIA",
    datePosted: "1 day ago",
    post: "AI Engineer",
    tag1: "Internship",
    tag2: "Junior Level",
    pay: "$48/hr",
    location: "Pune, India",
  },
  {
    brandLogo: "https://blog.adobe.com/en/publish/2020/05/28/media_1d87bf78b1ce19defbef0c7858b4df696215a4048.png?width=750&format=png&optimize=medium",
    company: "Adobe",
    datePosted: "2 weeks ago",
    post: "UI/UX Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$52/hr",
    location: "Noida, India",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0Eswk8meQ6uI4YZ0hgXQ6XuerXrqQBHTC1SOOjRYE7VOAHK3-xA8BQxw&s=10",
    company: "Intel",
    datePosted: "3 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$68/hr",
    location: "Chandler, USA",
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ10sQH1AScUWg4_XnRjrFjbI4L3-1sQzd2MTJhGZ2qsQ&s=10",
    company: "IBM",
    datePosted: "5 hours ago",
    post: "DevOps Engineer",
    tag1: "Hybrid",
    tag2: "Mid Level",
    pay: "$60/hr",
    location: "Mumbai, India",
  },
];
  return (
      <div className="card-grid">
        {jobOpenings.map(function(elem,idx){
          return <Card key={idx} brandLogo={elem.brandLogo} company={elem.company} datePosted={elem.datePosted} post={elem.post} tag1 = {elem.tag1} tag2 = {elem.tag2} pay={elem.pay} location={elem.location} />
        })}
      </div>
  )
}

export default App
