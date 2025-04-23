import {Route, Routes} from "react-router-dom";
import IndexPage from "@/pages/web";
import FaqPage from "@/pages/web/faq";
import NoticePage from "@/pages/web/notice";
import NoticeDetailPage from "@/pages/web/detail";
import UserAgreementPage from "@/pages/web/userAgreement";
import IndexPageM from "@/pages/mobile";
import FaqPageM from "@/pages/mobile/faq";
import NoticePageM from "@/pages/mobile/notice";
import NoticeDetailPageM from "@/pages/mobile/detail";
import UserAgreementPageM from "@/pages/mobile/userAgreement";
import ResponsiveRedirect from "@/components/ResponsiveRedirect";
import AOS from 'aos';
import 'aos/dist/aos.css';
import {useEffect} from "react";
function App() {
    useEffect(() => {
        AOS.init({
            duration: 1000, // Global animation duration
        });
    }, []);
    return (

            <>
                <ResponsiveRedirect/>
                <Routes>
                    <Route element={<IndexPage/>} path="/"/>
                    <Route element={<FaqPage/>} path="/faq"/>
                    <Route element={<NoticePage/>} path="/noticeCenter"/>
                    <Route element={<NoticeDetailPage/>} path="/noticeCenter/details/:id"/>
                    <Route element={<UserAgreementPage/>} path="/noticeCenter/userAgreement"/>

                    <Route element={<IndexPageM/>} path="/m"/>
                    <Route element={<FaqPageM/>} path="/m/faq"/>
                    <Route element={<NoticePageM/>} path="/m/noticeCenter"/>
                    <Route element={<NoticeDetailPageM/>} path="/m/noticeCenter/details/:id"/>
                    <Route element={<UserAgreementPageM/>} path="/m/noticeCenter/userAgreement"/>

                </Routes>
            </>

    );
}

export default App;
