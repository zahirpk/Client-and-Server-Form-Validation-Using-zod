"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "../components/ui/input";
import { z } from "zod";
import { userSchema } from "./utils/zodSchema";
import { validatecreateInovice } from "./action";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "../components/ui/form";

type FormData = z.infer<typeof userSchema>;

export default function MyForm() {
  const form = useForm<FormData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      userName: "",
      password: "",
    },
  });
  const onSubmit = async (data: FormData) => {
    /*     console.log(data); */
    const result = await validatecreateInovice(data);

    if (result.status === "error") {
      console.log(result.message);
    } else {
      console.log(result.message);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-md items-center justify-center h-screen mx-auto p-4">
      <h1 className="text-xl font-bold text-green-900 mb-8 text-center">
      Client and Server Form Validation Using "Zod"
      </h1>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-6 border border-green-600 rounded-lg p-6 shadow-lg"
        >
          <FormField
            control={form.control}
            name="userName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-700">Username</FormLabel>
                <FormControl>
                  <Input
                    className="italic text-sm"
                    type="text"
                    placeholder="Enter your name"
                    {...field}
                  />
                </FormControl>
                <FormDescription></FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-700">Password</FormLabel>
                <FormControl>
                  <Input
                    className="italic text-sm"
                    type="password"
                    placeholder="Enter your name"
                    {...field}
                  />
                </FormControl>
                <FormDescription></FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            className="w-full bg-green-600 hover:bg-green-700 hover:text-gray-900 hover:text-lg"
            type="submit"
          >
            {" "}
            Submit{" "}
          </Button>
        </form>
      </Form>
    </div>
  );
}
