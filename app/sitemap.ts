import type {MetadataRoute} from "next";
import {projects} from "@/lib/portfolio";
import {absoluteUrl} from "@/lib/site";
export default function sitemap():MetadataRoute.Sitemap{return [{url:absoluteUrl(),priority:1},{url:absoluteUrl("/projects"),priority:0.9},...projects.filter(p=>p.hasCaseStudy).map(p=>({url:absoluteUrl(`/projects/${p.slug}`),priority:0.8}))];}
