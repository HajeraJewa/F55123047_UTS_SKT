import { sendRequest } from "./client.js";

sendRequest("/", "GET");
sendRequest(
  "/task",
  "POST",
  JSON.stringify({
    bentuk: "bentuk",
    parameter: "parameter",
  })
);
