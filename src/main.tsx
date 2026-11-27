import React from "react";
import {createRoot} from "react-dom/client";
import StickyScroll from "@/components/ui/sticky-scroll";
import {CakeInquiry} from "@/components/cake-inquiry";
import "./tailwind.css";
const gallery=document.querySelector("#gallery-root");
if(gallery) createRoot(gallery).render(<StickyScroll/>);
const inquiry=document.querySelector("#inquiry-root");
if(inquiry) createRoot(inquiry).render(<CakeInquiry/>);

