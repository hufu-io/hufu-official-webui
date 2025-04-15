import { Link } from "@heroui/link";
import {
  Navbar as HeroUINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
} from "@heroui/navbar";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Image,
  Tooltip,
} from "@heroui/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import logo from "@/assets/logo.png";
import icon_language from "@/assets/icon_language.svg";
import icon_arrow_down from "@/assets/icon_arrow_down.svg";
import { StorageHelper } from "@/utils/storage";

const languagesList = [
  { label: "en", value: "English" },
  { label: "fr", value: "Français" },
  { label: "ja", value: "日本語" },
  { label: "ko", value: "한국어" },
  { label: "es", value: "Español" },
  { label: "zh-CN", value: "中文" },
  { label: "zh-HK", value: "繁體" },
];

export const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [selectedKeys, setSelectedKeys] = useState(new Set([i18n.language]));

  const changeLang = (lng: any): void => {
    setSelectedKeys(lng);
    StorageHelper.setItem("i18nextLng", lng);
    i18n.changeLanguage(lng);
  };

  return (
    <HeroUINavbar
      shouldHideOnScroll
      className="h-[60px] justify-between px-[128px] fixed"
      maxWidth="full"
    >
      <NavbarContent justify="start">
        <NavbarBrand className="gap-3 max-w-fit">
          <Link
            className="flex justify-start items-center gap-1"
            color="foreground"
            href="/"
          >
            <Image className="rounded-none" height={36} src={logo} />
          </Link>
        </NavbarBrand>
      </NavbarContent>
      <NavbarContent className="" justify="center">
        <NavbarItem className="relative overflow-hidden cursor-pointer">
          <div className="flex items-center">
            {t("lk1")}
          </div>
        </NavbarItem>
        <NavbarItem className="relative overflow-hidden cursor-pointer">
          <div className="flex items-center ml-[48px]">
            {t("lk2")}
          </div>

        </NavbarItem>
      </NavbarContent>
      <NavbarContent justify="end">
        <Dropdown
          classNames={{
            content: [
              "min-w-[120px]",
              "rounded-[8px]",
            ],
          }}
        >
          <DropdownTrigger>
            <div className="flex items-center cursor-pointer">
              <Image height={20} src={icon_language} />
              <p className="ml-4 mr-2 text-[16px] w-[50px] text-[#222222]">
                {
                  languagesList.find((item) => item.label === i18n.language)
                    ?.value
                }
              </p>
              <Image src={icon_arrow_down} width={8} />
            </div>
          </DropdownTrigger>
          <DropdownMenu
            disallowEmptySelection
            aria-label="Single selection example"
            selectedKeys={selectedKeys}
            selectionMode="single"
            variant="faded"
            onSelectionChange={(e) => changeLang(e)}
          >
            {languagesList.map((item: any) => {
              return <DropdownItem key={item.label}>{item.value}</DropdownItem>;
            })}
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>
    </HeroUINavbar>
  );
};
