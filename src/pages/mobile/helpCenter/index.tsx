import DefaultLayout from "@/layouts/default";
import {Card, CardBody} from "@heroui/react";
import {useEffect, useState} from "react";
import api from "@/api";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";

export default function HelpCenterPage() {
    const {i18n} = useTranslation();
    const [noticeList, setNoticeList] = useState<any[]>([]);
    useEffect(() => {
        const initData = async () => {
            const data = await api.getNoticeList({
                first_sort: 3,
                lang: ["zh-CN", "zh-HK", "zh", "zh-SG"].includes(i18n.language) ? 1 : 2,
                status: 1,
                size: 15,
                page: 1
            })
            console.log(data)
            setNoticeList(data.list)
        }
        void initData()
    }, [])
    return (
        <DefaultLayout>
            <div className='flex flex-col items-center py-[24px] px-[12px]'>
                <div className='w-full'>
                    {noticeList.map(item => {
                        return <Card className='mt-[24px]' key={item.id}>
                            <CardBody>
                                <Link
                                    className="flex justify-start items-center gap-1"
                                    color="foreground"
                                    href={`/m/helpCenter/details/${item.id}`}
                                >
                                    {item.title}
                                </Link>
                            </CardBody>
                        </Card>

                    })}
                </div>
            </div>
        </DefaultLayout>
    )
}
