import { Metadata } from "next";

export function absoluteUrl(path: String) {
  if (typeof window !== "undefined") return path;
  return `http://www.7grim.com/${path}`;
}
export function constructMetaData({
  title = "7Grim Studio | Professional Game Development",
  description = "7Grim Studio is an independent game studio developing The Brave and the Cold, a journey into a remote northern wilderness.",
  image = "/7grim-og.png",
  icons = {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  noIndex = false,
}: {
  title?: string;
  description?: string;
  image?: string;
  icons?: Metadata["icons"];
  noIndex?: boolean;
} = {}): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: absoluteUrl("/") as string,
      type: "website",
      images: [
        {
          url: image,
          width: 1672,
          height: 941,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "@7grimstudio",
    },
    icons,
    metadataBase: new URL("https://7grim.com"),
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}
