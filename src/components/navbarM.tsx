import { Link } from "@heroui/link";
import {
  Navbar as HeroUINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarMenu,
  NavbarMenuToggle,
} from "@heroui/navbar";
import { Image } from "@heroui/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import flon_logo from "@/assets/flon_logo.svg";
import icon_arrow_top from "@/assets/icon_arrow_top.svg";
import icon_arrow_top_right from "@/assets/icon_arrow_top_right.svg";
import { StorageHelper } from "@/utils/storage";
import { siteConfig } from "@/config/site";
import icon_forum from "@/assets/icon_forum.png";

const languagesList = [
  { label: "en", value: "English" },
  { label: "fr", value: "Français" },
  { label: "ja", value: "日本語" },
  { label: "ko", value: "한국어" },
  { label: "es", value: "Español" },
  { label: "zh-CN", value: "中文" },
  { label: "zh-HK", value: "繁體" },
];

export const NavbarM = () => {
  const { t, i18n } = useTranslation();
  const [selectedMenu, setSelectedMenu] = useState("");

  const handleSelectedMenu = (val: any) => {
    if (val === selectedMenu) {
      setSelectedMenu("");
    } else {
      setSelectedMenu(val);
    }
  };

  const changeLang = (lng: any): void => {
    StorageHelper.setItem("i18nextLng", lng);
    i18n.changeLanguage(lng);
  };

  return (
    <HeroUINavbar
      shouldHideOnScroll
      className="h-[60px] justify-between bg-[#0b090e2e] fixed"
      maxWidth="full"
    >
      <NavbarContent justify="start">
        <NavbarBrand className="gap-3 max-w-fit">
          <Link
            className="flex justify-start items-center gap-1"
            color="foreground"
            href="/"
          >
            <Image className="rounded-none" height={28} src={flon_logo} />
          </Link>
        </NavbarBrand>
      </NavbarContent>
      <NavbarContent justify="end">
        <NavbarMenuToggle />
      </NavbarContent>
      <NavbarMenu>
        <div className=" mt-2 flex flex-col text-[18px]">
          <div className="border-b-1 border-[#333333] py-[28px]">
            <div
              className="flex justify-between items-center "
              onClick={() => handleSelectedMenu("developers")}
            >
              <p>{t("lk14")}</p>
              <Image
                className="rounded-none"
                src={icon_arrow_top_right}
                width={16}
              />
            </div>

            {selectedMenu === "developers" && (
              <div className="flex flex-col items-center text-[16px]">
                <a
                  className="flex items-center h-[48px] leading-[48px]"
                  href={siteConfig.developerLinks.github}
                  rel="noreferrer"
                  target="_blank"
                >
                  <p className="mr-[6px]">GitHub</p>
                </a>
                <Link
                  className="flex items-center h-[48px] leading-[48px]"
                  color="foreground"
                  href="/m/faucet"
                >
                  {t("lk9")}
                </Link>
                <a
                  className="flex items-center h-[48px] leading-[48px]"
                  href={siteConfig.developerLinks.whitePaper}
                  rel="noreferrer"
                  target="_blank"
                >
                  <p className="mr-[6px]">{t("lk2")}</p>
                </a>

                <a
                  className="flex items-center h-[48px] leading-[48px]"
                  href={siteConfig.developerLinks.devdocs}
                  rel="noreferrer"
                  target="_blank"
                >
                  <p className="mr-[6px]">{t("lk4")}</p>
                </a>

                <a
                  className="flex items-center h-[48px] leading-[48px]"
                  href={siteConfig.developerLinks.evmExplorerTestnet}
                  rel="noreferrer"
                  target="_blank"
                >
                  <p className="mr-[6px]">
                    {t("lk5")} ({t("lk13")})
                  </p>
                </a>

                <a
                  className="flex items-center h-[48px] leading-[48px]"
                  href={siteConfig.developerLinks.bugBountyProgram}
                  rel="noreferrer"
                  target="_blank"
                >
                  <p className="mr-[6px]">{t("lk7")}</p>
                </a>

                <a
                  className="flex items-center h-[48px] leading-[48px]"
                  href={siteConfig.developerLinks.subventions}
                  rel="noreferrer"
                  target="_blank"
                >
                  <p className="mr-[6px]">{t("lk8")}</p>
                </a>


              </div>
            )}
          </div>
          <div className="border-b-1 border-[#333333] py-[28px]">
            <div
              className="flex justify-between items-center "
              onClick={() => handleSelectedMenu("communities")}
            >
              <p>{t("lk1")}</p>
              <Image
                className="rounded-none"
                src={icon_arrow_top_right}
                width={16}
              />
            </div>
            {selectedMenu === "communities" && (
              <div className="flex flex-col items-center text-[16px]">
                <a
                  className="flex items-center h-[48px] leading-[48px]"
                  href={siteConfig.developerLinks.twitter}
                  rel="noreferrer"
                  target="_blank"
                >
                  <svg
                    className="twitter"
                    fill="none"
                    height="16"
                    viewBox="0 0 14 12"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12.5693 3.38455C12.5693 3.25364 12.5693 3.12 12.5615 2.99182C13.1219 2.56364 13.61 2.02636 14 1.42091C13.4835 1.65818 12.9257 1.82727 12.3472 1.89273C12.9437 1.51909 13.3931 0.927272 13.6075 0.226363C13.0548 0.569999 12.435 0.826364 11.7868 0.954546C11.2625 0.365455 10.5187 0 9.69231 0C7.94134 0 6.48478 1.66636 6.89024 3.72545C4.51171 3.59727 2.38886 2.39727 0.976204 0.559091C0.725697 1.00636 0.586239 1.52182 0.586239 2.08636C0.586239 3.09818 1.06659 4.04455 1.8646 4.60636C1.39716 4.58727 0.950378 4.44818 0.570744 4.22182V4.26C0.570744 5.73273 1.55469 6.95182 2.86663 7.23273C2.4121 7.35546 2.01439 7.35546 1.57277 7.28727C1.93433 8.48727 2.99318 9.36 4.25346 9.38727C3.26951 10.2 2.03505 10.68 0.692124 10.68C0.454529 10.68 0.23243 10.6691 0 10.6418C1.27061 11.5009 2.77882 12 4.40583 12C9.68198 12 12.5693 7.38818 12.5693 3.38455Z"
                      fill="#fff"
                    />
                  </svg>

                  <p className="mr-[6px] ml-[8px]">Twitter</p>
                </a>

                <a
                  className="flex items-center h-[48px] leading-[48px]"
                  href={siteConfig.communitiesLinks.telegram}
                  rel="noreferrer"
                  target="_blank"
                >
                  <svg
                    className="telegram"
                    fill="none"
                    height="12"
                    viewBox="0 0 14 12"
                    width="14"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.9604 1.09259L11.8473 11.2768L11.8482 11.2759C11.69 11.9963 11.2732 12.1722 10.6835 11.8346L7.46368 9.40983L5.91171 10.9382C5.73968 11.115 5.59526 11.2618 5.26498 11.2618L5.49497 7.91062L11.4599 2.39997C11.7185 2.16482 11.402 2.0322 11.057 2.26734L3.68268 7.01427L0.506062 6.00036C-0.183889 5.78027 -0.19863 5.29497 0.649596 4.95729L13.069 0.0636344C13.6439 -0.156461 14.1471 0.196262 13.9604 1.09259Z"
                      fill="#fff"
                    />
                  </svg>
                  <p className="mr-[6px] ml-[8px]">Telegram</p>
                </a>

                <a
                  className="flex items-center h-[48px] leading-[48px]"
                  href={siteConfig.communitiesLinks.medium}
                  rel="noreferrer"
                  target="_blank"
                >
                  <svg
                    className="medium"
                    fill="none"
                    height="12"
                    viewBox="0 0 14 12"
                    width="14"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M14 0.25708L12.8844 1.41246C12.7859 1.49224 12.7395 1.62226 12.7586 1.74932V10.2507C12.7395 10.3807 12.7859 10.5107 12.8844 10.5875L13.9781 11.7429V12H8.4875V11.7547L9.6168 10.5698C9.72891 10.4487 9.72891 10.4132 9.72891 10.2329V3.35385L6.58437 11.9705H6.16055L2.50195 3.35385V9.13076C2.46914 9.37306 2.54844 9.61832 2.70703 9.79266L4.17812 11.7163V11.9734H0V11.7163L1.47109 9.79266C1.62969 9.61832 1.69805 9.37011 1.6625 9.13076V2.4526C1.68164 2.26644 1.61602 2.08619 1.48477 1.95912L0.177734 0.25708V0H4.23828L7.37187 7.43167L10.1309 0.00590983H14V0.25708Z"
                      fill="#fff"
                    />
                  </svg>
                  <p className="mr-[6px] ml-[8px]">Medium</p>
                </a>

                <a
                  className="flex items-center h-[48px] leading-[48px]"
                  href={siteConfig.communitiesLinks.discord}
                  rel="noreferrer"
                  target="_blank"
                >
                  <svg
                    className="discord"
                    fill="none"
                    height="16"
                    viewBox="0 0 12 14"
                    width="16"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4.75886 5.873C4.368 5.873 4.05943 6.223 4.05943 6.65C4.05943 7.077 4.37486 7.427 4.75886 7.427C5.14972 7.427 5.45829 7.077 5.45829 6.65C5.46514 6.223 5.14972 5.873 4.75886 5.873ZM7.26171 5.873C6.87086 5.873 6.56229 6.223 6.56229 6.65C6.56229 7.077 6.87771 7.427 7.26171 7.427C7.65257 7.427 7.96114 7.077 7.96114 6.65C7.96114 6.223 7.65257 5.873 7.26171 5.873Z"
                      fill="#fff"
                    />
                    <path
                      d="M10.5943 0H1.40571C0.630857 0 0 0.644 0 1.442V10.906C0 11.704 0.630857 12.348 1.40571 12.348H9.18171L8.81829 11.053L9.696 11.886L10.5257 12.67L12 14V1.442C12 0.644 11.3691 0 10.5943 0ZM7.94743 9.142C7.94743 9.142 7.70057 8.841 7.49486 8.575C8.39314 8.316 8.736 7.742 8.736 7.742C8.45486 7.931 8.18743 8.064 7.94743 8.155C7.60457 8.302 7.27543 8.4 6.95314 8.456C6.29486 8.582 5.69143 8.547 5.17714 8.449C4.78629 8.372 4.45029 8.26 4.16914 8.148C4.01143 8.085 3.84 8.008 3.66857 7.91C3.648 7.896 3.62743 7.889 3.60686 7.875C3.59314 7.868 3.58629 7.861 3.57943 7.854C3.456 7.784 3.38743 7.735 3.38743 7.735C3.38743 7.735 3.71657 8.295 4.58743 8.561C4.38171 8.827 4.128 9.142 4.128 9.142C2.61257 9.093 2.03657 8.078 2.03657 8.078C2.03657 5.824 3.024 3.997 3.024 3.997C4.01143 3.241 4.95086 3.262 4.95086 3.262L5.01943 3.346C3.78514 3.71 3.216 4.263 3.216 4.263C3.216 4.263 3.36686 4.179 3.62057 4.06C4.35429 3.731 4.93714 3.64 5.17714 3.619C5.21829 3.612 5.25257 3.605 5.29371 3.605C5.712 3.549 6.18514 3.535 6.67886 3.591C7.33029 3.668 8.02971 3.864 8.74286 4.263C8.74286 4.263 8.20114 3.738 7.03543 3.374L7.13143 3.262C7.13143 3.262 8.07086 3.241 9.05829 3.997C9.05829 3.997 10.0457 5.824 10.0457 8.078C10.0457 8.078 9.46286 9.093 7.94743 9.142Z"
                      fill="#fff"
                    />
                  </svg>
                  <p className="mr-[6px] ml-[8px]">Discord</p>
                </a>

                <a
                  className="flex items-center h-[48px] leading-[48px]"
                  href={siteConfig.bottomLinks.youtube}
                  rel="noreferrer"
                  target="_blank"
                >
                  <svg width="18" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 4H7C4 4 2 6 2 9V15C2 18 4 20 7 20H17C20 20 22 18 22 15V9C22 6 20 4 17 4ZM13.89 13.03L11.42 14.51C10.42 15.11 9.59998 14.65 9.59998 13.48V10.51C9.59998 9.34001 10.42 8.88001 11.42 9.48001L13.89 10.96C14.84 11.54 14.84 12.46 13.89 13.03Z" fill="white"/>
                  </svg>

                  <p className="mr-[6px] ml-[8px]">YouTube</p>
                </a>
              </div>
            )}
          </div>
          <div className="border-b-1 border-[#333333] py-[28px]">
            <div
              className="flex justify-between items-center "
              onClick={() => handleSelectedMenu("languages")}
            >
              <p>{t("lk64")}</p>
              <Image
                className={`rounded-none  ${selectedMenu === "languages" ? "rotate-0" : "rotate-180"}`}
                src={icon_arrow_top}
                width={16}
              />
            </div>
            {selectedMenu === "languages" && (
              <div className="flex flex-col items-center text-[16px]">
                {languagesList.map((item: any) => {
                  return (
                    <div
                      key={item.label}
                      className={`h-[48px] leading-[48px] ${item.label === i18n.language ? "text-[#4CA1FF]" : ""}`}
                      onClick={() => changeLang(item.label)}
                    >
                      {item.value}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </NavbarMenu>
    </HeroUINavbar>
  );
};
