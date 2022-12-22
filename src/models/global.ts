import request from '@/services/request';
import api from '@/services/api';
export default {
  namespace: 'global',
  state: {
    homeNoticeList: [],
    noticeList: {
      list: [],
      pagination: {},
    },
    noticeDetail: {},
  },
  reducers: {
    updateState(state: any, action: any) {
      return {
        ...state,
        ...action.state,
      };
    },
  },
  effects: {
    //获取首页公告
    *getHomeNoticeList(
      { params, callback }: any,
      { call, put, select }: any,
    ): any {
      try {
        const res: any = yield call(request.get, api.getHomeNoticeList, {
          params: {
            ...params,
          },
        });
        if (!res) {
          return;
        }
        if (callback) {
          callback(res);
        }
        console.log(res);

        yield put({
          type: 'updateState',
          state: {
            homeNoticeList: res.list,
          },
        });
      } catch (e) {
        console.error(e);
      }
    },
    //获取公告
    *getNoticeList({ params, callback }: any, { call, put, select }: any): any {
      try {
        const { noticeList } = yield select((state) => state.global);
        //type为1是覆盖，2是拼接
        const { type, page } = params;
        delete params['type'];
        const res: any = yield call(request.get, api.getNoticeList, {
          params: {
            ...params,
          },
        });
        if (!res) {
          return;
        }
        if (callback) {
          callback(res);
        }
        yield put({
          type: 'updateState',
          state: {
            noticeList: {
              list:
                type == 1
                  ? res.list
                  : page == 1
                  ? res.list
                  : [...noticeList.list, ...res.list],
              pagination: res.pagination,
            },
          },
        });
      } catch (e) {
        console.error(e);
      }
    },
    //获取公告详情
    *getNoticeDetail({ params, callback }: any, { call, put }: any): any {
      try {
        const res: any = yield call(request.get, api.getNoticeDetail, {
          params: {
            ...params,
          },
        });
        if (!res) {
          return;
        }
        if (callback) {
          callback(res);
        }
        yield put({
          type: 'updateState',
          state: {
            noticeDetail: res.data,
          },
        });
      } catch (e) {
        console.error(e);
      }
    },
  },
};
