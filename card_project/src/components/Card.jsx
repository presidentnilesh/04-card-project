import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = () => {
  return (
  <div className='parent'>
      <div className="card">
          <div>
            <div className="top">
            <img src="https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg" alt="" />
            <button>Save <Bookmark size={12}/> </button>
          </div>
          <div className="center">
              <h3>Amazon <span>5 Days ago</span> </h3>
              <h2>Senior UI/UX Designer</h2>
              <div className='tagg'>
                <h4>Part-Time</h4>
                <h4>Senior Level</h4>
              </div>
          </div>
          </div>
            <div className="bottom">
              <div className='details'>
                <h3>$100-$150</h3>
                <p>Mumbai , India</p>
                </div>
              
            <div className="button">
            </div> 
              <button>Apply Now</button>
              </div>
              

      </div>
    </div>
  )
}

export default Card