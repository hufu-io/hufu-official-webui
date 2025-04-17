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

import logo from "@/assets/logo.png";
import icon_arrow_top from "@/assets/icon_arrow_top.svg";
import icon_arrow_top_right from "@/assets/icon_arrow_top_right.svg";
import { StorageHelper } from "@/utils/storage";
import { siteConfig } from "@/config/site";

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
      className="h-[60px] justify-between fixed"
      maxWidth="full"
    >
      <NavbarContent justify="start">
        <NavbarBrand className="gap-3 max-w-fit">
          <Link
            className="flex justify-start items-center gap-1"
            color="foreground"
            href="/m"
          >
            <Image className="rounded-none" height={28} src={logo} />
          </Link>
        </NavbarBrand>
      </NavbarContent>
      <NavbarContent justify="end">
        <NavbarMenuToggle />
      </NavbarContent>
      <NavbarMenu>
        <div className=" mt-2 flex flex-col text-[16px]">
          <div className="border-b-1 border-[#DBDCE5] py-[28px]">
            <Link
                className="flex justify-start items-center gap-1"
                color="foreground"
                href="/m"
            >
              <p className='text-[16px]'>{t("lk1")}</p>
            </Link>

          </div>
          <div className="border-b-1 border-[#DBDCE5] py-[28px]">
            <Link
                className="flex justify-start items-center gap-1"
                color="foreground"
                href="/m/faq"
            >
              <p className='text-[16px]'>{t("lk2")}</p>
            </Link>

          </div>
          <div className="border-b-1 border-[#DBDCE5] py-[28px]">
            <div
              className="flex justify-between items-center "
              onClick={() => handleSelectedMenu("languages")}
            >
              <p>{t("lk38")}</p>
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
