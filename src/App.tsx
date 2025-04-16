import {Route, Routes} from "react-router-dom";
import IndexPage from "@/pages/web";
import FaqPage from "@/pages/web/faq";
import IndexPageM from "@/pages/mobile";
import ResponsiveRedirect from "@/components/ResponsiveRedirect";

function App() {
    return (

            <>
                <ResponsiveRedirect/>
                <Routes>
                    <Route element={<IndexPage/>} path="/"/>
                    <Route element={<FaqPage/>} path="/faq"/>
                    <Route element={<IndexPageM/>} path="/m"/>
                </Routes>
            </>

    );
}

export default App;
