import DefaultLayout from "@/layouts/default";
import {useTranslation} from "react-i18next";
import icon_ios from "@/assets/icon_ios.svg";
import icon_andriod from "@/assets/icon_andriod.svg";
import icon_chrome from "@/assets/icon_chrome.svg";
import icon_download from "@/assets/icon_download.svg";
import bg_phone from "@/assets/bg_phone.webp";
import info_img_1 from "@/assets/info_img_1.webp";
import info_img_2 from "@/assets/info_img_2.webp";
import info_img_3 from "@/assets/info_img_3.webp";
import ecology_img from "@/assets/ecology_img.svg";
import card_img_1 from "@/assets/card_img_1.webp";
import card_img_2 from "@/assets/card_img_2.webp";
import card_img_3 from "@/assets/card_img_3.webp";
import {Button, Card, CardBody, Image} from "@heroui/react";
import {siteConfig} from "@/config/site";
import {useState} from "react";
import Marquee from "react-marquee-slider";
import icon_notice from "@/assets/icon_notice.svg";
import {TFunction} from "i18next";

export default function IndexPage() {
    const {t, i18n} = useTranslation()  as TFunction<any>;
    const [noticeList, setNoticeList] = useState<any[]>([]);
    // useEffect(() => {
    //     const initData = async () => {
    //         const data = await api.getNoticeList({
    //             first_sort: 1,
    //             lang: ["zh-CN", "zh-HK", "zh"].includes(i18n.language) ? 1 : 2,
    //             status: 1,
    //             size: 15,
    //             page: 1
    //         })
    //         console.log(data)
    //         setNoticeList(data.list)
    //     }
    //     void initData()
    // }, [])
    return (
        <DefaultLayout>
            <div className="bg-[#FAFAFF] text-[#222222]">
                {noticeList.length > 0 && <div className='notice-content flex justify-center'>
                    <div className='w-[600px] flex justify-center items-center'>
                        <div className='pr-4'>
                            <Image src={icon_notice} width={28} className='mr-2'></Image>
                        </div>

                        <Marquee
                            gradient={false}
                            speed={10}
                            pauseOnHover={true}
                            play={noticeList.length > 1 ? true : false}
                        >
                            {noticeList.map((v: any) => {
                                return (
                                    <a
                                        className="flex"
                                        href={v.detail_url}
                                        rel="noreferrer"
                                        target="_blank"
                                    >
                                        {v.title}
                                    </a>
                                );
                            })}
                        </Marquee>
                    </div>
                </div>}

                <section className="h-[800px] flex flex-col justify-center relative w-full">
                    <div className='home-top-margin-left w-[442px] z-30'>
                        {i18n.language === 'en' ? <h1 className='text-[58px] font-bold text-[#252B42]'><span
                            className='text-[#2A79F9]'>Hü</span>gging <span className='text-[#85DEFA]'>Fü</span>ture of
                            Web3 & AI</h1> : <h1 className='text-[58px] font-bold text-[#252B42]'>{t('lk3')}</h1>}

                        <p className='text-[#737373] text-[20px] mt-[32px]'>{t('lk4')}</p>
                        <div className='flex items-center mt-[38px]'>
                            <a href={siteConfig.hufuAppleLink}   rel="noreferrer"
                               target="_blank">
                            <Image src={icon_ios} height={24}></Image>
                            </a>
                             <a href={siteConfig.googlePlayLink} download>
                                <Image src={icon_andriod} height={24} className='ml-4'></Image>
                            </a>

                            <a href={siteConfig.hufuChromewebstore+i18n.language}   rel="noreferrer"
                               target="_blank">
                            <Image src={icon_chrome} height={24} className='ml-4'></Image>
                            </a>
                            <a href={siteConfig.hufuApkLink} download>
                                <Button color="primary"
                                        className='ml-6 text-[20px] w-[200px] h-[60px] bg-gradient-to-tr from-[#3E78FF] to-[#60A0FF]'
                                        radius="full"
                                        endContent={<Image src={icon_download} width={30}/>}>HuFu.apk</Button>
                            </a>
                        </div>

                    </div>
                    <div className='absolute right-0 bottom-0 z-0'>
                        <Image src={bg_phone} width={1022} height={719}></Image>
                    </div>


                </section>
                <section className="bg-[#F3F3FC] flex flex-col items-center relative w-full pt-[80px]">
                    <p className='text-[42px] font-medium mb-[60px]'>{t('lk5')}</p>

                    <div className='item-info-wrapper com-width '>
                        <div className='item-info-app relative flex flex-col justify-center'>
                            <div className='absolute z-20 text-white pl-[150px] w-[600px]'>
                                <p className='text-[38px] font-bold'>{t('lk6')}</p>
                                <p className='text-[20px] mt-[24px]'>{t('lk7')}</p>
                            </div>
                            <img src={card_img_1} className='w-full' alt=''></img>
                        </div>

                    </div>
                    <div className='item-info-wrapper com-width'>
                        <div className='item-info-app relative flex flex-col justify-center'>
                            <div className='absolute z-20 text-white pl-[150px]  w-[600px]'>
                                <p className='text-[38px] font-bold'>{t('lk8')}</p>
                                <p className='text-[20px] mt-[24px]'>{t('lk9')}</p>
                            </div>
                            <img src={card_img_2} className='w-full' alt=''></img>
                        </div>

                    </div>
                    <div className='item-info-wrapper com-width'>
                        <div className='item-info-app relative flex flex-col justify-center'>
                            <div className='absolute z-20 text-white pl-[150px] w-[600px]'>
                                <p className='text-[38px] font-bold'>{t('lk10')}</p>
                                <p className='text-[20px] mt-[24px]'>{t('lk11')}</p>
                                <p className='text-[20px] mt-[4px]'>{t('lk12')}</p>
                            </div>
                            <img src={card_img_3} className='w-full' alt=''></img>
                        </div>

                    </div>
                </section>
                <section className="flex flex-col items-center  relative w-full card-padding-top">
                    <div className='flex justify-between items-center card-margin-top com-width'>
                        <img src={info_img_1} className='flex-shrink-0'  data-aos="fade-right"
                             data-aos-offset="200"
                             data-aos-easing="ease-in-sine" width={370} alt=''></img>
                        <Card className='ml-[40px] h-[370px] bg-[#F4F4F7] flex-auto' data-aos="fade-left"   data-aos-offset="200"
                              data-aos-easing="ease-in-sine" >
                            <CardBody className='flex flex-col justify-center  items-center px-[42px]'>
                                <p className='font-bold text-[32px]'>{t('lk13')}<span
                                    className='text-[#0077EB]'>{t('lk14')}</span></p>
                                <p className='text-justify mt-[36px] text-[18px] leading-[32px]'>
                                    {t('lk15')}
                                </p>
                            </CardBody>
                        </Card>
                    </div>
                    <div className='flex justify-center items-center card-margin-top com-width'>

                        <Card className='mr-[40px] h-[370px] flex-auto bg-[#F4F4F7]' data-aos="fade-right"
                              data-aos-offset="200"
                              data-aos-easing="ease-in-sine" >
                            <CardBody className='flex flex-col justify-center  items-center px-[42px]'>
                                <p className='font-bold text-[32px]'><span className='text-[#0077EB]'>{t('lk16')}</span>Web3
                                </p>
                                <p className='text-justify mt-[36px] text-[18px] leading-[32px]'>
                                    {t('lk17')}
                                </p>
                            </CardBody>
                        </Card>
                        <img src={info_img_2} className='flex-shrink-0' width={370} alt='' data-aos="fade-left"   data-aos-offset="200"
                             data-aos-easing="ease-in-sine"></img>
                    </div>
                    <div className='flex justify-center items-center card-margin-top com-width'>
                        <img src={info_img_3} className='flex-shrink-0' width={370} alt='' data-aos="fade-right"
                             data-aos-offset="200"
                             data-aos-easing="ease-in-sine"></img>
                        <Card className='ml-[40px] h-[370px] flex-auto bg-[#F4F4F7]' data-aos="fade-left"   data-aos-offset="200"
                              data-aos-easing="ease-in-sine">
                            <CardBody className='flex flex-col justify-center  items-center px-[42px]'>
                                <p className='font-bold text-[32px]'><span className='text-[#0077EB]'>{t('lk18')}</span>Web3
                                </p>
                                <p className='text-justify mt-[36px] text-[18px] leading-[32px]'>
                                    {t('lk19')}
                                </p>
                            </CardBody>
                        </Card>
                    </div>
                </section>
                <section className=" flex flex-col items-center relative w-full pt-[80px] pb-[80px]">
                    <p className='text-[42px] font-medium '>{t('lk20')}</p>
                    <div className=' text-justify text-[18px] mb-[40px] mt-[32px] text-[#666666] com-width'>
                        {t('lk21')}
                    </div>
                    <img src={ecology_img} className='com-width' alt=''/>
                </section>
            </div>
        </DefaultLayout>
    );
}
