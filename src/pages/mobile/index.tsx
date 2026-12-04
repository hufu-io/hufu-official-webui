import DefaultLayout from "@/layouts/default";
import bg_phone_mp from "@/assets/bg_phone_mp.webp";
import {Button, Card, CardBody, Image} from "@heroui/react";
import {useTranslation} from "react-i18next";
import icon_ios from "@/assets/icon_ios.svg";
import icon_andriod from "@/assets/icon_andriod.svg";
import icon_chrome from "@/assets/icon_chrome.svg";
import {siteConfig} from "@/config/site";
import icon_download from "@/assets/icon_download.svg";
import card_img_mp_1 from "@/assets/card_img_mp_1.webp";
import card_img_mp_2 from "@/assets/card_img_mp_2.webp";
import card_img_mp_3 from "@/assets/card_img_mp_3.webp";
import info_img_1 from "@/assets/info_img_1.webp";
import info_img_2 from "@/assets/info_img_2.webp";
import info_img_3 from "@/assets/info_img_3.webp";
import ecology_mp_img from "@/assets/ecology_mp_img.svg";
import {TFunction} from "i18next";

export default function IndexPageM() {
    const {t, i18n} = useTranslation() as TFunction<any>;
    return (
        <DefaultLayout>
            <section className="flex flex-col justify-center items-center bg-[#FAFAFF]">
                <div className='w-[300px] text-center pt-[36px]'>
                    {i18n.language === 'en' ? <h1 className='text-[36px] font-bold text-[#252B42]'><span
                        className='text-[#2A79F9]'>Hü</span>gging <span className='text-[#85DEFA]'>Fü</span>ture of
                        Web3 & AI</h1> : <h1 className='text-[36px] font-bold text-[#252B42]'>{t('lk3')}</h1>}
                </div>
                <p className='text-[#737373] text-[16px] mt-[10px]'>{t('lk4')}</p>
                <div className='flex items-center mt-[38px]'>
                    <a href={siteConfig.hufuAppleLink}   rel="noreferrer"
                       target="_blank">
                    <Image src={icon_ios} height={20}></Image>
                    </a>
                    <a href={siteConfig.googlePlayLink} download>
                    <Image src={icon_andriod} height={20} className='ml-4'></Image>
                    </a>
                    <a href={siteConfig.hufuChromewebstore+i18n.language}   rel="noreferrer"
                       target="_blank">
                    <Image src={icon_chrome} height={20} className='ml-4'></Image>
                    </a>
                </div>
                <a href={siteConfig.hufuApkLink} className='mt-[18px]' download>
                    <Button color="primary"
                            className='text-[20px] w-[150px] h-[40px] bg-gradient-to-tr from-[#3E78FF] to-[#60A0FF]'
                            radius="full"
                            endContent={<Image src={icon_download} width={20}/>}>HuFu.apk</Button>
                </a>
                <Image src={bg_phone_mp} className='mt-[24px]'></Image>
            </section>
            <section className="bg-[#F3F3FC] flex flex-col items-center relative w-full text-center pt-[48px]">
                <p className='text-[20px] font-medium mb-[48px]'>{t('lk5')}</p>
                <div className='item-info-mp-wrapper'>
                    <div className='item-info-app relative flex flex-col items-center'>
                        <div className='absolute top-[36px] z-20 text-white w-[280px]'>
                            <p className='text-[20px] font-bold'>{t('lk6')}</p>
                            <p className='text-[14px] mt-[12px]'>{t('lk7')}</p>
                        </div>
                        <img src={card_img_mp_1} className='w-full' alt=''></img>
                    </div>

                </div>
              <div className='item-info-mp-wrapper'>
                <div className='item-info-app relative flex flex-col items-center'>
                  <div className='absolute top-[36px] z-20 text-white w-[280px]'>
                            <p className='text-[20px] font-bold'>{t('lk8')}</p>
                            <p className='text-[14px] mt-[12px]'>{t('lk9')}</p>
                        </div>
                        <img src={card_img_mp_2} className='w-full' alt=''></img>
                    </div>

                </div>
              <div className='item-info-mp-wrapper'>
                <div className='item-info-app relative flex flex-col items-center'>
                  <div className='absolute top-[36px] z-20 text-white w-[280px]'>
                            <p className='text-[20px] font-bold'>{t('lk10')}</p>
                            <p className='text-[14px] mt-[12px]'>{t('lk11')}</p>
                            <p className='text-[14px] mt-[2px]'>{t('lk12')}</p>
                        </div>
                        <img src={card_img_mp_3} className='w-full' alt=''></img>
                    </div>

                </div>
            </section>
            <section className="flex flex-col items-center px-[12px] py-[36px] bg-[#FAFAFF]">

                <Card className='p-[6px] bg-[#F4F4F7]'  data-aos="flip-up" data-aos-offset="300" data-aos-duration="3000">
                    <CardBody className='flex flex-col justify-center  items-center'>
                        <p className='font-bold text-[20px]'>{t('lk13')}<span
                            className='text-[#0077EB]'>{t('lk14')}</span></p>
                        <p className='text-justify mt-[16px] text-[14px] leading-[32px]'>
                            {t('lk15')}
                        </p>
                        <img src={info_img_1} className='flex-shrink-0 mt-[24px]'  alt=''></img>
                    </CardBody>
                </Card>

                <Card className='p-[6px] bg-[#F4F4F7] mt-[24px]' data-aos="flip-down" data-aos-offset="300" data-aos-duration="6000">
                    <CardBody className='flex flex-col justify-center  items-center'>
                        <p className='font-bold text-[20px]'><span className='text-[#0077EB]'>{t('lk16')}</span>Web3</p>
                        <p className='text-justify mt-[16px] text-[14px] leading-[32px]'>
                            {t('lk17')}
                        </p>
                        <img src={info_img_2} className='flex-shrink-0 mt-[24px]'  alt=''></img>
                    </CardBody>
                </Card>
                <Card className='p-[6px] bg-[#F4F4F7] mt-[24px]' data-aos="flip-left" data-aos-offset="300" data-aos-duration="9000">
                    <CardBody className='flex flex-col justify-center  items-center'>
                        <p className='font-bold text-[20px]'><span className='text-[#0077EB]'>{t('lk18')}</span>Web3</p>
                        <p className='text-justify mt-[16px] text-[14px] leading-[32px]'>
                            {t('lk19')}
                        </p>
                        <img src={info_img_3} className='flex-shrink-0 mt-[24px]'  alt=''></img>
                    </CardBody>
                </Card>
            </section>
            <section className=" flex flex-col items-center w-full px-[12px] py-[36px] bg-[#FAFAFF]">
                <p className='text-[20px] font-medium '>{t('lk20')}</p>
                <div className=' text-justify text-[14px] my-[24px] text-[#666666]'>
                    {t('lk21')}
                </div>
                <img src={ecology_mp_img} alt=''/>
            </section>
        </DefaultLayout>
    );
}
