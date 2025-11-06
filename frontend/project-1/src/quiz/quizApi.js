import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const quizApi = createApi({
  reducerPath: "quizApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3500/" }),
  endpoints: (builder) => ({
    getQuizByCategory: builder.query({
      query: (category) => `quizs/${category}`,
    }),
  }),
});

export const { useGetQuizByCategoryQuery } = quizApi;
