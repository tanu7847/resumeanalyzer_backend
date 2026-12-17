
import {
    BrowserRouter,
    Route,
    Routes,
    Navigate
} from "react-router-dom";

import GuestLayout from "./layouts/GuestLayout";
import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

import AdminResumes from "./pages/admin/AdminResumes";

import Home from "./pages/guest/Home";
import About from "./pages/guest/About";
import Login from "./pages/guest/Login";
import Register from "./pages/guest/Register";

import UHome from "./pages/user/UHome";
import ResumeUpload from "./pages/user/ResumeUpload";
import AllJobs from "./pages/user/AllJobs";
import MatchingJobs from "./pages/user/MatchingJobs";

import Dashboard from "./pages/admin/Dashboard";
import ManageJob from "./pages/admin/Managejob";
import Managejobseeker from "./pages/admin/Managejobseeker";

function App() {

    return (
        <BrowserRouter>

            <Routes>

                {/* Guest Routes */}

                <Route path="/" element={<GuestLayout />}>
                    <Route index element={<Home />} />
                    <Route path="about" element={<About />} />
                    <Route path="log" element={<Login />} />
                    <Route path="reg" element={<Register />} />
                </Route>

                {/* User Routes */}

                <Route path="/user" element={<UserLayout />}>

                    <Route
                        index
                        element={<Navigate to="uhome" replace />}
                    />

                    <Route path="uhome" element={<UHome />} />
                    <Route path="resumeup" element={<ResumeUpload />} />
                    <Route path="alljob" element={<AllJobs />} />
                    <Route path="mjob" element={<MatchingJobs />} />

                </Route>

                {/* Admin Routes */}

                <Route path="/admin" element={<AdminLayout />}>

                    <Route
                        index
                        element={<Navigate to="dashboard" replace />}
                    />

                    <Route path="dashboard" element={<Dashboard />} />

                    <Route path="managejob" element={<ManageJob />} />

                    <Route path="managejobs" element={<Managejobseeker />} />

                    <Route path="manageresumes" element={<AdminResumes />} />

                </Route>

            </Routes>

        </BrowserRouter>
    );
}

export default App;
