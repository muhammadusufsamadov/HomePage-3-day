"use client";

import { Button, Checkbox } from "antd";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getTodos, deleteTodo, changeStatus } from "@/api/todo";

const urlImage = "http://157.180.29.248:8009/images";

export default function Page() {
  const queryClient = useQueryClient();

  // GET
  const { data, isLoading, error } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  // DELETE
  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  // CHANGE STATUS
  const statusMutation = useMutation({
    mutationFn: changeStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading data</p>;

  return (
    <div className="mainBox">
      {data?.map((user: any) => (
        <div key={user.id} className="box">
          <div>
            {user.images?.map((img: any) => (
              <img
                key={img.id}
                style={{ width: "300px", borderRadius: "10px" }}
                src={`${urlImage}/${img.imageName}`}
              />
            ))}
          </div>

          <h1>{user.name}</h1>

          <h3 className={user.isCompleted ? "Active" : "Inactive"}>
            {user.isCompleted ? "Active" : "Inactive"}
          </h3>

          <div className="flex gap-2">
            <Button danger onClick={() => deleteMutation.mutate(user.id)}>
              Delete
            </Button>
            <Checkbox
              checked={user.isCompleted}
              onChange={() => statusMutation.mutate(user.id)}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
