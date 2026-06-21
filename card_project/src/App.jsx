import React from 'react'
import {Bookmark} from 'lucide-react'
import Card from './components/Card'

const App = () => {

const jobs = [
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2sSeQqjaUTuZ3gRgkKjidpaipF_l6s72lBw&s",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Senior UI/UX Designer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    salary: "$120/hr",
    location: "Mumbai, India"
  },

  {
    brandLogo: "https://cdn-icons-png.flaticon.com/512/0/747.png",
    companyName: "Apple",
    datePosted: "3 days ago",
    post: "Frontend Developer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    salary: "$90/hr",
    location: "Mumbai, India"
  },

  {
    brandLogo: "https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png",
    companyName: "Meta",
    datePosted: "7 days ago",
    post: "React Native Developer",
    tag1: "Part-Time",
    tag2: "Mid Level",
    salary: "$85/hr",
    location: "Delhi, India"
  },

  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
    companyName: "Amazon",
    datePosted: "5 days ago",
    post: "Product Designer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    salary: "$110/hr",
    location: "Bangalore, India"
  },

  {
    brandLogo: "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/15844974/netflixlogo.0.0.1466448626.png?quality=90&strip=all&crop=1.2535702951444%2C0%2C97.492859409711%2C100&w=2400",
    companyName: "Netflix",
    datePosted: "2 days ago",
    post: "Backend Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    salary: "$140/hr",
    location: "Chandigarh, India"
  },

  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/3840px-Microsoft_logo.svg.png",
    companyName: "Microsoft",
    datePosted: "6 days ago",
    post: "Software Engineer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    salary: "$75/hr",
    location: "Mumbai, India"
  },

  {
    brandLogo: "https://www.logo.wine/a/logo/Tesla%2C_Inc./Tesla%2C_Inc.-Logomark-Black-Logo.wine.svg",
    companyName: "Tesla",
    datePosted: "4 days ago",
    post: "AI Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    salary: "$160/hr",
    location: "California, USA"
  },

  {
    brandLogo: "https://blog.logomaster.ai/hs-fs/hubfs/adobe-logo-1.jpg?width=662&height=441&name=adobe-logo-1.jpg",
    companyName: "Adobe",
    datePosted: "8 days ago",
    post: "UI Engineer",
    tag1: "Part-Time",
    tag2: "Junior Level",
    salary: "$65/hr",
    location: "Mumbai, India"
  },

  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO_m6Dpl9sQFuJs5vEgO1xy-aU7kioggW1Fw&s",
    companyName: "Spotify",
    datePosted: "1 day ago",
    post: "UX Researcher",
    tag1: "Full-Time",
    tag2: "Mid Level",
    salary: "$95/hr",
    location: "Delhi, India"
  },

  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJPgPCQ5o_XNfriYRAbp1UKCW8opXlkJZNqQ&s",
    companyName: "Airbnb",
    datePosted: "9 days ago",
    post: "Mobile App Developer",
    tag1: "Part-Time",
    tag2: "Senior Level",
    salary: "$130/hr",
    location: "Pune, India"
  }
];
  return (
    <div className='parent'>
      {jobs.map(function(elem , idx){
        return <div key={idx}>
        <Card company={elem.companyName} post={elem.post} logo={elem.brandLogo} tag1={elem.tag1} tag2={elem.tag2} salary={elem.salary} location={elem.location} date={elem.datePosted}/>
        </div>
      })}
    </div>
)}
export default App
