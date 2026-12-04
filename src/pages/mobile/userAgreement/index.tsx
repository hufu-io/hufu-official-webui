import {useEffect} from "react";
import {useNavigate} from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function UserAgreement() {
    const { i18n } = useTranslation();
    const navigatea = useNavigate()
    const isZH = ["zh-CN","zh", "zh-HK", "zh-SG"].includes(
        i18n.language
    )
    const goPage = () => {
        navigatea(
            `/m/noticeCenter/details/${isZH ? 111 : 112}`,
        );
    };
    useEffect(() => {
        goPage();
    }, []);

    return (
        <>
        </>
    )
}
