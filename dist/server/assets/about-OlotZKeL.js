import { V as jsxRuntimeExports } from "./worker-entry-BgosdYnt.js";
import { c as createLucideIcon, S as SiteHeader, a as SiteFooter } from "./SiteFooter-DhROorbs.js";
import { S as ShieldCheck, T as TrendingUp } from "./trending-up-B5nKb8bV.js";
import "node:events";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./router-C2oOsVt1.js";
const __iconNode = [
  [
    "path",
    {
      d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
      key: "emmmcr"
    }
  ],
  ["path", { d: "M7 10v12", key: "1qc93n" }]
];
const ThumbsUp = createLucideIcon("thumbs-up", __iconNode);
const values = [{
  icon: ShieldCheck,
  title: "Company Mission",
  text: "Our mission is to advance veterinary wellness through science-backed nutrition that empowers healthier livestock and stronger farms."
}, {
  icon: TrendingUp,
  title: "Product We Care",
  text: "Silprovet is engineered for reliability, traceability, and consistent results across cattle, poultry, and small ruminants."
}, {
  icon: ThumbsUp,
  title: "Company Reliable",
  text: "Our team upholds rigorous quality standards and conducts ongoing research to keep our product trusted and effective."
}];
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container mx-auto px-4 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mb-4 text-center text-4xl font-bold text-primary-deep", children: "About Us" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto max-w-2xl text-center text-muted-foreground", children: "Silprovet was founded on the belief that healthy livestock build healthy communities. Our team blends veterinary science, nutrition, and farmer-first design to deliver products that work in the real world." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid gap-6 md:grid-cols-3", children: values.map(({
        icon: Icon,
        title,
        text
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-card p-6 shadow-sm transition-transform hover:-translate-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-6 w-6 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-2 text-lg font-semibold", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: text })
      ] }, title)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
export {
  About as component
};
