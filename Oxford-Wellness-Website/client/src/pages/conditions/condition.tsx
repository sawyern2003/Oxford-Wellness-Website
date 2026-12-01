import { useRoute } from "wouter";
import ConditionPage from "@/components/conditions/ConditionPage";
import NotFound from "@/pages/not-found";
import { getConditionByPath } from "@/data/conditions";

export default function ConditionDetailPage({
  group: groupProp,
  slug: slugProp,
}: {
  group?: string;
  slug?: string;
}) {
  const [, params] = useRoute("/conditions/:group/:slug");
  const group = groupProp ?? params?.group ?? "";
  const slug = slugProp ?? params?.slug ?? "";
  const condition = getConditionByPath(group, slug);

  if (!condition) {
    return <NotFound />;
  }

  return <ConditionPage condition={condition} />;
}
