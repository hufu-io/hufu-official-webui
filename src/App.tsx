import {Route, Routes} from "react-router-dom";
import IndexPage from "@/pages/web";
import FaqPage from "@/pages/web/faq";
import NoticePage from "@/pages/web/notice";
import HelpCenterPage from "@/pages/web/helpCenter";
import HelpCenterDetailPage from "@/pages/web/helpCenterDetail";
import NoticeDetailPage from "@/pages/web/detail";
import UserAgreementPage from "@/pages/web/userAgreement";
import SegregatedWitnessPage from "@/pages/web/segregatedWitness";
import IndexPageM from "@/pages/mobile";
import FaqPageM from "@/pages/mobile/faq";
import NoticePageM from "@/pages/mobile/notice";
import NoticeDetailPageM from "@/pages/mobile/detail";
import UserAgreementPageM from "@/pages/mobile/userAgreement";
import SegregatedWitnessPageM from "@/pages/mobile/segregatedWitness";
import HelpCenterPageM from "@/pages/mobile/helpCenter";
import HelpCenterDetailPageM from "@/pages/mobile/helpCenterDetail";
import ResponsiveRedirect from "@/components/ResponsiveRedirect";
import AOS from 'aos';
import 'aos/dist/aos.css';
import {useEffect} from "react";
import {siteConfig} from "@/config/site";
import {useTranslation} from "react-i18next";
import {TFunction} from "i18next";

function App() {
    const { i18n } = useTranslation() as TFunction<any>;
    useEffect(() => {
        AOS.init({
            duration: 1000, // Global animation duration
        });
    }, []);
    useEffect(() => {
        const languageKeys = Object.keys(siteConfig.languagesOption);
        if(!languageKeys.includes(i18n.language)){
            i18n.changeLanguage("en").catch(() => {});
        }
    }, [i18n.language]);
    return (

            <>
                <ResponsiveRedirect/>
                <Routes>
                    <Route element={<IndexPage/>} path="/"/>
                    <Route element={<FaqPage/>} path="/faq"/>
                    <Route element={<NoticePage/>} path="/noticeCenter"/>
                    <Route element={<NoticeDetailPage/>} path="/noticeCenter/details/:id"/>
                    <Route element={<UserAgreementPage/>} path="/noticeCenter/userAgreement"/>
                    <Route element={<SegregatedWitnessPage/>} path="/helpCenter/segregatedWitness"/>
                    <Route element={<HelpCenterPage/>} path="/helpCenter"/>
                    <Route element={<HelpCenterDetailPage/>} path="/helpCenter/details/:id"/>
                    <Route element={<IndexPageM/>} path="/m"/>
                    <Route element={<FaqPageM/>} path="/m/faq"/>
                    <Route element={<NoticePageM/>} path="/m/noticeCenter"/>
                    <Route element={<NoticeDetailPageM/>} path="/m/noticeCenter/details/:id"/>
                    <Route element={<UserAgreementPageM/>} path="/m/noticeCenter/userAgreement"/>
                    <Route element={<SegregatedWitnessPageM/>} path="/m/helpCenter/segregatedWitness"/>
                    <Route element={<HelpCenterPageM/>} path="/m/helpCenter"/>
                    <Route element={<HelpCenterDetailPageM/>} path="/m/helpCenter/details/:id"/>
                </Routes>
            </>

    );
}

export default App;
