
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Blog from './pages/Blogs'
import BlogDetail from './pages/BlogDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import CreateProject from './pages/CreateProject'
import EditProject from './pages/EditProject'
import CreateBlogpost from './pages/CreateBlogpost'
import EditBlogpost from './pages/EditBlogpost'

// 404-pagina
function NotFound() {
  return (
    <div>
      <h1>Pagina niet gevonden (404)</h1>
      <p>Oeps! Deze pagina bestaat niet. :( Probeer terug te gaan naar de homepagina.</p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/projects/create" element={<CreateProject />} />
          <Route path="/projects/:id/edit" element={<EditProject />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/create" element={<CreateBlogpost />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/blog/:id/edit" element={<EditBlogpost />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
