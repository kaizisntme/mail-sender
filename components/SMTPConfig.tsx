"use client";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "./modern-ui/form";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "./modern-ui/input";
import { Button } from "./modern-ui/button";
import { useEffect } from "react";

const schema = z.object({
  host: z.string().default("smtp.gmail.com"),
  port: z.number().default(587),
  user: z.email("Invalid email"),
  password: z.string().min(1, "Password is required"),
  from: z
    .string()
    .regex(/^.+\s<[^<>\s]+@[^<>\s]+\.[^<>\s]+>$/, "Invalid format"),
});

export default function SMTPConfig() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      host: "smtp.gmail.com",
      port: 587,
      user: "",
      password: "",
      from: "",
    },
  });

  async function handleSave(config: Config) {
    const ok = await window.api.verifySMTP(
      config.host,
      config.port,
      config.user,
      config.password,
    );
    const statusOk = document.getElementById("status-ok");
    const statusErr = document.getElementById("status-error");
    if(!statusOk || !statusErr) return
    if (ok) {
      statusOk.style.display = "block";
      statusErr.style.display = "none";
      await window.api.saveConfig(config);
    } else {
      statusErr.style.display = "block";
      statusOk.style.display = "none";
    }
  }

  useEffect(() => {
    window.api.loadConfig().then((config) => form.reset(config));
    const statusLoad = document.getElementById("status-load");
    if(!statusLoad) return
    statusLoad.style.display = "block";
    setTimeout(() => {
      statusLoad.style.display = "none";
    }, 10000);
  }, [form]);

  return (
    <div className="w-full space-y-4 md:p-6 p-4 rounded-xl border-2 border-zinc-800 bg-zinc-900">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSave)}
          className="w-full space-y-6 text-md"
        >
          <p className="text-lg">SMTP Configuration</p>
          <div className="flex gap-4">
            <div className="flex-1">
              <FormField
                control={form.control}
                name="host"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Host</FormLabel>
                    <FormControl>
                      <Input placeholder="SMTP Host" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex-1">
              <FormField
                control={form.control}
                name="port"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Port</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="SMTP Port" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
          <FormField
            control={form.control}
            name="user"
            render={({ field }) => (
              <FormItem>
                <FormLabel>User</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="noreply@example.com"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="Password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="from"
            render={({ field }) => (
              <FormItem>
                <FormLabel>From</FormLabel>
                <FormControl>
                  <Input placeholder="Name <noreply@example.com>" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <p
            className="text-sm text-zinc-300"
            id="status-load"
            style={{ display: "none" }}
          >
            SMTP configuration is loaded
          </p>
          <p
            className="text-sm text-green-200"
            id="status-ok"
            style={{ display: "none" }}
          >
            SMTP is connected successfully
          </p>
          <p
            className="text-sm text-red-400"
            id="status-error"
            style={{ display: "none" }}
          >
            Username or password is incorrect
          </p>
          <Button
            type="submit"
            className="bg-white hover:bg-white/90 text-zinc-900"
          >
            Save
          </Button>
        </form>
      </Form>
    </div>
  );
}
