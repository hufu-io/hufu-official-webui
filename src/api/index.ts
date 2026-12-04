import axiosRequest from "@/api/axiosRequest";

const { get } = axiosRequest;

class ServerApi {
  private readonly baseConfig = {
    httpRequest: `${import.meta.env.VITE_APP_REQUEST}/api/hufu/v1`,
  };
  getNoticeList = async (params) => {
    const data = await get(
        this.baseConfig.httpRequest + "/notice/list",
        params,
    );

    return data;
  };
  getNoticeDetail = async (params) => {
    const data = await get(
        this.baseConfig.httpRequest + "/notice/detail",
        params,
    );

    return data;
  };
}

const classObj = new ServerApi();

export default classObj;
