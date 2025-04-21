import DefaultLayout from "@/layouts/default";
import {Accordion, AccordionItem, Card, CardBody} from "@heroui/react";
import {useEffect, useState} from "react";
import api from "@/api";
import {useTranslation} from "react-i18next";
import {useParams} from "react-router-dom";

export default function NoticeDetailPage() {
    const {i18n} = useTranslation();
    const {id} = useParams();
    console.log('id', id)
    const [noticeInfo, setNoticeInfo] = useState<any>({});
    useEffect(() => {
        const initData = async () => {
            const responseData = await api.getNoticeDetail({id: id})
            console.log(responseData)
            if (Number(responseData.code) === 200) {
                setNoticeInfo(responseData.data)
            }
        }
        void initData()
    }, [id])
    return (
        <DefaultLayout>
            <div className='flex flex-col py-[60px] px-[152px]'>
                <div>
                    <h1>{noticeInfo.title}</h1>
                </div>
            </div>
        </DefaultLayout>
    )
}
