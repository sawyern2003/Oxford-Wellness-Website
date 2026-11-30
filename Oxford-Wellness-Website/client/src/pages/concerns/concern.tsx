import { useRoute } from "wouter";
import { getConcern } from "@/data/concerns";
import ConcernPage from "@/components/concerns/ConcernPage";
import NotFound from "@/pages/not-found";

export default function ConcernDetail({ slug: slugProp }: { slug?: string }) {
  const [, params] = useRoute("/concerns/:slug");
  const slug = slugProp ?? params?.slug ?? "";
  const concern = getConcern(slug);

  if (!concern) {
    return <NotFound />;
  }

  return <ConcernPage concern={concern} />;
}
