import {Image} from "@heroui/react";

import icon_facebook_small from "@/assets/icon_facebook_small.svg";
import icon_instagram_small from "@/assets/icon_instagram_small.svg";
import icon_whatsapp_small from "@/assets/icon_whatsapp_small.svg";
import icon_twitter_small from "@/assets/icon_twitter_small.svg";
import icon_youtube_small from "@/assets/icon_youtube_small.svg";

import icon_facebook_mp_small from "@/assets/icon_facebook_mp_small.svg";
import icon_instagram_mp_small from "@/assets/icon_instagram_mp_small.svg";
import icon_whatsapp_mp_small from "@/assets/icon_whatsapp_mp_small.svg";
import icon_twitter_mp_small from "@/assets/icon_twitter_mp_small.svg";
import icon_youtube_mp_small from "@/assets/icon_youtube_mp_small.svg";
import {Navbar} from "@/components/navbar";
import {siteConfig} from "@/config/site";
import {NavbarM} from "@/components/navbarM";

export default function DefaultLayout({
                                          children,
                                      }: {
    children: React.ReactNode;
}) {
    const screenWidth = window.innerWidth;
    const newIsDesktop = screenWidth >= 768;
    const hasFooter = location.pathname.indexOf("/faq") > -1 || location.pathname.indexOf("/notice") > -1 || location.pathname.indexOf("/helpCenter") > -1
    return (
        <div className="relative  flex flex-col ">
            {newIsDesktop ? <Navbar/> : <NavbarM/>}
            <main className='pt-[60px]'>{children}</main>
            {newIsDesktop ? (
                <footer className="w-full flex items-center justify-between h-[100px] px-[80px]" style={{
                    background: 'linear-gradient(90.00deg, rgb(34, 34, 34),rgb(102, 102, 102) 100%)',
                    display: hasFooter ? 'none' : 'flex'
                }}>
                    <p className="text-[14px] text-white">© 2024 HuFu Wallet All Rights Reserved.</p>
                    <div className="flex justify-end items-center">
                        <a
                            className="flex"
                            href={siteConfig.bottomLinks.facebook}
                            rel="noreferrer"
                            target="_blank"
                        >
                            <Image src={icon_facebook_small}/>
                        </a>
                        <a
                            className="flex"
                            href={siteConfig.bottomLinks.youtube}
                            rel="noreferrer"
                            target="_blank"
                        >
                            <Image src={icon_youtube_small}/>
                        </a>
                        <a
                            className="flex"
                            href={siteConfig.bottomLinks.whatsapp}
                            rel="noreferrer"
                            target="_blank"
                        >
                            <Image src={icon_whatsapp_small}/>
                        </a>
                        <a
                            className="flex"
                            href={siteConfig.bottomLinks.instagram}
                            rel="noreferrer"
                            target="_blank"
                        >
                            <Image src={icon_instagram_small}/>
                        </a>

                        <a
                            className="flex"
                            href={siteConfig.bottomLinks.twitter}
                            rel="noreferrer"
                            target="_blank"
                        >
                            {" "}
                            <Image src={icon_twitter_small}/>
                        </a>
                    </div>
                </footer>
            ) : (
                <footer className=" bg-[#FAFAFF] w-full  py-[24px] pl-[24px] border-t-1 border-[#DBDCE5]">
                    <div className="flex items-center">
                        <a
                            className="flex"
                            href={siteConfig.bottomLinks.facebook}
                            rel="noreferrer"
                            target="_blank"
                        >
                            <Image src={icon_facebook_mp_small}/>
                        </a>
                        <a
                            className="flex"
                            href={siteConfig.bottomLinks.youtube}
                            rel="noreferrer"
                            target="_blank"
                        >
                            <Image src={icon_youtube_mp_small}/>
                        </a>
                        <a
                            className="flex"
                            href={siteConfig.bottomLinks.whatsapp}
                            rel="noreferrer"
                            target="_blank"
                        >
                            <Image src={icon_whatsapp_mp_small}/>
                        </a>
                        <a
                            className="flex"
                            href={siteConfig.bottomLinks.instagram}
                            rel="noreferrer"
                            target="_blank"
                        >
                            <Image src={icon_instagram_mp_small}/>
                        </a>

                        <a
                            className="flex"
                            href={siteConfig.bottomLinks.twitter}
                            rel="noreferrer"
                            target="_blank"
                        >
                            {" "}
                            <Image src={icon_twitter_mp_small}/>
                        </a>
                    </div>
                    <p className="text-[14px] mt-[12px]">
                        © 2025 Hufu Wallet All Rights Reserved.
                    </p>
                </footer>
            )}
        </div>
    );
}
