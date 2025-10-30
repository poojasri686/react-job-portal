import React from 'react';
import Header from '../components/Header';
import Homecards from '../components/Homecards';
import Joblistings from '../components/Joblistings';
import Viewjobs from '../components/Viewjobs';

const HomePage = () => {
  return (
   <>
   <Header/>
   <Homecards/>
   <Joblistings isHome ={true}/>
   <Viewjobs/>
   </>
  )
}

export default HomePage;