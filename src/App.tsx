import {Route, Routes} from "react-router-dom";
import IndexPage from "@/pages/web";
import FaqPage from "@/pages/web/faq";
import IndexPageM from "@/pages/mobile";
import FaqPageM from "@/pages/mobile/faq";
import ResponsiveRedirect from "@/components/ResponsiveRedirect";

function App() {
    return (

            <>
                <ResponsiveRedirect/>
                <Routes>
                    <Route element={<IndexPage/>} path="/"/>
                    <Route element={<FaqPage/>} path="/faq"/>
                    <Route element={<IndexPageM/>} path="/m"/>
                    <Route element={<FaqPageM/>} path="/m/faq"/>
                </Routes>
            </>

    );
}

export default App;
