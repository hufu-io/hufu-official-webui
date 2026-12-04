import DefaultLayout from "@/layouts/default";
import {useEffect, useState} from "react";
import api from "@/api";
import {useParams} from "react-router-dom";
import dayjs from 'dayjs';

export default function HelpCenterDetailPage() {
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
            <div className='flex flex-col py-[24px] px-[16px] '>
                <h1 className='font-bold text-[28px] text-black'>{noticeInfo.title}</h1>
                {noticeInfo.first_sort == 2 ? null :  <p className='text-[14px] text-[#a1a5b8] mt-[12px]'>
                    {noticeInfo.released_at
                        ? dayjs(noticeInfo.released_at).format('YYYY-MM-DD HH:mm:ss')
                        : ''}
                </p>}
                <div
                    className='text-justify mt-[18px] text-[16px] text-[#3d5066] leading-[36px]'
                    dangerouslySetInnerHTML={{__html: noticeInfo.content}}
                ></div>
            </div>
        </DefaultLayout>
    )
}
