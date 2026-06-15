// src/api/axios.js
import axios from "axios";

// axios 인스턴스 생성
const api = axios.create({
  baseURL: "http://localhost/api",
});

// 요청 인터셉터: 로컬 스토리지에 토큰이 존재할 경우 Authorization 헤더에 주입
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// 응답 인터셉터: 401 에러 및 토큰 만료 처리
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // 401 에러이며 '토큰 만료' 메시지가 포함되어 있고, 재시도한 적이 없는 경우
    if (
      error.response?.status === 401 &&
      error.response?.data?.message?.includes("토큰 만료") &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem("refreshToken");
        // 토큰 재발급 요청 (기존 api 인스턴스를 사용하면 무한 루프 가능성이 있으므로 기본 axios 사용 권장)
        const res = await axios.post("http://localhost/api/auth/refresh", {
          refreshToken,
        });

        const { accessToken, refreshToken: newRefreshToken } = res.data.data;

        // 스토리지 갱신
        localStorage.setItem("token", accessToken);
        localStorage.setItem("refreshToken", newRefreshToken);

        // 원래 요청의 헤더 갱신 후 재시도
        originalRequest.headers["Authorization"] = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        // 재발급 실패 시 스토리지 초기화
        localStorage.clear();
        // 로그인 페이지가 아닐 경우 로그인 페이지로 강제 이동
        if (window.location.pathname !== "/login") {
          window.location.href = "/login";
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export default api;
