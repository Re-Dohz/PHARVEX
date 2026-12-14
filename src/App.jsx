import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/header";
import Footer from "./components/footer";

import Signup from "./components/signup";
import Login from "./components/login";
import About from "./components/about";
import Contact from "./components/contact";
import Services from "./components/services";
import LandingPage from "./components/landingPage";
import FindFacility from "./pages/Find-a-Facility";
import BookAppointment from "./pages/Book-Appointment";
import SetUpReminders from "./pages/Set-Up-Reminders";
import { AuthProvider, RequireAuth } from "./auth/AuthContext";

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <div className="flex flex-col min-h-screen">
                    <Header />

                    <main className="flex-1 p-6 flex-grow">
                        <Routes>
                            <Route path="/signup" element={<Signup />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/" element={<LandingPage />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/services" element={<Services />} />
                            <Route path="/find-a-facility" element={<RequireAuth><FindFacility /></RequireAuth>} />
                            <Route path="/book-appointment" element={<RequireAuth><BookAppointment /></RequireAuth>} />
                            <Route path="/set-up-reminders" element={<RequireAuth><SetUpReminders /></RequireAuth>} />
                        </Routes>
                    </main>

                    <Footer />
                </div>
            </AuthProvider>
        </BrowserRouter>
    );
}