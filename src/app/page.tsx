"use client";
import axios from "axios";
import { Button, Checkbox } from "antd";
import React, { useEffect, useState } from "react";
import "../../src/global.css";
import {
  useChangeStatusMutation,
  useDeleteTodosMutation,
  useGetTodosQuery,
} from "@/api/todo";
const urlImage = "http://37.27.29.18:8001/images";
const Page = () => {
  const { data, isLoading, error, refetch } = useGetTodosQuery(null);
  let [changeStatus] = useChangeStatusMutation();
  let [deleteUser] = useDeleteTodosMutation();
  return (
    <>
      <div className="mainBox">
        {data?.data?.map((user) => {
          return (
            <div className="box">
              <div>
                {user?.images?.map((img) => {
                  return (
                    <div>
                      <img style={{width:"300px", borderRadius:"10px"}} src={`${urlImage}/${img.imageName}`} alt="" />
                    </div>
                  );
                })}
              </div>
              <h1>{user.name}</h1>
              <h3 className={user.isCompleted ? "Active" : "Inactive"}>
                {user.isCompleted ? "Active" : "Inactive"}
              </h3>
              <div className="flex">
                <Button
                  variant="solid"
                  color="red"
                  onClick={async () => {
                    (await deleteUser(user.id), refetch());
                  }}
                >
                  Delete
                </Button>
               <Checkbox onClick={ async() => refetch( await changeStatus(user.id))}/>
              
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Page;
