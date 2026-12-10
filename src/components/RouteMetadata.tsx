import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { events } from "@/lib/events";
import { routeMetadata, siteOrigin } from "@/lib/routeMetadata";

export default function RouteMetadata() {
  const { pathname } = useLocation();
  const event = pathname.startsWith("/events/") ? events.find(item => `/events/${item.slug}` === pathname) : undefined;
  const info = event ? { title: event.title, description: event.description } : routeMetadata[pathname];
  const title = `${info?.title ?? (pathname.startsWith("/admin") ? "DOE Administration" : pathname === "/auth" ? "Admin Sign In" : pathname === "/unsubscribe" ? "Unsubscribe" : "Page not found")} | Daughter of Ellen`;
  const description = info?.description ?? "Daughter of Ellen. Designed to Include. This page is not part of the public programme directory.";
  const url = siteOrigin + pathname;
  return <Helmet>
    <title>{title}</title><meta name="description" content={description} />
    <link rel="canonical" href={url} />
    <meta property="og:title" content={title} /><meta property="og:description" content={description} />
    <meta property="og:type" content="website" /><meta property="og:url" content={url} />
    <meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={title} /><meta name="twitter:description" content={description} />
    {!info && !event && <meta name="robots" content="noindex, follow" />}
  </Helmet>;
}