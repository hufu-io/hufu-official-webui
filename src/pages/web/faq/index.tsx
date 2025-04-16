import DefaultLayout from "@/layouts/default";
import {Accordion, AccordionItem} from "@heroui/react";
import { useTranslation } from "react-i18next";

export default function FaqPage() {
    const { t, i18n } = useTranslation();
    return (
        <DefaultLayout>
          <div className='flex flex-col items-center py-[60px]' >
             <div style={{width:'80%'}}>
                 <Accordion variant="splitted" className='gap-12' defaultExpandedKeys={["1"]} >
                     <AccordionItem key="1" aria-label="Accordion 1" title={t("lk22")}>
                         {t("lk23")}
                     </AccordionItem>
                     <AccordionItem key="2" aria-label="Accordion 2" title={t("lk24")}>
                         {t("lk25")}
                     </AccordionItem>
                     <AccordionItem key="3" aria-label="Accordion 3" title={t("lk26")}>
                         {t("lk27")}
                     </AccordionItem>
                     <AccordionItem key="4" aria-label="Accordion 4" title={t("lk28")}>
                         {t("lk29")}
                     </AccordionItem>
                     <AccordionItem key="5" aria-label="Accordion 5" title={t("lk30")}>
                         {t("lk31")}
                     </AccordionItem>
                     <AccordionItem key="6" aria-label="Accordion 6" title={t("lk32")}>
                         <p>{t("lk33")}</p>
                         <p>{t("lk34")}</p>
                         <p>{t("lk35")}</p>
                         <p>{t("lk36")}</p>
                         <p>{t("lk37")}</p>
                     </AccordionItem>

                 </Accordion>
             </div>
          </div>
        </DefaultLayout>
    )
}
