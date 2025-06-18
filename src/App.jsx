import './App.css'
import Sidebar from './components/Sidebar'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import Homepage from './pages/Homepage'
import Overall from './pages/Overall'
import Stats from "./pages/Stats.jsx";
import Series from "./pages/Series.jsx";
import Playoff from "./pages/Playoff.jsx";
import Teams from "./pages/Teams.jsx";
import Players from "./pages/Players.jsx";
import {ErrorPage} from "./pages/ErrorPage.jsx";

const router = createBrowserRouter([
    {
        path: '/',
        errorElement: <ErrorPage/>,
        children: [
            {
                path: '/',
                element:
                    <Sidebar>
                        <Homepage/>
                    </Sidebar>
            },
            {
                path: '/overall',
                element:
                    <Sidebar>
                        <Overall/>
                    </Sidebar>
            },
            {
                path: '/stats',
                element:
                    <Sidebar>
                        <Stats/>
                    </Sidebar>
            },
            {
                path: '/series',
                element:
                    <Sidebar>
                        <Series/>
                    </Sidebar>
            },
            {
                path: '/playoff',
                element:
                    <Sidebar>
                        <Playoff/>
                    </Sidebar>
            },
            {
                path: '/teams',
                element:
                    <Sidebar>
                        <Teams/>
                    </Sidebar>
            },
            {
                path: '/players',
                element:
                    <Sidebar>
                        <Players/>
                    </Sidebar>
            }
        ]
    }]
)

function App() {
    return (
        <RouterProvider router={router}>
        </RouterProvider>
    )
}

export default App
