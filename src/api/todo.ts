import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { IData, IResponse } from '../types/types'


// Define a service using a base URL and expected endpoints
export const TodoApi = createApi({
  reducerPath: 'todoApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://37.27.29.18:8001' }),
  endpoints: (build) => ({
    getTodos: build.query<IResponse, null>({
      query: () => `/api/to-dos`,
    }),
    deleteTodos: build.mutation<any, number>({
      query: (id) => ({
        url: `/api/to-dos?id=${id}`,
        method: 'DELETE',
      }),
    }),
    changeStatus: build.mutation<any, number>({
query: ( id  ) => ({
  url: `/completed?id=${id}`,
  method: "PUT",
  
}),
    }),
  }),
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetTodosQuery ,useDeleteTodosMutation,useChangeStatusMutation} = TodoApi