import { useEffect, useState } from 'react';
import { request } from 'umi';
import { setLocale } from 'umi';

function NoticeList(props: any) {
  // 语言标示
  const [lang, setlang] = useState(2);
  //获取语言
  const getLanguage = () => {
    const { language } = props.location.query;
    setLocale(language);
    setlang(language == 'zh-CN' ? 1 : 2);
  };
  //获取列表
  const getList = async () => {
    await request('/api/notice/list', {
      params: { first_sort: 1, lang: 1, status: 1 },
    }).then((res) => {
      console.log(res);
    });
  };
  useEffect(() => {
    //getLanguage();
  }, []);
  return <h1>noticeCenter</h1>;
}

export default NoticeList;
