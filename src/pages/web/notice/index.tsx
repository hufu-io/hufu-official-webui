import DefaultLayout from "@/layouts/default";
import {Accordion, AccordionItem, Card, CardBody} from "@heroui/react";
import {useEffect, useState} from "react";
import api from "@/api";
import {useTranslation} from "react-i18next";
import {Link} from "@heroui/link";

export default function NoticePage() {
    const {i18n} = useTranslation();
    const [noticeList, setNoticeList] = useState<any[]>([]);
    useEffect(() => {
        const initData = async () => {
            const data = await api.getNoticeList({
                first_sort: 1,
                lang: ["zh-CN", "zh-HK", "zh"].includes(i18n.language) ? 1 : 2,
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
            <div className='flex flex-col items-center py-[60px]'>
                <div className='w-[800px]'>
                    {noticeList.map(item => {
                        return <Card className='mt-[24px]' key={item.id}>
                            <CardBody>
                                <Link
                                    className="flex justify-start items-center gap-1"
                                    color="foreground"
                                    href={`/noticeCenter/details/${item.id}`}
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
