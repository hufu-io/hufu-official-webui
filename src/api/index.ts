import axiosRequest from "@/api/axiosRequest";

const { post } = axiosRequest;

class ServerApi {
  private readonly baseConfig = {
    httpRequest: `${import.meta.env.VITE_APP_REQUEST}/api/v1`,
  };

  testOpt = async (params) => {
    const data = await post(
      this.baseConfig.httpRequest + "/faucet_claim",
      params,
    );

    return data;
  };

}

const classObj = new ServerApi();

export default classObj;
