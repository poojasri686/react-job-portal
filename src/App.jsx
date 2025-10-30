import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import HomePage from './pages/HomePage';
import MainLayout from "./layouts/MainLayout";
import Jobspage from "./pages/Jobspage";
import NotFoundPage from "./pages/Notfoundpage";
import Jobpage, { jobLoader } from "./pages/Jobpage";
import Addjob from "./pages/Addjob";
import EditJob from "./pages/EditJob";


const App = () => {

//Add job
  const addJob = async(newJob) => {
    const res = await fetch('/api/jobs',{
      method:'POST',
      headers:{
        'Content-type':'application/json',
      },
      body: JSON.stringify(newJob),
    });
    return;
  };

  // Delete Job
  const deleteJob = async (id) => {
    const res = await fetch(`/api/jobs/${id}`,{
      method:'DELETE',
    });
  }

  //Update Job 
  const updateJob = async(job) => {
    const res = await fetch(`/api/jobs/${job.id}`,{
      method:'PUT',
      headers:{
        'Content-type':'application/json',
      },
      body: JSON.stringify(job),
    });
    return;
  };

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/jobs" element={<Jobspage />} />
        <Route path="/edit-job/:id"
          element={<EditJob updateJobSubmit={updateJob}/>}
          loader={jobLoader}
        />
        <Route path="/jobs/:id"
          element={<Jobpage deleteJob={deleteJob} />}
          loader={jobLoader}
        />
        <Route path="/add-job" element={<Addjob addJobSubmit={addJob} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    )
  );
  return <RouterProvider router={router} />;
};

export default App;