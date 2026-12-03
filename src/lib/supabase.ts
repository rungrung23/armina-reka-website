"use client";
import { createClient } from "@supabase/supabase-js";
const url=process.env.NEXT_PUBLIC_SUPABASE_URL; const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const supabase=url&&key?createClient(url,key):null;
export type TravelPackage={id:string;name:string;slug:string;category:string;departure_date:string|null;duration:string|null;price:string|null;airline:string|null;description:string|null;facilities:string|null;hotel:string|null;itinerary:string|null;requirements:string|null;poster_url:string|null;published:boolean};