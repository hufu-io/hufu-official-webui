import {Route, Routes} from "react-router-dom";
import IndexPage from "@/pages/web";
import FaqPage from "@/pages/web/faq";
import NoticePage from "@/pages/web/notice";
import IndexPageM from "@/pages/mobile";
import FaqPageM from "@/pages/mobile/faq";
import ResponsiveRedirect from "@/components/ResponsiveRedirect";
import NoticeDetailPage from "@/pages/web/detail";

function App() {
    return (

            <>
                <ResponsiveRedirect/>
                <Routes>
                    <Route element={<IndexPage/>} path="/"/>
                    <Route element={<FaqPage/>} path="/faq"/>
                    <Route element={<NoticePage/>} path="/noticeCenter"/>
                    <Route element={<NoticeDetailPage/>} path="/noticeCenter/details/:id"/>

                    <Route element={<IndexPageM/>} path="/m"/>
                    <Route element={<FaqPageM/>} path="/m/faq"/>
                </Routes>
            </>

    );
}

export default App;
