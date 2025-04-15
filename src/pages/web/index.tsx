import DefaultLayout from "@/layouts/default";
import icon_ios from "@/assets/icon_ios.svg";
import icon_andriod from "@/assets/icon_andriod.svg";
import icon_chrome from "@/assets/icon_chrome.svg";
import icon_download from "@/assets/icon_download.svg";
import bg_phone from "@/assets/bg_phone.webp";
import info_img_1 from "@/assets/info_img_1.svg";
import info_img_2 from "@/assets/info_img_2.svg";
import info_img_3 from "@/assets/info_img_3.svg";
import ecology_img from "@/assets/ecology_img.svg";
import card_img_1 from "@/assets/card_img_1.webp";
import card_img_2 from "@/assets/card_img_2.webp";
import card_img_3 from "@/assets/card_img_3.webp";
import {Button, Card, CardBody, Image} from "@heroui/react";

export default function IndexPage() {
    return (
        <DefaultLayout>
            <div className="bg-[#FAFAFF] text-[#222222]">
                <section className="h-[800px] flex flex-col justify-center relative w-full">
                    <div className='pl-[120px] w-[542px] z-10'>
                        <h1 className='text-[58px] font-bold text-[#252B42]'>Hugging Future of Web3 & AI</h1>
                        <p className='text-[#737373] text-[20px] mt-[32px]'>多链钱包+社交+ AI + Web3</p>
                        <div className='flex items-center mt-[38px]'>
                            <Image src={icon_ios} height={24}></Image>
                            <Image src={icon_andriod} height={24} className='ml-4'></Image>
                            <Image src={icon_chrome} height={24} className='ml-4'></Image>
                            <Button color="primary"
                                    className='ml-6 text-[20px] w-[200px] h-[60px] bg-gradient-to-tr from-[#3E78FF] to-[#60A0FF]'
                                    radius="full" endContent={<Image src={icon_download} width={30}/>}>HuFu.apk</Button>
                        </div>

                    </div>
                    <div className='absolute right-0 bottom-0'>
                        <Image src={bg_phone} width={1022} height={719}></Image>
                    </div>


                </section>
                <section className="bg-[#F3F3FC] flex flex-col items-center relative w-full pt-[120px]">
                    <p className='text-[60px] font-medium mb-[80px]'>为什么选择我们</p>
                    <div>

                    </div>
                    <div className='item-info-wrapper'>
                        <div className='item-info-app relative flex flex-col justify-center'>
                            <div className='absolute z-20 text-white pl-[150px]'>
                                <p className='text-[44px] font-bold'>一站式多链资产管理</p>
                                <p className='text-[24px] mt-[24px]'>支持跨链资产管理，无缝切换网络</p>
                            </div>
                            <Image src={card_img_1} className='w-full'></Image>
                        </div>

                    </div>
                    <div className='item-info-wrapper'>
                        <div className='item-info-app relative flex flex-col justify-center'>
                            <div className='absolute z-20 text-white pl-[150px]'>
                                <p className='text-[44px] font-bold'>链上生活，AI Agent领路</p>
                                <p className='text-[24px] mt-[24px]'>即时分析与指导，简化Web3的每一步</p>
                            </div>
                            <Image src={card_img_2} className='w-full'></Image>
                        </div>

                    </div>
                    <div className='item-info-wrapper'>
                        <div className='item-info-app relative flex flex-col justify-center'>
                            <div className='absolute z-20 text-white pl-[150px]'>
                                <p className='text-[44px] font-bold'>链上社交新体验</p>
                                <p className='text-[24px] mt-[24px]'>端到端加密聊天，</p>
                                <p className='text-[24px] mt-[4px]'>直接在钱包里构筑你的Web3圈子</p>
                            </div>
                            <Image src={card_img_3} className='w-full'></Image>
                        </div>

                    </div>
                </section>
                <section className="flex flex-col items-center  relative w-full pt-[86px]">
                    <div className='flex justify-center items-center '>
                        <Image src={info_img_1}></Image>
                        <Card className='ml-[40px] h-[370px] w-[872px] bg-[#F4F4F7]'>
                            <CardBody className='flex flex-col justify-center  items-center px-[42px]'>
                                <p className='font-bold text-[36px]'>先进的<span
                                    className='text-[#0077EB]'>安全机制</span></p>
                                <p className='text-justify mt-[48px] text-[20px]'>
                                    HuFu
                                    Wallet采用HD架构，基于BIP-32/BIP-44标准生成主私钥与派生路径，实现跨链资产的统一管理与私钥隔离。助记词通过PBKDF2强化生成，确保熵值安全，防止暴力破解，账户可实现多重签名机制避免单点泄密。用户身份验证集成生物识别与双因素认证，并通过零知识证明保护隐私。交易签名在沙箱环境中完成，抵御侧信道攻击。此外，HuFu还内置智能合约审计与异常行为检测模块，实时监控链上活动，确保资产无忧。
                                </p>
                            </CardBody>
                        </Card>
                    </div>
                    <div className='flex justify-center items-center mt-[36px]'>

                        <Card className='mr-[40px] h-[370px] w-[872px] bg-[#F4F4F7]'>
                            <CardBody className='flex flex-col justify-center  items-center px-[42px]'>
                                <p className='font-bold text-[36px]'><span className='text-[#0077EB]'>社交赋能</span>Web3
                                </p>
                                <p className='text-justify mt-[48px] text-[20px]'>
                                    HuFu Wallet
                                    将社交功能深度融入其去中心化架构，充分利用HuFu的高性能特性与账户体系，可直接通过社交友好的DID进行点对点资产转移，取代传统复杂的公钥地址，简化交互流程。同时将DAO与社群管理紧密结合于分布式框架，智能合约支持跨链互操作性，并为聊天室和群组讨论提供链上治理工具，例如投票、提案执行与权限分配，确保社群管理的高效与透明
                                </p>
                            </CardBody>
                        </Card>
                        <Image src={info_img_2}></Image>
                    </div>
                    <div className='flex justify-center items-center mt-[36px]'>
                        <Image src={info_img_3}></Image>
                        <Card className='ml-[40px] h-[370px] w-[872px] bg-[#F4F4F7]'>
                            <CardBody className='flex flex-col justify-center  items-center px-[42px]'>
                                <p className='font-bold text-[36px]'><span className='text-[#0077EB]'>AI助力</span>Web3
                                </p>
                                <p className='text-justify mt-[48px] text-[20px]'>
                                    AI
                                    Agent与Web3钱包的结合，是区块链技术迈向智能化、普惠化的关键一步。依托区块链的去中心化特性和AI的强大计算能力，这一融合实现了自动化资产管理、跨链交易执行和DeFi策略优化的完美结合。实时链上数据分析、零知识证明保障隐私、智能合约驱动无缝操作，再加上个性化策略定制，用户得以在去中心化世界中轻松掌控资产，享受超越传统金融的效率与自由
                                </p>
                            </CardBody>
                        </Card>
                    </div>
                </section>
                <section className=" flex flex-col items-center relative w-full pt-[120px] pb-[80px]">
                    <p className='text-[60px] font-medium'>生态系统</p>
                    <div className='w-[1280px] text-justify text-[20px] mb-[40px] mt-[32px] text-[#666666]'>
                        HuFu Wallet
                        作为用户接入DeFi生态的关键基础设施，通过与DeFi协议的深度整合，依托智能合约驱动一系列复杂金融功能，包括但不限于自动化交易、流动性挖矿、去中心化借贷以及跨链资产管理。其核心价值在于通过技术创新提升DeFi的可访问性、安全性与操作效率。
                    </div>
                    <Image src={ecology_img}></Image>
                </section>
            </div>
        </DefaultLayout>
    );
}
