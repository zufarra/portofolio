import type {MetadataRoute} from "next";
import {absoluteUrl} from "@/lib/site";
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:"*",...(process.env.SITE_INDEXABLE==="true"?{allow:"/"}:{disallow:"/"})},sitemap:absoluteUrl("/sitemap.xml")};}
