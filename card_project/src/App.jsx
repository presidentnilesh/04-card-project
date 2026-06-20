import React from 'react'
import {Bookmark} from 'lucide-react'
import Card from './components/Card'
import Users from './components/Users'

const App = () => {

  const arr = [10 , 20 , 30 , 40]
  return (<div className='parent'>
    <Users name={arr[2]} />
    <Users name={arr[3]} />
    <Users name='Nilesh' />
  </div>

    
  )
}

export default App