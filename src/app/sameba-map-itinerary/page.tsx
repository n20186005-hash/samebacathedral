import SamebaMapArticle from '@/components/SamebaMapArticle';
import { samebaMapMetadata } from '@/lib/sameba-map-content';

export const metadata = samebaMapMetadata('ka');

export default function Page() {
  return <SamebaMapArticle lang="ka" />;
}
