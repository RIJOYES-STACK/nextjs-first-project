import { createClient } from "next-sanity";
export const client=createClient({
    projectId:"augwvfe4",
    dataset:"production",
    apiVersion:"2026-02-13",
    useCdn:true
});