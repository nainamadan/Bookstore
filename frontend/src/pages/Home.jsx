import React from 'react'
import Hero from '../components/Home/Hero'
import Recentlyadded from '../components/Home/Recentlyadded'

const Home = (props) => {
  return (
    <div className='bg-zinc-900 text-white px-10 py-8'>
      <Hero />
      <Recentlyadded />
    </div>
  )
}

export default Home
// npm i react-router-dom=>used jaise jb navbar se ek page se dusre page k link p click krte h toh bina page load hue vo link change hoje isliye isko use krte h 
// axios=>library through whichh we ca hit our apis
// redux state manage krta h puri api ki
// reacticons