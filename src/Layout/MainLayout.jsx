import { Outlet } from "react-router-dom";

import Navbar from "../Components/Navbar/Navbar";

function MainLayout() {
    return (
        <div className="App">

            <Navbar />

            <main>
                <Outlet />
            </main>

        </div>
    );
}

export default MainLayout;